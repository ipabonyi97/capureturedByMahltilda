export const bookingEmail = 'chiomachimaobi@yahoo.com'

export interface BookingDetails {
  name: string
  email: string
  event: string
  date: string
  location: string
  message: string
  package: string
}

export function buildBookingEmail(details: BookingDetails): string {
  const subject = `Event enquiry: ${details.event} — ${details.date}`
  const body = [
    'Hi Mahtilda,',
    '',
    'I would love to talk about capturing my event!',
    '',
    `Name: ${details.name}`,
    `Email: ${details.email}`,
    `Event: ${details.event}`,
    `Date: ${details.date}`,
    `Location: ${details.location}`,
    ...(details.package ? [`Experience: ${details.package}`] : []),
    '',
    'My vision:',
    details.message || 'Let’s discuss the details together.',
  ].join('\n')
  return `mailto:${bookingEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
