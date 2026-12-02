export interface NotifySubmissionInput {
  formType: string;
  name?: string;
  email: string;
  message?: string;
  page: string;
  submittedAt: Date;
}

export interface NotifyResult {
  ok: boolean;
  status: number;
  error?: string;
}

interface CallOutcome {
  ok: boolean;
  status?: number;
  errorBody?: string;
  errorMessage?: string;
}

export const MAX_NAME_LENGTH = 100;
export const MAX_EMAIL_LENGTH = 254;
export const MAX_MESSAGE_LENGTH = 2000;
const MAX_FORM_TYPE_LENGTH = 100;
const MAX_PAGE_LENGTH = 200;
const MAX_SUBJECT_LENGTH = 120;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return email.length > 0 && email.length <= MAX_EMAIL_LENGTH && EMAIL_REGEX.test(email);
}

export function isHoneypotTriggered(body: Record<string, unknown>): boolean {
  const value = body.website;
  return typeof value === 'string' && value.trim().length > 0;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeSubject(raw: string): string {
  return raw
    .replace(/[\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_SUBJECT_LENGTH);
}

function formatIstTimestamp(date: Date): string {
  try {
    const formatted = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(date);
    return `${formatted} IST`;
  } catch {
    return `${date.toISOString()} UTC`;
  }
}

async function sendNotificationEmail(params: {
  apiKey: string;
  senderEmail: string;
  recipients: string[];
  formType: string;
  name: string;
  email: string;
  message: string;
  page: string;
  submittedIst: string;
}): Promise<CallOutcome> {
  const {
    apiKey,
    senderEmail,
    recipients,
    formType,
    name,
    email,
    message,
    page,
    submittedIst,
  } = params;

  const subject = sanitizeSubject(`New ${formType} from ${name || email}`);
  const displayName = name || 'Not provided';
  const htmlMessage = message
    ? escapeHtml(message).replace(/\r?\n/g, '<br />')
    : '<em>No message (newsletter / volunteer updates signup)</em>';
  const textMessage = message || 'No message (newsletter / volunteer updates signup)';

  const htmlContent = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #1a1a1a; line-height: 1.5;">
      <h2 style="margin: 0 0 16px 0; font-size: 18px;">New Website Form Submission</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 640px; border: 1px solid #dddddd;">
        <tbody>
          <tr>
            <td style="padding: 10px 12px; border: 1px solid #dddddd; font-weight: bold; width: 140px; background: #f7f7f5;">Name</td>
            <td style="padding: 10px 12px; border: 1px solid #dddddd;">${escapeHtml(displayName)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border: 1px solid #dddddd; font-weight: bold; background: #f7f7f5;">Email</td>
            <td style="padding: 10px 12px; border: 1px solid #dddddd;">${escapeHtml(email)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border: 1px solid #dddddd; font-weight: bold; background: #f7f7f5;">Form</td>
            <td style="padding: 10px 12px; border: 1px solid #dddddd;">${escapeHtml(formType)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border: 1px solid #dddddd; font-weight: bold; background: #f7f7f5;">Page</td>
            <td style="padding: 10px 12px; border: 1px solid #dddddd;">${escapeHtml(page)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border: 1px solid #dddddd; font-weight: bold; vertical-align: top; background: #f7f7f5;">Message</td>
            <td style="padding: 10px 12px; border: 1px solid #dddddd;">${htmlMessage}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border: 1px solid #dddddd; font-weight: bold; background: #f7f7f5;">Submitted (IST)</td>
            <td style="padding: 10px 12px; border: 1px solid #dddddd;">${escapeHtml(submittedIst)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `.trim();

  const textContent = [
    'New Website Form Submission',
    '---------------------------',
    `Name: ${displayName}`,
    `Email: ${email}`,
    `Form: ${formType}`,
    `Page: ${page}`,
    `Submitted (IST): ${submittedIst}`,
    '',
    'Message:',
    textMessage,
  ].join('\n');

  const payload: Record<string, unknown> = {
    sender: {
      name: 'The Roadsides Website',
      email: senderEmail,
    },
    to: recipients.map((addr) => ({ email: addr })),
    subject,
    htmlContent,
    textContent,
  };

  if (isValidEmail(email)) {
    payload.replyTo = name ? { email, name } : { email };
  }

  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return { ok: true, status: response.status };
    }

    const errorBody = await response.text().catch(() => '');
    return { ok: false, status: response.status, errorBody };
  } catch (err) {
    return {
      ok: false,
      errorMessage: err instanceof Error ? err.message : 'Network error',
    };
  }
}

async function upsertBrevoContact(params: {
  apiKey: string;
  listId: number;
  formType: string;
  name: string;
  email: string;
  message?: string;
}): Promise<CallOutcome> {
  const { apiKey, listId, formType, name, email, message } = params;

  const attributes: Record<string, string> = {
    SOURCE: formType,
  };

  if (name) {
    attributes.FIRSTNAME = name;
  }

  if (message && message.length > 0) {
    attributes.MESSAGE = message;
  }

  const payload = {
    email,
    attributes,
    listIds: [listId],
    updateEnabled: true,
  };

  try {
    const response = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify(payload),
    });

    if (response.ok || response.status === 204) {
      return { ok: true, status: response.status };
    }

    const errorBody = await response.text().catch(() => '');
    if (errorBody.includes('duplicate_parameter')) {
      return { ok: true, status: response.status };
    }

    return { ok: false, status: response.status, errorBody };
  } catch (err) {
    return {
      ok: false,
      errorMessage: err instanceof Error ? err.message : 'Network error',
    };
  }
}

export async function notifySubmission(input: NotifySubmissionInput): Promise<NotifyResult> {
  const requiredEnvVars = [
    'BREVO_API_KEY',
    'BREVO_LIST_ID',
    'BREVO_SENDER_EMAIL',
    'CONTACT_NOTIFY_EMAIL',
  ] as const;

  for (const envName of requiredEnvVars) {
    const value = process.env[envName];
    if (!value || !value.trim()) {
      console.error(`Missing required environment variable: ${envName}`);
      return {
        ok: false,
        status: 500,
        error: 'Server configuration error. Please try again later.',
      };
    }
  }

  const apiKey = process.env.BREVO_API_KEY!.trim();
  const listId = Number(process.env.BREVO_LIST_ID!.trim());
  const senderEmail = process.env.BREVO_SENDER_EMAIL!.trim();
  const recipients = process.env.CONTACT_NOTIFY_EMAIL!
    .split(',')
    .map((addr) => addr.trim())
    .filter((addr) => addr.length > 0);

  if (!Number.isInteger(listId) || listId <= 0) {
    console.error('Invalid required environment variable: BREVO_LIST_ID');
    return {
      ok: false,
      status: 500,
      error: 'Server configuration error. Please try again later.',
    };
  }

  if (!isValidEmail(senderEmail)) {
    console.error('Invalid required environment variable: BREVO_SENDER_EMAIL');
    return {
      ok: false,
      status: 500,
      error: 'Server configuration error. Please try again later.',
    };
  }

  if (recipients.length === 0) {
    console.error('Invalid required environment variable: CONTACT_NOTIFY_EMAIL');
    return {
      ok: false,
      status: 500,
      error: 'Server configuration error. Please try again later.',
    };
  }

  const cleanEmail = input.email.trim().toLowerCase();
  const cleanName = (input.name || '').trim().slice(0, MAX_NAME_LENGTH);
  const cleanMessage = (input.message || '').trim().slice(0, MAX_MESSAGE_LENGTH);
  const cleanFormType = (input.formType || 'Website Form')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, MAX_FORM_TYPE_LENGTH);
  const cleanPage = (input.page || '/')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, MAX_PAGE_LENGTH);
  const submittedIst = formatIstTimestamp(input.submittedAt);

  const hasMessage = cleanMessage.length > 0;
  const shouldSendEmail = hasMessage || process.env.NOTIFY_ON_NEWSLETTER === 'true';

  if (!shouldSendEmail) {
    const [contactSettled] = await Promise.allSettled([
      upsertBrevoContact({
        apiKey,
        listId,
        formType: cleanFormType,
        name: cleanName,
        email: cleanEmail,
      }),
    ]);

    const contactResult: CallOutcome =
      contactSettled.status === 'fulfilled'
        ? contactSettled.value
        : { ok: false, errorMessage: 'Contact request rejected' };

    if (!contactResult.ok) {
      console.error('Brevo contact sync failed:', {
        status: contactResult.status,
        body: contactResult.errorBody || contactResult.errorMessage,
      });
      return {
        ok: false,
        status: 502,
        error: 'Unable to complete signup right now. Please try again shortly.',
      };
    }

    return { ok: true, status: 200 };
  }

  const [emailSettled, contactSettled] = await Promise.allSettled([
    sendNotificationEmail({
      apiKey,
      senderEmail,
      recipients,
      formType: cleanFormType,
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage,
      page: cleanPage,
      submittedIst,
    }),
    upsertBrevoContact({
      apiKey,
      listId,
      formType: cleanFormType,
      name: cleanName,
      email: cleanEmail,
      message: hasMessage ? cleanMessage : undefined,
    }),
  ]);

  const emailResult: CallOutcome =
    emailSettled.status === 'fulfilled'
      ? emailSettled.value
      : { ok: false, errorMessage: 'Email request rejected' };

  const contactResult: CallOutcome =
    contactSettled.status === 'fulfilled'
      ? contactSettled.value
      : { ok: false, errorMessage: 'Contact request rejected' };

  if (!emailResult.ok) {
    console.error('Brevo notification email failed:', {
      status: emailResult.status,
      body: emailResult.errorBody || emailResult.errorMessage,
    });
  }

  if (!contactResult.ok) {
    console.error('Brevo contact sync failed:', {
      status: contactResult.status,
      body: contactResult.errorBody || contactResult.errorMessage,
    });
  }

  if (emailResult.ok || contactResult.ok) {
    return { ok: true, status: 200 };
  }

  return {
    ok: false,
    status: 502,
    error: 'Unable to process your submission right now. Please try again shortly.',
  };
}
