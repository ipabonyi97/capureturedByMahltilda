import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bookingEmail, buildBookingEmail } from './booking.ts'

const details = {
  name: 'Ada & James',
  email: 'ada@example.com',
  event: 'Wedding',
  date: '2027-06-12',
  location: 'Garden & Hall #2',
  message: 'Candid moments, please!\nFamily first ♥',
  package: 'The main event',
}

test('prepares an email with all details and safely encoded special characters', () => {
  const url = new URL(buildBookingEmail(details))
  assert.equal(url.pathname, bookingEmail)
  assert.equal(url.searchParams.get('subject'), 'Event enquiry: Wedding — 2027-06-12')
  const body = url.searchParams.get('body')!
  for (const value of Object.values(details)) assert.ok(body.includes(value))
  assert.equal(url.hash, '')
})

test('omits an unselected package and invites discussion when the vision is blank', () => {
  const url = new URL(buildBookingEmail({ ...details, package: '', message: '' }))
  const body = url.searchParams.get('body')!
  assert.ok(!body.includes('Experience:'))
  assert.ok(body.includes('Let’s discuss the details together.'))
})
