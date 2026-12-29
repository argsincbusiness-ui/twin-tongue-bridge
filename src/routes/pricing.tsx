import { createFileRoute } from "@tanstack/react-router";
import { PublicWebsite } from "@/components/PublicWebsite";

export const Route = createFileRoute("/pricing")({
  head: () => ({ meta: [
    { title: "Pricing — Twin Tongue Bridge | Free & Pro Plans" },
    { name: "description", content: "Compare Twin Tongue Bridge free and Pro plans for AI translation, multilingual conversations, photo translation and voiceover tools." },
    { property: "og:title", content: "Pricing — Twin Tongue Bridge | Free & Pro Plans" },
    { property: "og:description", content: "Compare Twin Tongue Bridge free and Pro plans for AI translation, multilingual conversations, photo translation and voiceover tools." },
    { property: "og:type", content: "website" },
      { name: "robots", content: "index, follow, max-image-preview:large" }, { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://twin-tongue-bridge.vercel.app/pricing" }] }),
  component: () => <PublicWebsite view="pricing" />,
});