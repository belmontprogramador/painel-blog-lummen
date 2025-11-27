import { api } from "./api";

// ✅ LISTAR TODOS OS POSTS
export async function listBlogPosts() {
  const res = await api.get("/blog-posts");
  return res.data;
}

// ✅ LISTAR POSTS DO AUTOR LOGADO
export async function listMyBlogPosts() {
  const res = await api.get("/blog-posts/me");
  return res.data;
}

// ✅ BUSCAR POST POR ID
export async function getBlogPost(id: string) {
  const res = await api.get(`/blog-posts/${id}`);
  return res.data;
}

// ✅ CRIAR POST (COM UPLOAD)
export async function createBlogPost(formData: FormData) {
  const res = await api.post("/blog-posts", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
}

// ✅ ATUALIZAR POST
export async function updateBlogPost(
  id: string,
  formData: FormData
) {
  const res = await api.put(`/blog-posts/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
}

// ✅ DELETAR POST
export async function deleteBlogPost(id: string) {
  const res = await api.delete(`/blog-posts/${id}`);
  return res.data;
}
