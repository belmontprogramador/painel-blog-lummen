"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function useAuthGuard() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("blog_author_token");

    if (!token) {
      router.replace("/");
    }
  }, [router]);
}
