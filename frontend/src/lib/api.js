/**
 * Ponto central para todas as chamadas de API.
 * Em desenvolvimento, usa caminho relativo para aproveitar o proxy do Vite (/api -> localhost:3001).
 * Em produção, usa VITE_API_URL (ou o fallback para https://api.ordemdoseraphim.com).
 */
const DEFAULT_PROD_API_URL = 'https://api.ordemdoseraphim.com';

const API_BASE_URL = (
  import.meta.env.VITE_API_URL ??
  (import.meta.env.DEV ? '' : DEFAULT_PROD_API_URL)
).replace(/\/$/, '');

/**
 * Função genérica para realizar chamadas fetch.
 * @param {string} endpoint - O endpoint da API a ser chamado (ex: '/api/checkout/pix').
 * @param {RequestInit} options - Opções para a requisição fetch (method, headers, body, etc.).
 * @returns {Promise<any>} - A resposta da API em formato JSON.
 */
const apiClient = async (endpoint, options = {}) => {
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    let errorMessage = `HTTP error! status: ${response.status}`;
    try {
      const errorBody = await response.json();
      if (errorBody?.error) {
        errorMessage = errorBody.error;
      }
    } catch {
      // Ignora erro de parse caso a resposta não seja JSON
    }
    throw new Error(errorMessage);
  }

  return response.json();
};

export default apiClient;
