import axios from "axios";

// ✅ URL base da API (ajuste se necessário)
const API_URL = "https://botgrupo.lummen-app.com";

// ✅ Chave do painel admin (se existir no front)
const ADMIN_API_KEY = "ChavesecretadoPainel";

export const api = axios.create({
  baseURL: API_URL,
  headers: {
     
  },
});

// ✅ Interceptor de REQUEST (injeta tokens automaticamente)
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const userToken = localStorage.getItem("user_token");
    const adminToken = localStorage.getItem("admin_token");
    const blogAuthorToken = localStorage.getItem("blog_author_token");

    // 🔐 Prioridade: Author > Admin > User
    if (blogAuthorToken) {
      config.headers.Authorization = `Bearer ${blogAuthorToken}`;
    } 
    else if (adminToken) {
      config.headers.Authorization = `Bearer ${adminToken}`;
    } 
    else if (userToken) {
      config.headers.Authorization = `Bearer ${userToken}`;
    }

    // ✅ API KEY do painel (se existir)
    if (ADMIN_API_KEY) {
      config.headers["x-api-key"] = ADMIN_API_KEY;
    }
  }

  return config;
});

// ✅ Interceptor de ERROS
api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error(
      "❌ API ERROR:",
      err.response?.data || err.message || err
    );
    throw err;
  }
);
