"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  LogOut,
  List,
  PenTool,
  LayoutDashboard,
  User,
  UserPlus,
  Folder,
  FolderPlus,
} from "lucide-react";

export default function BlogSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const storedRole = localStorage.getItem("blog_author_role");
    setRole(storedRole);
  }, []);

  const isAdmin = role === "ADMIN" || role === "SUPER";

  function handleLogout() {
    localStorage.removeItem("blog_author_token");
    localStorage.removeItem("blog_author_role");
    document.cookie = "blog_author_token=; path=/; max-age=0";
    router.push("/");
  }

  return (
    <div
      className={`h-screen bg-gray-900 text-white flex flex-col transition-all duration-300
        ${collapsed ? "w-20" : "w-64"}
      `}
    >
      {/* HEADER */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        {!collapsed && <h1 className="text-lg font-bold">Painel Blog</h1>}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 hover:bg-gray-800 rounded"
        >
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>
      </div>

      {/* MENU */}
      <nav className="flex-1 p-3 space-y-2">

        {/* DASHBOARD */}
        <Link
          href="/dashboard"
          className={`flex items-center gap-3 p-2 rounded hover:bg-gray-800 
            ${pathname === "/dashboard" ? "bg-gray-800" : ""}
          `}
        >
          <LayoutDashboard size={20} />
          {!collapsed && <span>Dashboard</span>}
        </Link>

        {!collapsed && (
          <div className="text-xs uppercase text-gray-400 mt-6 mb-1 px-2">
            Post
          </div>
        )}

        {/* POSTS */}
        <Link
          href="/blog-post"
          className={`flex items-center gap-3 p-2 rounded hover:bg-gray-800 
            ${pathname === "/blog-post" ? "bg-gray-800" : ""}
          `}
        >
          <List size={20} />
          {!collapsed && <span>Listar Posts</span>}
        </Link>

        <Link
          href="/blog-post/criar"
          className={`flex items-center gap-3 p-2 rounded hover:bg-gray-800 
            ${pathname === "/blog-post/criar" ? "bg-gray-800" : ""}
          `}
        >
          <PenTool size={20} />
          {!collapsed && <span>Criar Post</span>}
        </Link>

        {/* ======= AUTORES (SÓ ADMIN E SUPER) ======= */}
        {isAdmin && (
          <>
            {!collapsed && (
              <div className="text-xs uppercase text-gray-400 mt-6 mb-1 px-2">
                Autores
              </div>
            )}

            <Link
              href="/blog-authors"
              className={`flex items-center gap-3 p-2 rounded hover:bg-gray-800 
                ${pathname === "/blog-authors" ? "bg-gray-800" : ""}
              `}
            >
              <User size={20} />
              {!collapsed && <span>Listar Autores</span>}
            </Link>

            <Link
              href="/blog-authors/criar"
              className={`flex items-center gap-3 p-2 rounded hover:bg-gray-800 
                ${pathname === "/blog-authors/criar" ? "bg-gray-800" : ""}
              `}
            >
              <UserPlus size={20} />
              {!collapsed && <span>Criar Autor</span>}
            </Link>
          </>
        )}

        {/* ======= CATEGORIAS ======= */}
        {!collapsed && (
          <div className="text-xs uppercase text-gray-400 mt-6 mb-1 px-2">
            Categorias
          </div>
        )}

        <Link
          href="/blog-categories"
          className={`flex items-center gap-3 p-2 rounded hover:bg-gray-800 
            ${pathname === "/blog-categories" ? "bg-gray-800" : ""}
          `}
        >
          <Folder size={20} />
          {!collapsed && <span>Listar Categorias</span>}
        </Link>

        <Link
          href="/blog-categories/criar"
          className={`flex items-center gap-3 p-2 rounded hover:bg-gray-800 
            ${pathname === "/blog-categories/criar" ? "bg-gray-800" : ""}
          `}
        >
          <FolderPlus size={20} />
          {!collapsed && <span>Criar Categoria</span>}
        </Link>

      </nav>

      {/* LOGOUT */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-3 p-3 hover:bg-red-600 mt-auto w-full"
      >
        <LogOut size={20} />
        {!collapsed && "Sair"}
      </button>
    </div>
  );
}
