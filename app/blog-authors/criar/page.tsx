"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBlogAuthor } from "@/services/blogAuthors.service";

export default function CriarBlogAuthorPage() {
  const router = useRouter();
  const [preview, setPreview] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "AUTHOR",
    photo: null as File | null,
  });

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setForm({ ...form, photo: file });
      setPreview(URL.createObjectURL(file));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    await createBlogAuthor({
      name: form.name,
      email: form.email,
      password: form.password,
      role: form.role as any,
      photo: form.photo || undefined,
    });

    router.push("/blog-authors");
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Criar Autor</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* FOTO */}
        <div className="flex flex-col items-center gap-3">
          {preview ? (
            <img
              src={preview}
              className="w-24 h-24 rounded-full object-cover border"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center text-sm">
              Sem foto
            </div>
          )}

          <input type="file" accept="image/*" onChange={handlePhoto} />
        </div>

        <input
          className="border p-2 w-full"
          placeholder="Nome"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="border p-2 w-full"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          className="border p-2 w-full"
          placeholder="Senha"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <select
          className="border p-2 w-full"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="AUTHOR">AUTHOR</option>
          <option value="ADMIN">ADMIN</option>
          <option value="SUPER">SUPER</option>
        </select>

        <button className="bg-black text-white px-4 py-2 w-full">
          Salvar
        </button>
      </form>
    </div>
  );
}
