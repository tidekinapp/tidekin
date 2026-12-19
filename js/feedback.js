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
