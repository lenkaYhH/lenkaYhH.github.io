const modules = import.meta.glob('../content/projects/*.jsx', { eager: true });

export const ALL_PROJECTS = Object.values(modules)
  .map((mod) => ({
    ...mod.meta,
    Content: mod.Content,
  }))
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export const FLAGSHIPS = ALL_PROJECTS.filter((p) => p.tier === 1);
export const SELECTED_BUILDS = ALL_PROJECTS.filter((p) => p.tier === 2);