import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bookingEndpoint, submitBooking } from './booking.ts'

const details = {
  name: 'Ada & James',
  email: 'ada@example.com',
  event: 'Wedding',
  date: '2027-06-12',
  location: 'Garden & Hall #2',
  message: 'Candid moments, please!\nFamily first ♥',
  package: 'The main event',
}

test('submits all event details and the reply email to Formspree', async context => {
  const request = context.mock.method(globalThis, 'fetch', async (url: string, options: RequestInit) => {
    assert.equal(url, bookingEndpoint)
    assert.equal(options.method, 'POST')
    assert.deepEqual(JSON.parse(String(options.body)), {
      ...details,
      _subject: 'Event enquiry: Wedding — 2027-06-12',
    })
    return Response.json({ ok: true })
  })
  await submitBooking(details)
  assert.equal(request.mock.callCount(), 1)
})

test('reports rejection and quota limits without claiming success', async context => {
  const request = context.mock.method(globalThis, 'fetch', async () => new Response('', { status: 422 }))
  await assert.rejects(submitBooking(details), /did not accept/)
  request.mock.mockImplementation(async () => new Response('', { status: 429 }))
  await assert.rejects(submitBooking(details), /at its limit/)
})

test('requires positive confirmation and surfaces network failures', async context => {
  const request = context.mock.method(globalThis, 'fetch', async () => Response.json({ ok: false }))
  await assert.rejects(submitBooking(details), /could not confirm/)
  request.mock.mockImplementation(async () => { throw new TypeError('Failed to fetch') })
  await assert.rejects(submitBooking(details), /Failed to fetch/)
})
