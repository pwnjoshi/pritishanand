import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Social previews (LinkedIn, WhatsApp, X) need an absolute image URL.
// Uses VITE_SITE_URL if set, otherwise Vercel's production domain, which Vercel provides at build time.
const siteUrl = (
  process.env.VITE_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "")
).replace(/\/$/, "");

const siteUrlPlugin = {
  name: "site-url",
  transformIndexHtml: html => html.replaceAll("__SITE_URL__", siteUrl)
};

export default defineConfig({ plugins: [react(), siteUrlPlugin] });
