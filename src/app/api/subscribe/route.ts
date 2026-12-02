import { NextResponse } from 'next/server';
import {
  isHoneypotTriggered,
  isValidEmail,
  MAX_EMAIL_LENGTH,
  MAX_NAME_LENGTH,
  notifySubmission,
} from '@/lib/notify';

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json(
        { error: 'Invalid request body.' },
        { status: 400 }
      );
    }

    const record = body as Record<string, unknown>;

    // Silent honeypot protection against bots
    if (isHoneypotTriggered(record)) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const rawEmail = typeof record.email === 'string' ? record.email.trim().toLowerCase() : '';
    const rawFirstName =
      typeof record.firstName === 'string'
        ? record.firstName.trim()
        : typeof record.name === 'string'
          ? record.name.trim()
          : '';
    const rawFormType = typeof record.formType === 'string' ? record.formType.trim() : '';
    const rawPage = typeof record.page === 'string' ? record.page.trim() : '';

    if (!rawEmail) {
      return NextResponse.json(
        { error: 'Email address is required.' },
        { status: 400 }
      );
    }

    if (rawEmail.length > MAX_EMAIL_LENGTH || !isValidEmail(rawEmail)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (rawFirstName.length > MAX_NAME_LENGTH) {
      return NextResponse.json(
        { error: `Name must be ${MAX_NAME_LENGTH} characters or fewer.` },
        { status: 400 }
      );
    }

    const result = await notifySubmission({
      formType: rawFormType || 'Newsletter / Volunteer Signup',
      name: rawFirstName,
      email: rawEmail,
      page: rawPage || '/get-involved',
      submittedAt: new Date(),
    });

    if (!result.ok) {
      return NextResponse.json(
        { error: result.error || 'Unable to complete signup right now. Please try again shortly.' },
        { status: result.status }
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Subscribe Server Error:', error instanceof Error ? error.message : 'Unknown error');
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
