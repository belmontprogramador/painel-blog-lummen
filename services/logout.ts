export function logout() {
  localStorage.removeItem("blog_author_token");
  document.cookie = "blog_author_token=; path=/; max-age=0";
  window.location.href = "/";
}
