import type { ProjectPageData } from "./types";

// Adding a `<id>.page.tsx` file here is all it takes to publish a page.
const modules = import.meta.glob<{ default: ProjectPageData }>("./*.page.tsx", { eager: true });

export const PROJECT_PAGES: Record<string, ProjectPageData> = Object.fromEntries(
  Object.values(modules).map((m) => [m.default.id, m.default]),
);

export const pageHref = (id: string) => (PROJECT_PAGES[id] ? `#project/${id}` : undefined);
