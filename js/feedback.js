// Feedback: builds an email to the app owner. No server, no account, nothing is sent
// until the user presses Send in their own email app.
import { CONFIG } from './config.js';

export const FEEDBACK_KINDS = ['idea', 'problem', 'other'];
const SUBJECT = { idea: 'Idea', problem: 'Problem', other: 'Feedback' };

export const feedbackEmail = () => (CONFIG.feedbackEmail || '').trim();

// Returns a mailto: link with the message and a few app details the owner needs to help.
export function feedbackMailto({ to, kind = 'other', text = '', version = '', lang = '', userAgent = '' }) {
  const subject = `TIDEKIN ${SUBJECT[kind] || SUBJECT.other} (v${version})`;
  const body = [
    text.trim(),
    '',
    '---',
    `App version: ${version}`,
    `Language: ${lang}`,
    `Device: ${userAgent}`,
  ].join('\n');
  return `mailto:${encodeURIComponent(to).replace(/%40/g, '@')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Direct sending (no email app) through Web3Forms, a free form-to-email service.
// Turned on by CONFIG.feedbackFormKey; the key is public by design and only lets
// people send messages to the owner's address.
export const FEEDBACK_ENDPOINT = 'https://api.web3forms.com/submit';
export const feedbackFormKey = () => (CONFIG.feedbackFormKey || '').trim();

export function feedbackPayload({ key, kind = 'other', text = '', version = '', lang = '', userAgent = '' }) {
  return {
    access_key: key,
    subject: `TIDEKIN ${SUBJECT[kind] || SUBJECT.other} (v${version})`,
    from_name: 'TIDEKIN app',
    message: text.trim(),
    kind: SUBJECT[kind] || SUBJECT.other,
    app_version: version,
    language: lang,
    device: userAgent,
  };
}

// Sends the message. Resolves to 'sent', 'offline' or 'failed'; never throws.
export async function sendFeedback(fields, { fetchImpl = globalThis.fetch, online = globalThis.navigator?.onLine ?? true } = {}) {
  if (!online) return 'offline';
  try {
    const res = await fetchImpl(FEEDBACK_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(feedbackPayload(fields)),
    });
    const json = await res.json().catch(() => ({}));
    return res.ok && json.success !== false ? 'sent' : 'failed';
  } catch {
    return 'failed';
  }
}
