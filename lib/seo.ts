import type { Metadata } from "next";
import { profile } from "@/data/profile";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
}: PageSeoOptions): Metadata {
  const fullTitle = `${title} | ${profile.name}`;
  const url = `${profile.siteUrl}${path === "/" ? "" : path}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: `${profile.name} — Portfolio`,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: profile.profileImage,
          width: 800,
          height: 800,
          alt: `${profile.name} — ${profile.role}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: "@ermiastsegu",
      images: [profile.profileImage],
    },
  };
}
