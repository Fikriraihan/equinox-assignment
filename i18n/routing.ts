import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ["en", "id"],
  localePrefix: "always",
  defaultLocale: "en",
  pathnames: {
    // If all locales use the same pathname, a single
    // external path can be used for all locales
    "/": "/",
    "/question-1": "/question-1",
    "/question-2": "/question-2",
    "/blog": "/blog",

    // If locales use different paths, you can
    // specify the relevant external pathnames
    "/services": {
      id: "/leistungen",
    },

    // Encoding of non-ASCII characters is handled
    // automatically where relevant
    "/about": {
      id: "/tentang-kami",
    },

    // Dynamic params are supported via square brackets
    "/news/[articleSlug]": {
      id: "/berita/[articleSlug]",
    },

    // Static pathnames that overlap with dynamic segments
    // will be prioritized over the dynamic segment
    "/news/just-in": {
      id: "/berita/just-in",
    },

    // Also (optional) catch-all segments are supported
    "/categories/[...slug]": {
      id: "/kategori/[...slug]",
    },
  },
});
