"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createBlogPost } from "@/services/blogPosts.service";
import { api } from "@/services/api";

export default function CriarPostPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);

  // ✅ Carregar categorias
  useEffect(() => {
    async function loadCategories() {
      const res = await api.get("/blog-categories");
      setCategories(res.data);
    }
    loadCategories();
  }, []);

  // ✅ Preview de imagem
  function handleImagePreview(
    e: React.ChangeEvent<HTMLInputElement>,
    type: "cover" | "banner"
  ) {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);

    if (type === "cover") setCoverPreview(url);
    if (type === "banner") setBannerPreview(url);
  }

  // ✅ Submit
  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(e.target);

      await createBlogPost(formData);

      router.push("/blog-authors");
    } catch (err) {
      alert("Erro ao criar post");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-6">Criar Novo Post</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* TÍTULO */}
        <input
          name="title"
          placeholder="Título do post"
          className="w-full border p-3 rounded"
          required
        />

        {/* SUBTÍTULO */}
        <input
          name="subtitle"
          placeholder="Subtítulo"
          className="w-full border p-3 rounded"
        />

        {/* CONTEÚDO */}
        <textarea
          name="content"
          placeholder="Conteúdo do post"
          className="w-full border p-3 rounded h-40"
          required
        />

        {/* CATEGORIA */}
        <select
          name="categoryId"
          className="w-full border p-3 rounded"
        >
          <option value="">Sem categoria</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        {/* COVER */}
        <div>
          <label className="block mb-1 font-medium">Imagem de capa</label>
          <input
            type="file"
            name="cover"
            accept="image/*"
            onChange={(e) => handleImagePreview(e, "cover")}
          />
          {coverPreview && (
            <img
              src={coverPreview}
              className="mt-3 h-40 rounded object-cover"
            />
          )}
        </div>

        {/* BANNER */}
        <div>
          <label className="block mb-1 font-medium">Imagem de banner</label>
          <input
            type="file"
            name="banner"
            accept="image/*"
            onChange={(e) => handleImagePreview(e, "banner")}
          />
          {bannerPreview && (
            <img
              src={bannerPreview}
              className="mt-3 h-40 rounded object-cover"
            />
          )}
        </div>

        {/* BOTÃO */}
        <button
          disabled={loading}
          className="bg-black text-white px-6 py-3 rounded hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Salvando..." : "Salvar Post"}
        </button>
      </form>
    </div>
  );
}
