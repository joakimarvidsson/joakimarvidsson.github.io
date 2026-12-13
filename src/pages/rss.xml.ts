import { articles } from "../library";
import type { APIRoute } from "astro";
const escape = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
export const GET: APIRoute = ({ site }) =>
  new Response(
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Joakim Arvidsson</title><link>' +
      site +
      "writing/</link><description>Engineering and research articles</description>" +
      articles
        .map(
          ([, title, summary, url]) =>
            "<item><title>" +
            escape(title) +
            "</title><link>" +
            escape(new URL(url,site).href) +
            "</link><guid>" +
            escape(new URL(url,site).href) +
            "</guid><description>" +
            escape(summary) +
            "</description></item>",
        )
        .join("") +
      "</channel></rss>",
    { headers: { "Content-Type": "application/rss+xml" } },
  );
