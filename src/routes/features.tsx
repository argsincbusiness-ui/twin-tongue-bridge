import { createFileRoute } from "@tanstack/react-router";
import { PublicWebsite } from "@/components/PublicWebsite";

export const Route = createFileRoute("/features")({
  head: () => ({ meta: [
    { title: "Features — Twin Tongue Bridge | AI Translation & Voiceover" },
    { name: "description", content: "Explore AI voice and typed translation, photo translation, multilingual conference rooms, language coaching, AI songs and voiceover studio." },
    { property: "og:title", content: "Features — Twin Tongue Bridge | AI Translation & Voiceover" },
    { property: "og:description", content: "Explore AI voice and typed translation, photo translation, multilingual conference rooms, language coaching, AI songs and voiceover studio." },
    { property: "og:type", content: "website" },
      { name: "robots", content: "index, follow, max-image-preview:large" }, { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://twin-tongue-bridge.vercel.app/features" }] }),
  component: () => <PublicWebsite view="features" />,
});