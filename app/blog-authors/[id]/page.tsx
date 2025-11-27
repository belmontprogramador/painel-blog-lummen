"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getBlogAuthor, updateBlogAuthor } from "@/services/blogAuthors.service";

export default function EditBlogAuthorPage() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState<any>({
    name: "",
    email: "",
    role: "AUTHOR",
    active: true,
    photo: undefined, // ✅ nunca usar null nem string aqui
  });

  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    getBlogAuthor(id as string).then((data) => {
      setForm({
        name: data.name,
        email: data.email,
        role: data.role,
        active: data.active,
        photo: undefined, // ✅ NÃO carregar string no form
      });

      if (data.photo) {
        setPreview(
          `https://botgrupo.lummen-app.com/uploads/blog-authors/${data.photo}`
        );
      }
    });
  }, [id]);

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (file) {
      setForm((prev: any) => ({
        ...prev,
        photo: file, // ✅ sempre File real
      }));

      setPreview(URL.createObjectURL(file));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const payload: any = {
      name: form.name,
      email: form.email,
      role: form.role,
      active: form.active,
    };

    if (form.photo instanceof File) {
      payload.photo = form.photo; // ✅ só envia se for File real
    }

    await updateBlogAuthor(id as string, payload);
    router.push("/blog-authors");
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Editar Autor</h1>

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

        <select
          className="border p-2 w-full"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="AUTHOR">AUTHOR</option>
          <option value="ADMIN">ADMIN</option>
          <option value="SUPER">SUPER</option>
        </select>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.active}
            onChange={(e) => setForm({ ...form, active: e.target.checked })}
          />
          Ativo
        </label>

        <button className="bg-black text-white px-4 py-2 w-full">
          Atualizar
        </button>
      </form>
    </div>
  );
}
