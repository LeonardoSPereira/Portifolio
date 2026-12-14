import type { Dictionary } from '@/i18n/get-dictionary'

export interface LlmsTxtContactLinks {
  contactEmail: string
  githubUrl?: string
  linkedinUrl?: string
}

export interface BuildLlmsTxtParams {
  dict: Dictionary
  origin: string
  contactLinks: LlmsTxtContactLinks
}

/**
 * Generates an `llms.txt`-compliant Markdown dossier from the portfolio's i18n dictionary,
 * canonical origin, and public contact links so AI assistants and search agents can read
 * accurate, up-to-date profile information without HTML scraping.
 *
 * @param params - English dictionary, canonical site origin, and public contact links.
 * @returns Formatted Markdown string ready to be served at `/llms.txt`.
 */
export function buildLlmsTxt({
  dict,
  origin,
  contactLinks,
}: BuildLlmsTxtParams): string {
  const factsLines = dict.about.facts.map(
    (fact) => `- **${fact.label}:** ${fact.value}`,
  )

  const timelineLines = dict.about.timeline.items.map(
    (item) => `- **${item.year} — ${item.title}:** ${item.description}`,
  )

  const projectSections = dict.work.projects.map((project) => {
    const highlights = [
      ...project.preview.entry.highlights,
      ...project.preview.core.highlights,
      ...project.preview.branchTop.highlights,
      ...project.preview.branchBottom.highlights,
    ]

    return [
      `### ${project.index}. ${project.title} (${project.categoryLabel})`,
      '',
      project.summary,
      '',
      `- **Technologies:** ${project.tags.join(', ')}`,
      `- **Architecture Highlights:** ${highlights.join('; ')}`,
    ].join('\n')
  })

  const coreStackLines = dict.stack.core.items.map(
    (item) => `- **${item.name}** (${item.role})`,
  )
  const backendStackLines = dict.stack.backend.items.map(
    (item) => `- **${item.name}** (${item.tag})`,
  )
  const systemsStackLines = dict.stack.systems.items.map(
    (item) => `- **${item.name}** (${item.tag})`,
  )

  const methodLines = dict.approach.steps.map(
    (step) =>
      `- **${step.eyebrow} — ${step.title}:** ${step.description} (${step.pills.join(', ')})`,
  )

  const contactLines = [`- **Email:** mailto:${contactLinks.contactEmail}`]
  if (contactLinks.githubUrl) {
    contactLines.push(`- **GitHub:** ${contactLinks.githubUrl}`)
  }
  if (contactLinks.linkedinUrl) {
    contactLines.push(`- **LinkedIn:** ${contactLinks.linkedinUrl}`)
  }

  return [
    `# ${dict.metadata.title}`,
    '',
    `> ${dict.metadata.description}`,
    '',
    '## Canonical URLs',
    '',
    `- [Portfolio (English / en-US)](${origin}/en-us): Primary English portfolio.`,
    `- [Portfólio (Português / pt-BR)](${origin}/pt-br): Primary Brazilian Portuguese portfolio.`,
    `- [Sitemap](${origin}/sitemap.xml): Localized XML sitemap.`,
    '',
    '## Profile',
    '',
    dict.about.lead,
    '',
    dict.about.body,
    '',
    ...factsLines,
    '',
    '### Career Trajectory',
    '',
    ...timelineLines,
    '',
    '## Selected Work',
    '',
    ...projectSections,
    '',
    '## Technical Stack',
    '',
    `### ${dict.stack.core.eyebrow}`,
    '',
    ...coreStackLines,
    '',
    `### ${dict.stack.backend.title}`,
    '',
    ...backendStackLines,
    '',
    `### ${dict.stack.systems.title}`,
    '',
    ...systemsStackLines,
    '',
    '## Engineering Method',
    '',
    ...methodLines,
    '',
    '## Contact & Profiles',
    '',
    ...contactLines,
    '',
  ].join('\n')
}
