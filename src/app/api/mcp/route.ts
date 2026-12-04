import { NextRequest, NextResponse } from 'next/server';
import { AGENT_ORG, getMcpServerCard, searchUseBroTools } from '@/lib/agent-docs';
import { SITE_CONFIG } from '@/lib/config';
import { tools } from '@/lib/tools';

interface JsonRpcRequest {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id',
};

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export function GET() {
  return NextResponse.json(getMcpServerCard(), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
    },
  });
}

export async function POST(request: NextRequest) {
  let body: JsonRpcRequest;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const id = body.id ?? null;
  const method = body.method || '';
  const params = body.params || {};

  if (method === 'initialize') {
    return NextResponse.json(
      {
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2025-06-18',
          capabilities: {
            tools: { listChanged: false },
            resources: { subscribe: false, listChanged: false },
          },
          serverInfo: {
            name: 'usebro-tools',
            version: '1.0.0',
          },
        },
      },
      { status: 200, headers: CORS_HEADERS }
    );
  }

  if (method === 'notifications/initialized' || method === 'ping') {
    return NextResponse.json(
      { jsonrpc: '2.0', id, result: {} },
      { status: 200, headers: CORS_HEADERS }
    );
  }

  if (method === 'tools/list') {
    const card = getMcpServerCard();
    return NextResponse.json(
      { jsonrpc: '2.0', id, result: { tools: card.tools } },
      { status: 200, headers: CORS_HEADERS }
    );
  }

  if (method === 'resources/list') {
    const card = getMcpServerCard();
    return NextResponse.json(
      { jsonrpc: '2.0', id, result: { resources: card.resources } },
      { status: 200, headers: CORS_HEADERS }
    );
  }

  if (method === 'tools/call') {
    const toolName = String(params.name || '');
    const args = (params.arguments as Record<string, unknown>) || {};

    if (toolName === 'search_tools') {
      const results = searchUseBroTools(String(args.query || ''), Number(args.limit || 20));
      return NextResponse.json(
        {
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: JSON.stringify({ count: results.length, tools: results }, null, 2) }],
          },
        },
        { status: 200, headers: CORS_HEADERS }
      );
    }

    if (toolName === 'list_tools') {
      const results = searchUseBroTools('', Number(args.limit || tools.length));
      return NextResponse.json(
        {
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: JSON.stringify({ total: tools.length, tools: results }, null, 2) }],
          },
        },
        { status: 200, headers: CORS_HEADERS }
      );
    }

    if (toolName === 'get_site_info') {
      return NextResponse.json(
        {
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify(
                  {
                    name: SITE_CONFIG.name,
                    url: SITE_CONFIG.url,
                    description: SITE_CONFIG.description,
                    organization: AGENT_ORG.parentOrgName,
                    parentUrl: AGENT_ORG.parentOrgUrl,
                    email: AGENT_ORG.email,
                    pages: {
                      about: `${SITE_CONFIG.url}/about`,
                      contact: `${SITE_CONFIG.url}/contact`,
                      privacy: `${SITE_CONFIG.url}/privacy`,
                      terms: `${SITE_CONFIG.url}/terms`,
                      llmsTxt: `${SITE_CONFIG.url}/llms.txt`,
                    },
                    toolCount: tools.length,
                  },
                  null,
                  2
                ),
              },
            ],
          },
        },
        { status: 200, headers: CORS_HEADERS }
      );
    }

    return NextResponse.json(
      { jsonrpc: '2.0', id, error: { code: -32602, message: `Unknown tool: ${toolName}` } },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  return NextResponse.json(
    { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } },
    { status: 404, headers: CORS_HEADERS }
  );
}
