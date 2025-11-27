"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { listBlogAuthors, deleteBlogAuthor } from "@/services/blogAuthors.service";
import { User } from "lucide-react";

export default function ListBlogAuthorsPage() {
  const [data, setData] = useState<any>(null);

  async function load() {
    const res = await listBlogAuthors();
    setData(res);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id: string) {
    if (confirm("Deseja realmente excluir este autor?")) {
      await deleteBlogAuthor(id);
      load();
    }
  }

  if (!data) return <div className="p-6">Carregando...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Autores</h1>

        <Link
          href="/blog-authors/criar"
          className="bg-black text-white px-4 py-2 rounded"
        >
          Novo Autor
        </Link>
      </div>

      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Foto</th>
              <th className="p-3">Nome</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Status</th>
              <th className="p-3">Ações</th>
            </tr>
          </thead>

          <tbody>
            {data.items.map((author: any) => (
              <tr key={author.id} className="border-t">
                <td className="p-3">
                  {author.photo ? (
                    <img
                      src={`https://botgrupo.lummen-app.com/uploads/blog-authors/${author.photo}`}
                      alt={author.name}
                      className="w-12 h-12 rounded-full object-cover border"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                      <User className="text-gray-500" size={20} />
                    </div>
                  )}
                </td>

                <td className="p-3">{author.name}</td>
                <td className="p-3">{author.email}</td>
                <td className="p-3">{author.role}</td>

                <td className="p-3">
                  {author.active ? (
                    <span className="text-green-600 font-medium">Ativo</span>
                  ) : (
                    <span className="text-red-600 font-medium">Inativo</span>
                  )}
                </td>

                <td className="p-3 flex gap-3">
                  <Link
                    href={`/blog-authors/${author.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    Editar
                  </Link>

                  <button
                    onClick={() => handleDelete(author.id)}
                    className="text-red-600 hover:underline"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
