import type { MetadataRoute } from "next";
import { SEARCH_VISIBLE, SITE_URL } from "./seo";

/* /robots.txt — tarama açık kalır: Google sayfalardaki "noindex" etiketini
   okuyabilsin diye. Gizliyken site haritası bildirilmez (bkz. seo.ts SEARCH_VISIBLE) */
export default function robots(): MetadataRoute.Robots {
  return SEARCH_VISIBLE
    ? {
        rules: { userAgent: "*", allow: "/" },
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
      }
    : { rules: { userAgent: "*", allow: "/" } };
}
