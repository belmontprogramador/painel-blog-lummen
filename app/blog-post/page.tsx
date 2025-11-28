"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  listMyBlogPosts,
  deleteBlogPost,
} from "@/services/blogPosts.service";

type BlogPost = {
  id: string;
  title: string;
};

export default function BlogPostsListPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const limit = 10;

  async function load(currentPage = 1) {
    try {
      setLoading(true);

      const data = await listMyBlogPosts(currentPage, limit);

      if (currentPage === 1) {
        setPosts(data);
      } else {
        setPosts((prev) => [...prev, ...data]);
      }

      setHasMore(data.length === limit);
    } catch (err) {
      alert("Erro ao carregar posts");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(1);
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Deseja realmente excluir este post?")) return;

    try {
      await deleteBlogPost(id);
      load(1);
    } catch {
      alert("Erro ao excluir post");
    }
  }

  function handleLoadMore() {
    const next = page + 1;
    setPage(next);
    load(next);
  }

  if (loading && posts.length === 0)
    return <p className="p-6">Carregando...</p>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Meus Posts</h1>

        <Link
          href="/blog-authors/criar"
          className="bg-black text-white px-4 py-2 rounded"
        >
          Novo Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="bg-white p-6 rounded shadow text-center text-gray-500">
          Nenhum post cadastrado ainda.
        </div>
      ) : (
        <>
          <table className="w-full bg-white rounded shadow">
            <thead>
              <tr className="border-b">
                <th className="p-3 text-left">Título</th>
                <th className="p-3 text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-b">
                  <td className="p-3">{post.title}</td>
                  <td className="p-3 flex gap-2 justify-center">
                    <Link
                      href={`/blog-post/${post.id}`}
                      className="bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      Editar
                    </Link>

                    <button
                      onClick={() => handleDelete(post.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {hasMore && (
            <div className="flex justify-center mt-6">
              <button
                onClick={handleLoadMore}
                disabled={loading}
                className="bg-gray-800 text-white px-6 py-2 rounded disabled:opacity-50"
              >
                {loading ? "Carregando..." : "Carregar mais"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
