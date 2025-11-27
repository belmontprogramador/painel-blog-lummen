"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBlogCategory } from "@/services/blogCategories.service";

export default function CreateBlogCategoryPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    await createBlogCategory({
      name: form.name,
    });

    router.push("/blog-categories");
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Criar Categoria</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="border p-2 w-full"
          placeholder="Nome da categoria"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <button className="bg-black text-white px-4 py-2 w-full">
          Salvar
        </button>
      </form>
    </div>
  );
}
