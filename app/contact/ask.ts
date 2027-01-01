export function askHref(slug: string, title: string) {
  const query = new URLSearchParams();
  if (slug) query.set("experience", slug);
  if (title) query.set("title", title);
  const text = query.toString();
  return text ? `/contact?${text}` : "/contact";
}
