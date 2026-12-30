import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import home from '../../content/pages/home.json';
import advisory from '../../content/pages/advisory.json';

export const GET: APIRoute = async ({ site }) => {
  const origin = (site?.href ?? 'https://goodesearch.com').replace(/\/$/, '');

  const posts = (await getCollection('insights', (entry) => !entry.data.draft)).sort(
    (a, b) => b.data.publishedDate.valueOf() - a.data.publishedDate.valueOf()
  );

  const lines: string[] = [
    '# GoodeSearch',
    '',
    '> Independent executive advisory for search architecture, AI discoverability, and capital allocation decisions.',
    '',
    "GoodeSearch provides independent strategic counsel to executive teams navigating complex decisions about search infrastructure, AI-driven visibility, and digital investment. The firm operates without agency retainers, vendor affiliations, or implementation incentives — ensuring advice serves the organization's long-term interests.",
    '',
    '## About the Advisor',
    '',
    ...home.advisorSection.paragraphs.flatMap((p) => [p, '']),
    home.advisorSection.callout,
    '',
    '## Advisory Services',
    '',
  ];

  for (const svc of advisory.services) {
    lines.push(`### ${svc.title}`, '');
    lines.push(svc.paragraphs.join(' '), '');
    if (svc.listIntro && svc.bullets?.length) {
      lines.push(svc.listIntro);
      for (const b of svc.bullets) {
        lines.push(`- ${b}`);
      }
      lines.push('');
    }
    if (svc.callout) {
      lines.push(svc.callout, '');
    }
  }

  lines.push('## Core Perspective', '');
  for (const b of home.whySection.bullets) {
    lines.push(`- ${b}`);
  }
  lines.push('', '## Who This Is For', '');
  for (const b of home.audienceSection.bullets) {
    lines.push(`- ${b}`);
  }
  lines.push('', home.audienceSection.disclaimer, '');

  lines.push(
    '## Pages',
    '',
    `- [Home](${origin}/): Independent executive advisory for search architecture and AI discoverability.`,
    `- [Advisory](${origin}/advisory): Engagement models — Retainer, Audit, and Agency Oversight.`,
    `- [About](${origin}/about): Keith Goode's background and advisory philosophy.`,
    `- [Insights](${origin}/insights): Commentary on search architecture, AI integration, and digital strategy.`,
    `- [Contact](${origin}/contact): Schedule a confidential strategic review.`,
    ''
  );

  if (posts.length > 0) {
    lines.push('## Insights', '');
    for (const post of posts) {
      lines.push(`- [${post.data.title}](${origin}/insights/${post.id}): ${post.data.subtitle}`);
    }
    lines.push('');
  }

  lines.push(
    '## Optional',
    '',
    `- [Privacy Policy](${origin}/privacy)`,
    `- [Terms of Use](${origin}/terms)`,
    `- [Cookie Policy](${origin}/cookie-policy)`,
    `- [XML Sitemap](${origin}/sitemap-index.xml)`,
    '',
    '## Contact',
    '',
    '- Email: contact@goodesearch.com',
    `- Website: ${origin}`,
    ''
  );

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
