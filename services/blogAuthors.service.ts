import { api } from "./api";

/* ============================
   ✅ CRIAR AUTOR (COM FOTO)
============================ */
export async function createBlogAuthor(data: {
  name: string;
  email: string;
  password: string;
  role?: "AUTHOR" | "ADMIN" | "SUPER";
  photo?: File;
}) {
  try {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("password", data.password);

    if (data.role) {
      formData.append("role", data.role);
    }

    // ✅ SÓ ENVIA SE FOR FILE DE VERDADE
    if (data.photo instanceof File) {
      formData.append("photo", data.photo);
    }

    const res = await api.post("/blog-auth/admin", formData);
    return res.data;

  } catch (err: any) {
    console.error("❌ [SERVICE] Erro ao criar autor:", err?.response?.data || err);
    throw err;
  }
}

/* ============================
   ✅ LISTAR AUTORES
============================ */
export async function listBlogAuthors() {
  try {
    const res = await api.get("/blog-auth/admin");
    return res.data;
  } catch (err: any) {
    console.error("❌ [SERVICE] Erro ao listar autores:", err?.response?.data || err);
    throw err;
  }
}

/* ============================
   ✅ BUSCAR AUTOR
============================ */
export async function getBlogAuthor(id: string) {
  try {
    const res = await api.get(`/blog-auth/admin/${id}`);
    return res.data;
  } catch (err: any) {
    console.error("❌ [SERVICE] Erro ao buscar autor:", err?.response?.data || err);
    throw err;
  }
}

/* ============================
   ✅ ATUALIZAR AUTOR (COM FOTO)
============================ */
export async function updateBlogAuthor(
  id: string,
  data: {
    name?: string;
    email?: string;
    password?: string;
    active?: boolean;
    role?: "AUTHOR" | "ADMIN" | "SUPER";
    photo?: File | string | null;
  }
) {
  try {
    const formData = new FormData();

    if (data.name) formData.append("name", data.name);
    if (data.email) formData.append("email", data.email);
    if (data.password) formData.append("password", data.password);
    if (data.role) formData.append("role", data.role);

    if (typeof data.active === "boolean") {
      formData.append("active", String(data.active));
    }

    // ✅ ESSA É A CORREÇÃO DO ERRO
    // ❌ NÃO envia se for {}, string, null, etc
    if (data.photo instanceof File) {
      formData.append("photo", data.photo);
    }

    console.log("🟡 [SERVICE] Enviando UPDATE com:", Object.fromEntries(formData as any));

    const res = await api.put(`/blog-auth/admin/${id}`, formData);
    return res.data;

  } catch (err: any) {
    console.error(
      "❌ [SERVICE] Erro ao atualizar autor:",
      err?.response?.data || err
    );
    throw err;
  }
}

/* ============================
   ✅ DELETAR AUTOR
============================ */
export async function deleteBlogAuthor(id: string) {
  try {
    const res = await api.delete(`/blog-auth/admin/${id}`);
    return res.data;
  } catch (err: any) {
    console.error("❌ [SERVICE] Erro ao deletar autor:", err?.response?.data || err);
    throw err;
  }
}
