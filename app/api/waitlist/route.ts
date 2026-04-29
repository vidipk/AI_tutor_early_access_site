import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const googleScriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;

    if (!googleScriptUrl) {
      return NextResponse.json(
        {
          ok: false,
          message: 'GOOGLE_APPS_SCRIPT_URL is not configured yet.',
        },
        { status: 500 },
      );
    }

    const payload = await request.json();

    const upstreamResponse = await fetch(googleScriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        submittedAt: new Date().toISOString(),
      }),
      cache: 'no-store',
    });

    const text = await upstreamResponse.text();

    let parsed: unknown = { ok: upstreamResponse.ok, raw: text };
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = { ok: upstreamResponse.ok, raw: text };
    }

    if (!upstreamResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Waitlist submission reached the backend, but Google Sheets rejected it.',
          details: parsed,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: 'Thanks — you are on the waitlist.',
      details: parsed,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message: error instanceof Error ? error.message : 'Unexpected waitlist error.',
      },
      { status: 500 },
    );
  }
}
