import { api } from "./api";

/* ================================
   ✅ LISTAGENS PÚBLICAS
================================ */

// ✅ LISTAR TODOS OS POSTS (COM PAGINAÇÃO)
export async function listBlogPosts(page = 1, limit = 10) {
  const res = await api.get(`/blog-post?page=${page}&limit=${limit}`);
  return res.data;
}

// ✅ BUSCAR POST POR ID (PÚBLICO)
export async function getBlogPost(id: string) {
  const res = await api.get(`/blog-post/${id}`);
  return res.data;
}

// ✅ LISTAR POSTS POR CATEGORIA (ID OU SLUG)
export async function listBlogPostsByCategory(
  value: string,
  page = 1,
  limit = 10
) {
  const res = await api.get(
    `/blog-post/category/${value}?page=${page}&limit=${limit}`
  );
  return res.data;
}

/* ================================
   🔒 ROTAS DO AUTOR (PROTEGIDAS)
================================ */

// ✅ LISTAR POSTS DO AUTOR LOGADO
export async function listMyBlogPosts(page = 1, limit = 10) {
  const res = await api.get(
    `/blog-post/me?page=${page}&limit=${limit}`
  );
  return res.data;
}

// ✅ CRIAR POST (COM UPLOAD)
export async function createBlogPost(formData: FormData) {
  const res = await api.post("/blog-post", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
}

// ✅ ATUALIZAR POST
export async function updateBlogPost(id: string, formData: FormData) {
  const res = await api.put(`/blog-post/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
}

// ✅ DELETAR POST
export async function deleteBlogPost(id: string) {
  const res = await api.delete(`/blog-post/${id}`);
  return res.data;
}
