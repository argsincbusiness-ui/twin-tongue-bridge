import { createFileRoute } from "@tanstack/react-router";
import { PublicWebsite } from "@/components/PublicWebsite";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [
    { title: "FAQ — Twin Tongue Bridge | Languages, Voice & Translation" },
    { name: "description", content: "Answers about Twin Tongue Bridge languages, voice and text translation, audio sharing, AI music, EFT payments, privacy and device compatibility." },
    { property: "og:title", content: "FAQ — Twin Tongue Bridge | Languages, Voice & Translation" },
    { property: "og:description", content: "Answers about Twin Tongue Bridge languages, voice and text translation, audio sharing, AI music, EFT payments, privacy and device compatibility." },
    { property: "og:type", content: "website" },
      { name: "robots", content: "index, follow, max-image-preview:large" }, { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://twin-tongue-bridge.vercel.app/faq" }] }),
  component: () => <PublicWebsite view="faq" />,
});