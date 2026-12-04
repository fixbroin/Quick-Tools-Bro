'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AGENT_ORG, searchUseBroTools } from '@/lib/agent-docs';
import { SITE_CONFIG } from '@/lib/config';
import { tools } from '@/lib/tools';

interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContextApi {
  registerTool?: (tool: WebMcpToolDefinition) => void;
  unregisterTool?: (name: string) => void;
}

const registeredToolNames = new Set<string>();

export function WebMcpProvider() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') {
      return;
    }

    const nav = navigator as Navigator & { modelContext?: ModelContextApi };
    const modelContext = nav.modelContext;
    if (!modelContext || typeof modelContext.registerTool !== 'function') {
      return;
    }

    const definitions: WebMcpToolDefinition[] = [
      {
        name: 'search_usebro_tools',
        description: `Search ${SITE_CONFIG.name}'s ${tools.length}+ free client-side tools by keyword (e.g. pdf, jpg, watermark, gst, tts).`,
        inputSchema: {
          type: 'object',
          properties: {
            query: {
              type: 'string',
              description: 'Search keyword for tool name, description, or URL path.',
            },
            limit: {
              type: 'number',
              description: 'Maximum matching tools to return (default 15).',
            },
          },
          required: ['query'],
        },
        execute: async (input) => {
          const query = typeof input?.query === 'string' ? input.query : '';
          const limit = typeof input?.limit === 'number' ? input.limit : 15;
          const results = searchUseBroTools(query, limit);
          return { count: results.length, tools: results };
        },
      },
      {
        name: 'navigate_to_usebro_tool',
        description: `Navigate the current ${SITE_CONFIG.name} browser tab to a specific tool or informational page path.`,
        inputSchema: {
          type: 'object',
          properties: {
            path: {
              type: 'string',
              description: 'Internal route path starting with "/" (for example "/tools/pdf-to-jpg" or "/about").',
            },
          },
          required: ['path'],
        },
        execute: async (input) => {
          const rawPath = typeof input?.path === 'string' ? input.path.trim() : '/';
          const safePath = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
          router.push(safePath);
          return { navigatedTo: `${SITE_CONFIG.url}${safePath}` };
        },
      },
      {
        name: 'get_usebro_info',
        description: `Get ${SITE_CONFIG.name} organization details, support contact email, legal links, and MCP discovery metadata.`,
        inputSchema: {
          type: 'object',
          properties: {},
        },
        execute: async () => ({
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          description: SITE_CONFIG.description,
          organization: AGENT_ORG.parentOrgName,
          email: AGENT_ORG.email,
          pages: {
            about: `${SITE_CONFIG.url}/about`,
            contact: `${SITE_CONFIG.url}/contact`,
            privacy: `${SITE_CONFIG.url}/privacy`,
            terms: `${SITE_CONFIG.url}/terms`,
            llmsTxt: `${SITE_CONFIG.url}/llms.txt`,
            mcpServerCard: `${SITE_CONFIG.url}/.well-known/mcp/server-card.json`,
          },
          totalTools: tools.length,
        }),
      },
    ];

    for (const def of definitions) {
      if (registeredToolNames.has(def.name)) continue;
      try {
        modelContext.registerTool(def);
        registeredToolNames.add(def.name);
      } catch {
        // Ignore duplicate registration or browser policy errors
      }
    }

    return () => {
      if (typeof modelContext.unregisterTool !== 'function') return;
      for (const def of definitions) {
        if (!registeredToolNames.has(def.name)) continue;
        try {
          modelContext.unregisterTool(def.name);
          registeredToolNames.delete(def.name);
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, [router]);

  return null;
}
