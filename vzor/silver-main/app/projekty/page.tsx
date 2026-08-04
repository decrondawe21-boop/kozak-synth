import type { Metadata } from "next"
import { Badge, Column, Row, Text } from "@once-ui-system/core"
import DynamicReveal from "@/components/dynamic-reveal"
import ProjectPreviewCard from "@/components/project-preview-card"
import SiteFrame from "@/components/site-frame"
import { createSeoMetadata } from "@/lib/site"
import { getEditablePageByPath, getEditableSection } from "@/lib/site-content-db"
import { isProjectCategoryName, mergePublicProjects, projectCategories } from "@/resources/site-content"

export const metadata: Metadata = {
  ...createSeoMetadata({
    title: "Projekty",
    description: "Projektový ekosystém Davida Kozáka: firemní weby, F-STUDIO, aplikace, AI bezpečnost, osobní profily a technické projekty.",
    keywords: ["veřejné projekty", "projektový ekosystém", "F-STUDIO", "DKI", "AI bezpečnost"],
    path: "/projekty",
  }),
  robots: { index: false, follow: false },
}

export const dynamic = "force-dynamic"

export default async function ProjektyPage() {
  const page = await getEditablePageByPath("/projekty")
  const catalog = getEditableSection(page, "projects-catalog")
  const dbProjects = (catalog?.objects ?? [])
    .filter((object) => object.url)
    .map((object) => ({
      name: object.title,
      url: object.url ?? "",
      description: object.text,
      category: isProjectCategoryName(object.label) ? object.label : undefined,
      tier: object.label.toLowerCase().includes("dominant") ? ("dominant" as const) : ("other" as const),
    }))
  const visibleProjects = mergePublicProjects(dbProjects)
  const visibleProjectCategories = projectCategories
    .map((category) => ({
      ...category,
      projects: visibleProjects.filter((project) => project.category === category.name),
    }))
    .filter((category) => category.projects.length > 0)

  return (
    <SiteFrame>
      <section className="subpage-hero">
        <p className="eyebrow">{catalog?.eyebrow || "Veřejné projekty"}</p>
        <h1>{catalog?.title || "Projektový ekosystém propojený jednou digitální stopou."}</h1>
        <p>
          {catalog?.text ||
            "Firemní weby, kreativní systémy, osobní profily, aplikace i AI bezpečnost v jednom přehledu."}
        </p>
      </section>

      <section className="projects-section subpage-section projects-page-layout">
        <DynamicReveal className="reveal-block">
          <Row className="project-page-intro" fillWidth horizontal="between" vertical="end" gap="24" wrap>
            <Column gap="12" maxWidth={48}>
              <Badge title="Projektový ekosystém" icon="document" arrow={false} effect={false} />
              <h2 id="project-ecosystem-title">
                {catalog?.quote || "Veřejné projekty s náhledem, popisem a přímým odkazem."}
              </h2>
            </Column>
            <Text as="p" variant="body-default-m" onBackground="neutral-weak">
              Přehled propojuje hlavní weby, kreativní systémy, osobní prezentace, technické nástroje a AI projekty
              do jedné veřejné mapy.
            </Text>
          </Row>
        </DynamicReveal>

        <div className="public-project-showcase project-category-stack" aria-labelledby="project-ecosystem-title">
          {visibleProjectCategories.map((category, categoryIndex) => (
            <DynamicReveal key={category.name} className="reveal-block" delay={0.08 * categoryIndex}>
              <section className="project-category-block" aria-labelledby={`project-category-${categoryIndex}`}>
                <div className="project-category-heading">
                  <div>
                    <span>{String(categoryIndex + 1).padStart(2, "0")}</span>
                    <h3 id={`project-category-${categoryIndex}`}>{category.name}</h3>
                  </div>
                  <p>{category.description}</p>
                </div>
                <div className="project-ecosystem-grid">
                  {category.projects.map((project) => (
                    <ProjectPreviewCard
                      key={project.url}
                      project={project}
                      index={visibleProjects.findIndex((visibleProject) => visibleProject.url === project.url)}
                      variant="compact"
                    />
                  ))}
                </div>
              </section>
            </DynamicReveal>
          ))}
        </div>
      </section>
    </SiteFrame>
  )
}
