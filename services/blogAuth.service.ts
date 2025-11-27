import { api } from "./api";

export async function blogAuthorLogin(data: {
  email: string;
  password: string;
}) {
  const res = await api.post("/blog-auth/login", data);

  if (res.data?.token) {
    document.cookie = `blog_author_token=${res.data.token}; path=/; max-age=86400`;
    localStorage.setItem("blog_author_token", res.data.token);
  }

  return res.data;
}
