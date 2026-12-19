import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const allowedOrigins = new Set([
  'https://promade-group-website.vercel.app',
  'http://localhost:5173',
  'http://localhost:4173',
])
const companyEmail = 'promadegroup1@gmail.com'
const categories = new Set(['residential', 'commercial'])
const requestKinds = new Set(['quote', 'appointment'])
const propertyTypes = new Set(['House', 'Apartment or condo', 'Office', 'Retail or shared business space', 'Other'])
const timeWindows = new Set(['Morning', 'Midday', 'Afternoon', 'Flexible'])

function allowedOrigin(origin: string | null) {
  if (!origin) return false
  if (allowedOrigins.has(origin)) return true
  try {
    const url = new URL(origin)
    return url.protocol === 'https:' && /^promade-group-website(?:-[a-z0-9-]+)?\.vercel\.app$/.test(url.hostname)
  } catch {
    return false
  }
}

function json(body: Record<string, unknown>, status: number, origin: string | null) {
  const headers = new Headers({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
  if (allowedOrigin(origin)) {
    headers.set('Access-Control-Allow-Origin', origin)
    headers.set('Vary', 'Origin')
  }
  return new Response(JSON.stringify(body), { status, headers })
}

function text(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]!)
}

Deno.serve(async (request) => {
  const origin = request.headers.get('origin')
  if (request.method === 'OPTIONS') {
    const headers = new Headers({
      'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Max-Age': '86400',
    })
    if (allowedOrigin(origin)) {
      headers.set('Access-Control-Allow-Origin', origin)
      headers.set('Vary', 'Origin')
    }
    return new Response('ok', { headers })
  }
  if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405, origin)
  if (!allowedOrigin(origin)) return json({ error: 'This website is not allowed to submit requests.' }, 403, origin)

  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  const resendKey = Deno.env.get('RESEND_API_KEY')
  const sender = Deno.env.get('RESEND_FROM_EMAIL')
  if (!supabaseUrl || !serviceKey || !resendKey || !sender) {
    return json({ error: 'Online requests are not configured yet. Please call or email PROMADE GROUP.' }, 503, origin)
  }

  try {
    const input = await request.json()
    const requestKind = text(input.request_kind, 20)
    const category = text(input.category, 20)
    const contactName = text(input.contact_name, 120)
    const contactEmail = text(input.contact_email, 254).toLowerCase()
    const contactPhone = text(input.contact_phone, 40)
    const address = text(input.address_line, 240)
    const city = text(input.city, 120)
    const zip = text(input.zip_code, 10)
    const propertyType = text(input.property_type, 80)
    const size = Number(input.approx_size)
    const cleaning = text(input.cleaning_description, 2000)
    const frequency = text(input.frequency, 80)
    const preferredDate = text(input.preferred_date, 10)
    const preferredTime = text(input.preferred_time, 30)
    const alternateDate = text(input.alternate_date, 10) || null
    const alternateTime = text(input.alternate_time, 30) || null
    const additional = text(input.additional_details, 2000)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const isoDate = /^\d{4}-\d{2}-\d{2}$/

    if (!requestKinds.has(requestKind) || !categories.has(category)) return json({ error: 'Choose a valid request type and cleaning category.' }, 400, origin)
    if (!contactName || !emailPattern.test(contactEmail) || !contactPhone || !address || !city || !/^\d{5}(?:-\d{4})?$/.test(zip)) return json({ error: 'Complete your name, contact details, address, city, and valid ZIP code.' }, 400, origin)
    if (!propertyTypes.has(propertyType) || !Number.isSafeInteger(size) || size < 1 || size > 2000000 || !cleaning) return json({ error: 'Complete the property type, approximate size, and cleaning details.' }, 400, origin)
    if (!input.consent_to_contact) return json({ error: 'Please agree that PROMADE GROUP may contact you about this request.' }, 400, origin)
    const validDate = (value: string) => {
      if (!isoDate.test(value)) return false
      const date = new Date(`${value}T00:00:00.000Z`)
      return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value && date >= new Date(new Date().toISOString().slice(0, 10))
    }
    if (!validDate(preferredDate) || !timeWindows.has(preferredTime) || (alternateDate && !validDate(alternateDate)) || (alternateTime && !timeWindows.has(alternateTime))) return json({ error: 'Choose valid future dates and time windows.' }, 400, origin)
    if (alternateDate && !alternateTime) return json({ error: 'Choose a time window for your alternate date.' }, 400, origin)

    const supabase = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } })
    const { data: saved, error: insertError } = await supabase.from('quote_requests').insert({
      request_kind: requestKind, category, contact_name: contactName, contact_email: contactEmail,
      contact_phone: contactPhone, address_line: address, city, state: 'CA', zip_code: zip,
      property_type: propertyType, approx_size: size, cleaning_description: cleaning,
      frequency, preferred_date: preferredDate, preferred_time: preferredTime,
      alternate_date: alternateDate, alternate_time: alternateTime, additional_details: additional,
      consent_to_contact: true, status: 'new', preliminary_estimate: null,
    }).select('id').single()
    if (insertError || !saved) {
      console.error('Request storage failed:', insertError?.message ?? 'No record returned')
      return json({ error: 'We could not save your request. Please call or email PROMADE GROUP.' }, 500, origin)
    }

    const rows = [
      ['Request type', requestKind], ['Category', category], ['Name', contactName],
      ['Email', contactEmail], ['Phone', contactPhone], ['Address', `${address}, ${city}, CA ${zip}`],
      ['Property', propertyType], ['Approximate size', `${size} sq. ft.`], ['Frequency', frequency || 'Not specified'],
      ['Cleaning details', cleaning], ['Preferred date', preferredDate], ['Preferred time', preferredTime],
      ['Alternate date', alternateDate || 'Not specified'], ['Alternate time', alternateTime || 'Not specified'],
      ['Additional details', additional || 'None'], ['Request ID', saved.id],
    ]
    const html = `<h2>New PROMADE GROUP ${escapeHtml(requestKind)} request</h2><table>${rows.map(([label, value]) => `<tr><th align="left" style="padding:6px 12px 6px 0">${escapeHtml(label)}</th><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`).join('')}</table>`

    try {
      const emailResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: sender, to: [companyEmail], subject: `New PROMADE GROUP ${requestKind} request`, html }),
      })
      if (!emailResponse.ok) {
        console.error('Request saved; notification provider returned status:', emailResponse.status)
        return json({ ok: true, id: saved.id, notificationSent: false }, 200, origin)
      }
    } catch (emailError) {
      console.error('Request saved; email notification could not be delivered:', emailError instanceof Error ? emailError.message : 'Unknown provider error')
      return json({ ok: true, id: saved.id, notificationSent: false }, 200, origin)
    }

    return json({ ok: true, id: saved.id, notificationSent: true }, 200, origin)
  } catch (error) {
    console.error('Request validation or processing failed:', error instanceof Error ? error.message : 'Unknown error')
    return json({ error: 'We could not process your request. Please call or email PROMADE GROUP.' }, 400, origin)
  }
})

