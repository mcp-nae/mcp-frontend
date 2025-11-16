import React, { useState, useEffect, useRef } from 'react';
import {sendMessageToBackend} from "./services/MCP.services.jsx"
// Icono para el bot de IA
const AiIcon = () => (
  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-white text-sm font-bold">
    IA
  </div>
);

// Icono de enviar
const SendIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
  </svg>
);

function App() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: 'Hola. Estoy listo para analizar tus logs. Haceme una pregunta',
    },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isBotTyping]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedInput = inputValue.trim();

    if (!trimmedInput) return;

    // mensaje del usuario
    setMessages(prev => [
      ...prev,
      { id: prev.length + 1, sender: "user", text: trimmedInput }
    ]);

    setInputValue("");
    setIsBotTyping(true);

    try {
      // llamar al servicio
      const aiMsg = await sendMessageToBackend(trimmedInput);

      setMessages(prev => [
        ...prev,
        {
          id: prev.length + 1,
          sender: "ai",
          text: aiMsg?.content || "No se recibió respuesta del modelo."
        }
      ]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          id: prev.length + 1,
          sender: "ai",
          text: `Error: ${error.message}`
        }
      ]);
    } finally {
      setIsBotTyping(false);
    }
  };


  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-800 text-white font-sans p-4">

      {/* chat*/}
      <div className="w-full max-w-7xl h-[90vh] bg-gray-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden">

        <header className="bg-slate-700 text-2xl p-4 rounded-t-3xl text-white text-center font-semibold shadow-md">
          Chat de Análisis de Logs - MCP
        </header>

    
        <div
          className="flex-1 p-4 space-y-4 overflow-y-auto"
          style={{
            scrollbarWidth: "none",   // Firefox
            msOverflowStyle: "none",  // IE/Edge
          }}
        >
          <style>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>

          {messages.map((message) =>
            message.sender === 'user' ? (
              <div key={message.id} className="flex justify-end">
                <div className="bg-blue-700 text-white p-3 rounded-2xl max-w-xs md:max-w-md shadow-lg">
                  {message.text}
                </div>
              </div>
            ) : (
              <div key={message.id} className="flex items-start space-x-3">
                <AiIcon />
                <div className="bg-gray-700 text-white p-3 rounded-2xl max-w-xs md:max-w-md shadow-lg">
                  {message.text}
                </div>
              </div>
            )
          )}

          {isBotTyping && (
            <div className="flex items-start space-x-3">
              <AiIcon />
              <div className="bg-gray-700 text-white p-3 rounded-2xl shadow-lg">
                <span className="animate-pulse">Escribiendo...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* INPUT */}
        <form
          onSubmit={handleSubmit}
          className="p-4 bg-slate-700 rounded-b-3xl flex items-center space-x-3"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Escribí un mensaje..."
            className="flex-1 bg-gray-600 rounded-full py-3 px-5 text-white placeholder-gray-400 
            focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="bg-blue-700 text-white p-3 rounded-2xl hover:bg-blue-600 
            focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          >
            <SendIcon />
          </button>
        </form>

      </div>
    </div>
  );
}

export default App;
