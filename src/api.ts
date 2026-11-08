// Submissions are persisted by Netlify Forms (free tier) on the deployed site.
// The matching static forms live in index.html so Netlify's build bot registers
// the endpoints; the React forms POST URL-encoded bodies to the same names.
export class FormError extends Error {
  constructor(public code: string, public status = 0) {
    super(code)
  }
}

export async function submitForm(formName: string, fields: Record<string, string>): Promise<void> {
  const body = new URLSearchParams({ 'form-name': formName, ...fields }).toString()
  let res: Response
  try {
    res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      signal: AbortSignal.timeout(20_000),
    })
  } catch {
    throw new FormError('network_error', 0)
  }
  // Netlify answers a stored submission with 200 (or a 3xx thank-you redirect).
  if (!res.ok && res.status !== 302 && res.status !== 303) {
    throw new FormError('submit_failed', res.status)
  }
}