import { SITE_CONFIG } from './config';
import { tools } from './tools';

export const AGENT_ORG = {
  name: SITE_CONFIG.name,
  legalName: 'FixBro',
  url: SITE_CONFIG.url,
  logoUrl: `${SITE_CONFIG.url}/android-chrome-512x512.png`,
  email: 'sup@usebro.in',
  parentOrgName: 'FixBro',
  parentOrgUrl: 'https://fixbro.in',
  sameAs: [
    'https://fixbro.in',
    'https://brobookme.com',
    'https://play.google.com/store/apps/details?id=com.fixbro.invoicebro&hl=en_IN',
    'https://play.google.com/store/apps/details?id=com.fixbro.newtalent&hl=en_IN',
    'https://play.google.com/store/apps/details?id=com.fixbro.chat&hl=en_IN',
    'https://play.google.com/store/apps/details?id=com.fixbro.newfriend&hl=en_IN',
  ],
} as const;

export function getLinkHeaderValue(pathname = '/'): string {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const markdownAlternate = cleanPath === '/' ? '/?format=markdown' : `${cleanPath}?format=markdown`;
  return [
    '</llms.txt>; rel="alternate"; type="text/markdown"; title="UseBro LLM Site Overview"',
    `<${markdownAlternate}>; rel="alternate"; type="text/markdown"; title="Markdown representation"`,
    '</.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"; title="MCP Server Card"',
  ].join(', ');
}

export function searchUseBroTools(query = '', limit = 20) {
  const normalized = query.trim().toLowerCase();
  const safeLimit = Math.min(Math.max(Number(limit) || 20, 1), tools.length);
  const matches = normalized
    ? tools.filter(
        (t) =>
          t.name.toLowerCase().includes(normalized) ||
          t.title.toLowerCase().includes(normalized) ||
          t.description.toLowerCase().includes(normalized) ||
          t.href.toLowerCase().includes(normalized)
      )
    : tools;

  return matches.slice(0, safeLimit).map((t) => ({
    name: t.name,
    title: t.title,
    description: t.description,
    path: t.href,
    url: `${SITE_CONFIG.url}${t.href}`,
  }));
}

export function buildLlmsTxt(): string {
  const toolLines = tools
    .map((t) => `- [${t.name}](${SITE_CONFIG.url}${t.href}): ${t.description}`)
    .join('\n');

  return [
    `# ${SITE_CONFIG.name} (${SITE_CONFIG.url})`,
    '',
    `> ${SITE_CONFIG.description}`,
    '',
    '## Key Information',
    `- **Organization**: ${SITE_CONFIG.name} (a product of [${AGENT_ORG.parentOrgName}](${AGENT_ORG.parentOrgUrl}))`,
    `- **Contact Email**: [${AGENT_ORG.email}](mailto:${AGENT_ORG.email})`,
    `- **Privacy Architecture**: Client-side browser processing (HTML5, JavaScript, WebAssembly); uploaded files stay on the user's device.`,
    '',
    '## Core Pages',
    `- [Home](${SITE_CONFIG.url}/): Browse all ${tools.length} free browser-based utilities`,
    `- [About Us](${SITE_CONFIG.url}/about): Learn about ${SITE_CONFIG.name} and ${AGENT_ORG.parentOrgName}`,
    `- [Contact Us](${SITE_CONFIG.url}/contact): Reach support at ${AGENT_ORG.email}`,
    `- [Privacy Policy](${SITE_CONFIG.url}/privacy): Client-side data protection & cookie disclosures`,
    `- [Terms of Use](${SITE_CONFIG.url}/terms): Terms and disclaimers`,
    `- [HTML Sitemap](${SITE_CONFIG.url}/sitemap): Complete directory of pages and tools`,
    '',
    '## Agent & MCP Discovery',
    `- [MCP Server Card (SEP-1649)](${SITE_CONFIG.url}/.well-known/mcp/server-card.json)`,
    `- [MCP Streamable HTTP Endpoint](${SITE_CONFIG.url}/api/mcp)`,
    `- [Markdown Alternate (Homepage)](${SITE_CONFIG.url}/?format=markdown)`,
    '',
    `## All Tools (${tools.length})`,
    toolLines,
    '',
  ].join('\n');
}

export function buildPageMarkdown(pathname: string): { markdown: string; status: number } {
  const normalized = (pathname || '/').replace(/\/+$/, '') || '/';

  if (normalized === '/') {
    const popularTools = tools.slice(0, 20);
    return {
      status: 200,
      markdown: [
        `# ${SITE_CONFIG.name} — Free Online Browser Tools`,
        '',
        `> ${SITE_CONFIG.description}`,
        '',
        `- **Website**: ${SITE_CONFIG.url}`,
        `- **Operator**: ${AGENT_ORG.parentOrgName} (${AGENT_ORG.parentOrgUrl})`,
        `- **Contact**: ${AGENT_ORG.email}`,
        `- **Full LLM Directory**: ${SITE_CONFIG.url}/llms.txt`,
        `- **MCP Server Card**: ${SITE_CONFIG.url}/.well-known/mcp/server-card.json`,
        '',
        '## Navigation & Legal',
        `- [About Us](${SITE_CONFIG.url}/about)`,
        `- [Contact Us](${SITE_CONFIG.url}/contact)`,
        `- [Privacy Policy](${SITE_CONFIG.url}/privacy)`,
        `- [Terms of Use](${SITE_CONFIG.url}/terms)`,
        `- [HTML Sitemap](${SITE_CONFIG.url}/sitemap)`,
        '',
        `## Featured Tools (${popularTools.length} of ${tools.length})`,
        ...popularTools.map((t) => `- [${t.name}](${SITE_CONFIG.url}${t.href}): ${t.description}`),
        '',
        `For the complete ${tools.length}-tool catalog, fetch [${SITE_CONFIG.url}/llms.txt](${SITE_CONFIG.url}/llms.txt).`,
        '',
      ].join('\n'),
    };
  }

  if (normalized === '/about') {
    return {
      status: 200,
      markdown: [
        `# About ${SITE_CONFIG.name}`,
        '',
        `${SITE_CONFIG.name} (${SITE_CONFIG.url}) is a free, privacy-first suite of ${tools.length}+ web utilities built by ${AGENT_ORG.parentOrgName} (${AGENT_ORG.parentOrgUrl}).`,
        '',
        '## What We Build',
        '- PDF converters, compressors, mergers, splitters, eSign, and password unlockers',
        '- Image compressors, resizers, background removers, passport photo makers, and watermark tools',
        '- Video watermark removers, compressors, audio extractors, and Neural Text-to-Speech',
        '- Developer formatters, text diff checkers, QR code tools, GST/finance calculators, and business invoice makers',
        '',
        '## Contact',
        `- Email: [${AGENT_ORG.email}](mailto:${AGENT_ORG.email})`,
        `- Parent Company: [${AGENT_ORG.parentOrgName}](${AGENT_ORG.parentOrgUrl})`,
        '',
      ].join('\n'),
    };
  }

  if (normalized === '/contact') {
    return {
      status: 200,
      markdown: [
        `# Contact ${SITE_CONFIG.name}`,
        '',
        `- Primary Support Email: [sup@usebro.in](mailto:sup@usebro.in)`,
        `- Additional Contact Email: [djdjapps@gmail.com](mailto:djdjapps@gmail.com)`,
        `- Website: ${SITE_CONFIG.url}`,
        `- Operator: [${AGENT_ORG.parentOrgName}](${AGENT_ORG.parentOrgUrl})`,
        '',
      ].join('\n'),
    };
  }

  if (normalized === '/privacy') {
    return {
      status: 200,
      markdown: [
        `# Privacy Policy — ${SITE_CONFIG.name}`,
        '',
        `Core utilities on ${SITE_CONFIG.name} run client-side inside the user's browser using JavaScript and WebAssembly. Files processed by browser tools are kept in-memory and never stored on our servers.`,
        '',
        `- Contact for privacy inquiries: [${AGENT_ORG.email}](mailto:${AGENT_ORG.email})`,
        `- Full HTML Policy: ${SITE_CONFIG.url}/privacy`,
        '',
      ].join('\n'),
    };
  }

  if (normalized === '/terms') {
    return {
      status: 200,
      markdown: [
        `# Terms of Use — ${SITE_CONFIG.name}`,
        '',
        `Tools on ${SITE_CONFIG.name} are provided on an "as-is" and "as-available" basis for personal, educational, and commercial utility use.`,
        '',
        `- Contact: [${AGENT_ORG.email}](mailto:${AGENT_ORG.email})`,
        `- Full HTML Terms: ${SITE_CONFIG.url}/terms`,
        '',
      ].join('\n'),
    };
  }

  const matchedTool = tools.find((t) => t.href.toLowerCase() === normalized.toLowerCase());
  if (matchedTool) {
    return {
      status: 200,
      markdown: [
        `# ${matchedTool.title}`,
        '',
        matchedTool.description,
        '',
        `- **URL**: ${SITE_CONFIG.url}${matchedTool.href}`,
        `- **Execution**: Browser-based utility on ${SITE_CONFIG.name}`,
        `- **Price**: Free`,
        `- **All Tools Directory**: ${SITE_CONFIG.url}/llms.txt`,
        '',
      ].join('\n'),
    };
  }

  return {
    status: 200,
    markdown: buildLlmsTxt(),
  };
}

export function getMcpServerCard() {
  const endpointUrl = `${SITE_CONFIG.url}/api/mcp`;
  return {
    $schema: 'https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json',
    version: '1.0',
    protocolVersion: '2025-06-18',
    name: 'usebro-tools',
    title: `${SITE_CONFIG.name} Web Tools MCP Server`,
    description: SITE_CONFIG.description,
    endpoint: endpointUrl,
    documentationUrl: `${SITE_CONFIG.url}/llms.txt`,
    serverInfo: {
      name: 'usebro-tools',
      title: `${SITE_CONFIG.name} Web Tools MCP Server`,
      version: '1.0.0',
      description: SITE_CONFIG.description,
      websiteUrl: SITE_CONFIG.url,
    },
    transport: {
      type: 'streamable-http',
      endpoint: endpointUrl,
    },
    capabilities: {
      tools: {
        listChanged: false,
      },
      resources: {
        subscribe: false,
        listChanged: false,
      },
    },
    authentication: {
      required: false,
      schemes: [],
    },
    tools: [
      {
        name: 'search_tools',
        description: `Search ${SITE_CONFIG.name}'s ${tools.length}+ free browser-based PDF, image, video, developer, and finance tools.`,
        inputSchema: {
          type: 'object',
          properties: {
            query: {
              type: 'string',
              description: 'Keyword to search tool names and descriptions (e.g. pdf, watermark, gst, tts).',
            },
            limit: {
              type: 'number',
              description: 'Maximum results to return (default 20).',
            },
          },
          required: ['query'],
        },
      },
      {
        name: 'list_tools',
        description: `List available tools on ${SITE_CONFIG.name} with canonical URLs and descriptions.`,
        inputSchema: {
          type: 'object',
          properties: {
            limit: {
              type: 'number',
              description: 'Maximum results to return.',
            },
          },
        },
      },
      {
        name: 'get_site_info',
        description: `Get ${SITE_CONFIG.name} organization metadata, contact email, and legal/policy links.`,
        inputSchema: {
          type: 'object',
          properties: {},
        },
      },
    ],
    resources: [
      {
        uri: `${SITE_CONFIG.url}/llms.txt`,
        name: 'usebro-llms-directory',
        description: 'Markdown directory of all UseBro tools and pages.',
        mimeType: 'text/markdown',
      },
    ],
  };
}
