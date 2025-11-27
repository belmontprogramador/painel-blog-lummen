import BlogSidebar from "@/components/ui/Sidebar";

export default function BlogCategoriesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar fixa */}
      <BlogSidebar />

      {/* Conteúdo da tela */}
      <main className="flex-1 bg-gray-100 p-6">
        {children}
      </main>
    </div>
  );
}
