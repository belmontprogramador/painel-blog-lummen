"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  getBlogCategory,
  updateBlogCategory,
} from "@/services/blogCategories.service";

export default function EditBlogCategoryPage() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    slug: "",
  });

  useEffect(() => {
    getBlogCategory(id as string).then((data) => {
      setForm({
        name: data.name,
        slug: data.slug,
      });
    });
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    await updateBlogCategory(id as string, {
      name: form.name,
      slug: form.slug,
    });

    router.push("/blog-categories");
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Editar Categoria</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="border p-2 w-full"
          placeholder="Nome"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="border p-2 w-full"
          placeholder="Slug"
          value={form.slug}
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
        />

        <button className="bg-black text-white px-4 py-2 w-full">
          Atualizar
        </button>
      </form>
    </div>
  );
}
