// functions/api/contato.ts

interface Env {
  RESEND_API_KEY: string;
  EMAIL_USER: string; // seu e-mail Yahoo (destinatário)
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  try {
    const body = await request.json();
    const name = body.name?.trim();
    const message = body.message?.trim();

    if (!name || !message) {
      return Response.json({ error: 'Campos obrigatórios.' }, { status: 400 });
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Portfólio DEEO <onboarding@resend.dev>',
        to: [env.EMAIL_USER],
        subject: `Feedback de ${name}`,
        text: `Nome: ${name}\n\n${message}`,
      }),
    });

    if (!res.ok) {
      const error = await res.text();
      console.error('Erro Resend:', error);
      return Response.json({ error: 'Falha ao enviar.' }, { status: 500 });
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error(err);
    return Response.json({ error: 'Falha ao enviar.' }, { status: 500 });
  }
};