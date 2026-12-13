import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://skillshift.work";
  const lastModified = new Date();

  return [
    { url: baseUrl, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: baseUrl + "/playbook", lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: baseUrl + "/toolkit", lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: baseUrl + "/calculator", lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: baseUrl + "/resumeconsultation", lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: baseUrl + "/about", lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}
