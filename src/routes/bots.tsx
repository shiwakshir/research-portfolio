import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/bots")({
  beforeLoad: () => {
    throw redirect({
      to: "/blog/$slug",
      params: { slug: "whether-tis-nobler-to-block-the-bots" },
      search: { utm_source: "linkedin" },
      statusCode: 301,
    });
  },
});
