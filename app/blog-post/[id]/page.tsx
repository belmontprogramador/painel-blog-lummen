"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  getBlogPost,
  updateBlogPost,
} from "@/services/blogPosts.service";

export default function EditarPostPage() {
  const { id } = useParams();
  const router = useRouter();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await getBlogPost(id as string);
      setPost(data);
      setLoading(false);
    }
    load();
  }, [id]);

  async function handleSubmit(e: any) {
    e.preventDefault();

    const formData = new FormData(e.target);
    await updateBlogPost(id as string, formData);

    router.push("/blog-post");
  }

  if (loading) return <p className="p-6">Carregando...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Editar Post</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="title"
          defaultValue={post.title}
          className="w-full border p-3 rounded"
          required
        />

        <input
          name="subtitle"
          defaultValue={post.subtitle || ""}
          className="w-full border p-3 rounded"
        />

        <textarea
          name="content"
          defaultValue={post.content}
          className="w-full border p-3 rounded h-40"
          required
        />

        <input type="file" name="cover" />
        <input type="file" name="banner" />

        <button className="bg-black text-white px-6 py-2 rounded">
          Atualizar
        </button>
      </form>
    </div>
  );
}
