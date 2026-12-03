import {profile} from './data';

// Public form endpoint; no API key or private credentials are required.
export const contactEndpoint = process.env.REACT_APP_CONTACT_ENDPOINT || 'https://formspree.io/f/mbgyrdqw';
export function gmailUrl(subject = '', body = '') {
  const params = new URLSearchParams({view: 'cm', fs: '1', to: profile.email});
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}
export async function sendContact(data, request = fetch) {
  const response = await request(contactEndpoint, {
    method: 'POST',
    headers: {'Content-Type': 'application/json', Accept: 'application/json'},
    body: JSON.stringify(data)
  });
  if (!response.ok) throw new Error(`Contact service returned ${response.status}`);
}
