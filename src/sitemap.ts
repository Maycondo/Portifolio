
export default function sitemap() {
  const baseUrl = "https://maycondeveloper.com.br";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
