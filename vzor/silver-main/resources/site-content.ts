export type PublicProject = {
  name: string
  url: string
  description: string
  previewUrl?: string
  category: ProjectCategoryName
  tier: "dominant" | "other"
}

export type ProjectCategoryName =
  | "Hlavní web"
  | "Kreativa a systémy"
  | "Osobní a profilové weby"
  | "Aplikace a technické projekty"
  | "AI / bezpečnost"

export type ProjectCategory = {
  name: ProjectCategoryName
  description: string
}

export type Service = {
  label: string
  title: string
  text: string
}

export const navigationPages = [
  {
    label: "Profil",
    href: "/profil",
    description: "Identita, směr a osobní styl práce.",
  },
  {
    label: "Služby",
    href: "/sluzby",
    description: "Weby, automatizace a digitální strategie.",
  },
  {
    label: "Projekty",
    href: "/projekty",
    description: "Veřejné weby a živé pracovní plochy.",
  },
  {
    label: "Kontakt",
    href: "/kontakt",
    description: "Rychlá cesta k domluvě a spolupráci.",
  },
]

export const services: Service[] = [
  {
    label: "01",
    title: "Weby a identita",
    text: "Rychlý osobní web, jasná nabídka a vizuál, který zůstane v hlavě.",
  },
  {
    label: "02",
    title: "Automatizace",
    text: "Jednodušší procesy, méně ruční práce a víc prostoru pro rozhodnutí.",
  },
  {
    label: "03",
    title: "Digitální strategie",
    text: "Nápady převedené do konkrétních kroků, textů, stránek a nástrojů.",
  },
]

export const projectCategories: ProjectCategory[] = [
  {
    name: "Hlavní web",
    description: "Primární veřejná prezentace a firemní komunikace.",
  },
  {
    name: "Kreativa a systémy",
    description: "Kreativní, provozní a experimentální větve ekosystému.",
  },
  {
    name: "Osobní a profilové weby",
    description: "Osobní identita, veřejný profil a profesní reference.",
  },
  {
    name: "Aplikace a technické projekty",
    description: "Produktové weby, technické huby, evidence a roadmapy.",
  },
  {
    name: "AI / bezpečnost",
    description: "AI projekty zaměřené na obranu, důvěryhodnost a bezpečí.",
  },
]

export const publicProjects: PublicProject[] = [
  {
    name: "David Kozák International",
    url: "https://international.david-kozak.com",
    description:
      "Firemní web pro služby, mezinárodní aktivity, kvalifikované řemeslníky, A1 dokumentaci a provozní podporu.",
    category: "Hlavní web",
    tier: "dominant",
  },
  {
    name: "F-STUDIO",
    url: "https://studio.david-kozak.com",
    description: "Kreativní a firemní systém pro řízení procesů, financí, HR, skladu, reportingu a komunikace.",
    category: "Kreativa a systémy",
    tier: "dominant",
  },
  {
    name: "Vyvoj - BEZA f | David Kozák International, s.r.o.",
    url: "https://firemni.dk-i.cz/",
    description:
      "Interní firemní a ekonomický systém pro zakázky, nákladové položky, billing, dokumentaci, týmové schvalování a AI konzultanta.",
    previewUrl: "https://firemni.dk-i.cz/banners/open-graph.png",
    category: "Kreativa a systémy",
    tier: "dominant",
  },
  {
    name: "Imaginator",
    url: "https://imaginator.david-kozak.com",
    description: "Generativní vizuální projekt a AI experimenty.",
    category: "Kreativa a systémy",
    tier: "other",
  },
  {
    name: "DKI Lab",
    url: "https://new.david-kozak.com/",
    description: "Experimentální větev s novými koncepty a produktovými nápady.",
    category: "Kreativa a systémy",
    tier: "other",
  },
  {
    name: "Silver projekt",
    url: "https://silver.david-kozak.com/",
    description: "Specializovaný projekt s vlastním brand stylem.",
    category: "Kreativa a systémy",
    tier: "other",
  },
  {
    name: "Osobní profil",
    url: "https://osobni.david-kozak.com/",
    description: "Osobní profil a veřejná prezentace.",
    category: "Osobní a profilové weby",
    tier: "other",
  },
  {
    name: "Profesní CV",
    url: "https://zivotopis.david-kozak.com/",
    description: "Profesní CV web s referencemi.",
    category: "Osobní a profilové weby",
    tier: "other",
  },
  {
    name: "DKI App",
    url: "https://appka.david-kozak.com/",
    description: "Produktový web zaměřený na aplikaci.",
    category: "Aplikace a technické projekty",
    tier: "other",
  },
  {
    name: "RepasMobile",
    url: "https://repasmobile.david-kozak.com",
    description: "Produktová prezentace zaměřená na mobilní servis a opravy.",
    category: "Aplikace a technické projekty",
    tier: "other",
  },
  {
    name: "Dev / DK",
    url: "https://dk.david-kozak.com",
    description: "Technický hub s vývojářskými projekty.",
    category: "Aplikace a technické projekty",
    tier: "other",
  },
  {
    name: "DKI Invent",
    url: "https://invent.dk-i.cz/",
    description: "Evidence inventáře a majetku pro projekty DKI.",
    category: "Aplikace a technické projekty",
    tier: "other",
  },
  {
    name: "Fakturuj / DK-I",
    url: "https://fakturuj.dk-i.cz/",
    description: "Fakturační nástroj pro vystavování dokladů, evidenci plateb a provozní přehled projektů DK-I.",
    category: "Aplikace a technické projekty",
    tier: "other",
  },
  {
    name: "Kozák / DK-I",
    url: "https://kozak.dk-i.cz/",
    description: "Osobní projektový hub pod infrastrukturou DK-I.",
    category: "Aplikace a technické projekty",
    tier: "other",
  },
  {
    name: "Roadmaps / DK-I",
    url: "https://roadmaps.dk-i.cz/",
    description: "Veřejný přehled roadmap pro plánování a směr produktů.",
    category: "Aplikace a technické projekty",
    tier: "other",
  },
  {
    name: "PROTOKOL: AEGIS",
    url: "https://aegis.d-international.eu",
    description: "AI obranná vrstva proti manipulačním webovým patternům.",
    category: "AI / bezpečnost",
    tier: "other",
  },
]

export const dominantProjects = publicProjects.filter((project) => project.tier === "dominant")
export const otherProjects = publicProjects.filter((project) => project.tier === "other")

export function getProjectHost(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "")
  } catch {
    return url
  }
}

export function normalizeProjectUrl(url: string) {
  try {
    const parsedUrl = new URL(url)
    const path = parsedUrl.pathname.replace(/\/$/, "")
    return `${parsedUrl.protocol}//${parsedUrl.hostname.replace(/^www\./, "")}${path}${parsedUrl.search}`
  } catch {
    return url.replace(/^https?:\/\/www\./, "").replace(/\/$/, "")
  }
}

export function isProjectCategoryName(value: string): value is ProjectCategoryName {
  return projectCategories.some((category) => category.name === value)
}

export function mergePublicProjects(projectOverrides: Partial<PublicProject>[] = []) {
  const overridesByUrl = new Map(
    projectOverrides
      .filter((project): project is Partial<PublicProject> & { url: string } => Boolean(project.url))
      .map((project) => [normalizeProjectUrl(project.url), project]),
  )

  const mergedProjects = publicProjects.map((project) => {
    const projectOverride = overridesByUrl.get(normalizeProjectUrl(project.url))
    const hasStructuredOverride = Boolean(projectOverride?.category)

    if (!projectOverride || !hasStructuredOverride) {
      return project
    }

    return {
      ...project,
      name: projectOverride.name || project.name,
      description: projectOverride.description || project.description,
      previewUrl: projectOverride.previewUrl || project.previewUrl,
      category: projectOverride.category || project.category,
      tier: projectOverride.tier || project.tier,
    }
  })

  const knownUrls = new Set(publicProjects.map((project) => normalizeProjectUrl(project.url)))
  const extraProjects = projectOverrides
    .filter((project): project is PublicProject => {
      return Boolean(project.name && project.url && project.description && !knownUrls.has(normalizeProjectUrl(project.url)))
    })
    .map((project) => ({
      ...project,
      category: project.category && isProjectCategoryName(project.category) ? project.category : "Aplikace a technické projekty",
      tier: project.tier || "other",
    }))

  return [...mergedProjects, ...extraProjects]
}

export function getProjectPreviewUrl(url: string) {
  return `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&embed=screenshot.url`
}
