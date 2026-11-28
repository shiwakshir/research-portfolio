import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/agents")({
  beforeLoad: () => {
    throw redirect({
      to: "/blog/$slug",
      params: { slug: "ai-agents-usability-testing" },
      search: { utm_source: "linkedin" },
      statusCode: 301,
    });
  },
});
