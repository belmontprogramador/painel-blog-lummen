"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { listBlogCategories, deleteBlogCategory } from "@/services/blogCategories.service";

export default function ListBlogCategoriesPage() {
  const [data, setData] = useState<any[]>([]);

  async function load() {
    const res = await listBlogCategories();
    setData(res);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id: string) {
    if (confirm("Deseja realmente excluir esta categoria?")) {
      await deleteBlogCategory(id);
      load();
    }
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Categorias</h1>

        <Link
          href="/blog-categories/criar"
          className="bg-black text-white px-4 py-2 rounded"
        >
          Nova Categoria
        </Link>
      </div>

      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Nome</th>
              <th className="p-3">Slug</th>
              <th className="p-3">Criada em</th>
              <th className="p-3">Ações</th>
            </tr>
          </thead>

          <tbody>
            {data.map((cat: any) => (
              <tr key={cat.id} className="border-t">
                <td className="p-3">{cat.name}</td>
                <td className="p-3">{cat.slug}</td>
                <td className="p-3">
                  {new Date(cat.createdAt).toLocaleDateString()}
                </td>

                <td className="p-3 flex gap-3">
                  <Link
                    href={`/blog-categories/${cat.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    Editar
                  </Link>

                  <button
                    onClick={() => handleDelete(cat.id)}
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
