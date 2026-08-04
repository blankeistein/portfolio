interface Env {
  TURNSTILE_SECRET_KEY: string
  EMAIL: {
    send(message: {
      from: { email: string; name: string }
      replyTo?: string
      subject: string
      text: string
      html: string
    }): Promise<unknown>
  }
}

type ContactPayload = { nama?: unknown; email?: unknown; subjek?: unknown; message?: unknown; turnstileToken?: unknown }

const escapeHtml = (value: string) => value.replace(/[&<>'"]/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;',
})[character] ?? character)

const asText = (value: unknown) => typeof value === 'string' ? value.trim() : ''

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 })

    try {
      const payload = await request.json<ContactPayload>()
      const nama = asText(payload.nama)
      const email = asText(payload.email)
      const subjek = asText(payload.subjek)
      const message = asText(payload.message)
      const turnstileToken = asText(payload.turnstileToken)

      if (!nama || !email || !subjek || !message || !turnstileToken || !email.includes('@')) {
        return Response.json({ error: 'Data form belum lengkap.' }, { status: 400 })
      }

      const verificationResponse = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          secret: env.TURNSTILE_SECRET_KEY,
          response: turnstileToken,
          remoteip: request.headers.get('CF-Connecting-IP'),
        }),
      })
      const verification = await verificationResponse.json<{ success: boolean; hostname?: string; action?: string }>()
      const validHostnames = new Set(['blankeistein.dev', 'www.blankeistein.dev'])
      if (!verification.success || verification.action !== 'contact' || !validHostnames.has(verification.hostname ?? '')) {
        return Response.json({ error: 'Verifikasi keamanan gagal. Silakan coba lagi.' }, { status: 403 })
      }

      await env.EMAIL.send({
        from: { email: 'contact@blankeistein.dev', name: 'Portfolio Andika' },
        replyTo: email,
        subject: `[Portfolio] ${subjek}`,
        text: `Nama: ${nama}\nEmail: ${email}\n\nPesan:\n${message}`,
        html: `<h2>Pesan baru dari portofolio</h2><p><strong>Nama:</strong> ${escapeHtml(nama)}<br><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Pesan:</strong><br>${escapeHtml(message).replace(/\n/g, '<br>')}</p>`,
      })

      return Response.json({ ok: true })
    } catch {
      return Response.json({ error: 'Pesan tidak dapat dikirim.' }, { status: 500 })
    }
  },
}
