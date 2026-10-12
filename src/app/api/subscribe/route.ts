import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);

    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { error: 'Invalid request body.' },
        { status: 400 }
      );
    }

    const { email, firstName } = body;

    // Server-side validation
    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { error: 'Email address is required.' },
        { status: 400 }
      );
    }

    const trimmedEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.BREVO_API_KEY;
    if (!apiKey) {
      console.error('BREVO_API_KEY environment variable is missing.');
      return NextResponse.json(
        { error: 'Service configuration error. Please try again later.' },
        { status: 500 }
      );
    }

    const payload: {
      email: string;
      listIds: number[];
      updateEnabled: boolean;
      attributes?: Record<string, string>;
    } = {
      email: trimmedEmail,
      listIds: [2],
      updateEnabled: true,
    };

    if (firstName && typeof firstName === 'string' && firstName.trim().length > 0) {
      payload.attributes = {
        FIRSTNAME: firstName.trim(),
      };
    }

    const brevoResponse = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify(payload),
    });

    if (brevoResponse.ok || brevoResponse.status === 204) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const errorData = await brevoResponse.json().catch(() => ({}));
    console.error('Brevo Subscribe API Error:', {
      status: brevoResponse.status,
      code: errorData?.code,
    });

    // If duplicate contact already exists, updateEnabled: true usually handles it,
    // but treat duplicate_parameter as success or graceful confirmation
    if (errorData?.code === 'duplicate_parameter') {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    return NextResponse.json(
      { error: 'Unable to complete signup right now. Please try again shortly.' },
      { status: brevoResponse.status >= 400 && brevoResponse.status < 500 ? 400 : 500 }
    );
  } catch (error) {
    console.error('Subscribe Server Error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
