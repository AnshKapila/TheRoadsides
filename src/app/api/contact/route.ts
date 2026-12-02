import { NextResponse } from 'next/server';
import {
  isHoneypotTriggered,
  isValidEmail,
  MAX_EMAIL_LENGTH,
  MAX_MESSAGE_LENGTH,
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

    const rawName = typeof record.name === 'string' ? record.name.trim() : '';
    const rawEmail = typeof record.email === 'string' ? record.email.trim().toLowerCase() : '';
    const rawMessage = typeof record.message === 'string' ? record.message.trim() : '';
    const rawSubject = typeof record.subject === 'string' ? record.subject.trim() : '';
    const rawFormType = typeof record.formType === 'string' ? record.formType.trim() : '';
    const rawPage = typeof record.page === 'string' ? record.page.trim() : '';

    if (!rawName || !rawEmail || !rawMessage) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    if (rawName.length > MAX_NAME_LENGTH) {
      return NextResponse.json(
        { error: `Name must be ${MAX_NAME_LENGTH} characters or fewer.` },
        { status: 400 }
      );
    }

    if (rawEmail.length > MAX_EMAIL_LENGTH || !isValidEmail(rawEmail)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (rawMessage.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.` },
        { status: 400 }
      );
    }

    const formType = rawFormType || rawSubject || 'Contact Inquiry';
    const page = rawPage || '/contact';

    const result = await notifySubmission({
      formType,
      name: rawName,
      email: rawEmail,
      message: rawMessage,
      page,
      submittedAt: new Date(),
    });

    if (!result.ok) {
      return NextResponse.json(
        { error: result.error || 'Failed to send message.' },
        { status: result.status }
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Contact API Error:', error instanceof Error ? error.message : 'Unknown error');
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
