const ImcController = {};
const ENV = import.meta.env;

const API_URL = `http://${ENV.VITE_API_HOST}:${ENV.VITE_API_PORT}${ENV.VITE_API_BASE}`;

ImcController.calculateImc = async (weight, height) => {
  try {
    const response = await fetch(`${API_URL}/imc`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({ weight: weight, height: height })
    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error calling API:", error);
    return { message: "Error", data: null, error };
  }
};

export default ImcController;
