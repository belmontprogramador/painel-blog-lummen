import { api } from "./api";

// LISTAR TODAS
export async function listBlogCategories() {
  const res = await api.get("/blog-categories");
  return res.data;
}

// BUSCAR POR ID
export async function getBlogCategory(id: string) {
  const res = await api.get(`/blog-categories/id/${id}`);
  return res.data;
}

// CRIAR
export async function createBlogCategory(data: {
  name: string;
  slug?: string;
}) {
  const res = await api.post("/blog-categories", data);
  return res.data;
}

// ATUALIZAR
export async function updateBlogCategory(
  id: string,
  data: {
    name?: string;
    slug?: string;
  }
) {
  const res = await api.put(`/blog-categories/${id}`, data);
  return res.data;
}

// DELETAR
export async function deleteBlogCategory(id: string) {
  const res = await api.delete(`/blog-categories/${id}`);
  return res.data;
}
