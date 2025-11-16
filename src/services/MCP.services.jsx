export const sendMessageToBackend = async (message) => {
  const url = `http://localhost:8000/chatbot?message=${encodeURIComponent(message)}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Accept": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Error al comunicarse con el backend");
  }

  const data = await response.json();
  return data[data.length - 1]; // último mensaje de la IA
};
