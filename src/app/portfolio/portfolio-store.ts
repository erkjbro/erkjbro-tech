import type { StaticPageFields } from "@/lib/contentful";

const SPACE_ID: string = import.meta.env.VITE_CONTENT_SPACE_ID;
const API_KEY: string = import.meta.env.VITE_CONTENT_API_KEY;

export const portfolioLoader = async () => {
  const storedPortfolio = sessionStorage.getItem("portfolio");

  if (storedPortfolio) {
    console.info("Retrieved portfolio data from session storage.");
    return { payload: JSON.parse(storedPortfolio) as StaticPageFields };
  }

  // Load the Contentful SDK (~50 kB gzipped, mostly axios) only when the
  // portfolio isn't already cached in session storage.
  const { ContentfulApi, ContentTypes } = await import("@/lib/contentful");
  const api = new ContentfulApi(SPACE_ID, API_KEY);
  const data = await api.get(
    ContentTypes.PORTFOLIO
  );

  sessionStorage.setItem(
    "portfolio",
    JSON.stringify(data)
  );

  return { payload: data };
};
