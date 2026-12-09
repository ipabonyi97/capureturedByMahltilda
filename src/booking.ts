export const bookingEmail = 'chiomachimaobi@yahoo.com'
export const bookingEndpoint = 'https://formspree.io/f/mbgydglo'

export interface BookingDetails {
  name: string
  email: string
  event: string
  date: string
  location: string
  message: string
  package: string
}

export async function submitBooking(details: BookingDetails): Promise<void> {
  const response = await fetch(bookingEndpoint, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...details,
      _subject: `Event enquiry: ${details.event} — ${details.date}`,
    }),
    signal: AbortSignal.timeout(30000),
  })
  if (!response.ok) {
    if (response.status === 429) throw new Error('The enquiry service is temporarily at its limit. Please email Mahtilda directly.')
    throw new Error('The enquiry service did not accept your submission. Please check your details or email Mahtilda directly.')
  }
  const result: unknown = await response.json()
  if (typeof result !== 'object' || result === null || !('ok' in result) || result.ok !== true) {
    throw new Error('We could not confirm your enquiry was accepted. Please email Mahtilda directly before trying again.')
  }
}
