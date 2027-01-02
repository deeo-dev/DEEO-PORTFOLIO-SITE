import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';

interface ContatoBody {
  name?: string;
  message?: string;
}

const { EMAIL_USER, EMAIL_PASS } = process.env;

if (!EMAIL_USER || !EMAIL_PASS) {
  throw new Error('Defina EMAIL_USER e EMAIL_PASS no arquivo .env');
}

const app = express();
app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: 'yahoo',
  auth: { user: EMAIL_USER, pass: EMAIL_PASS },
});

app.post(
  '/api/contato',
  async (req: Request<{}, {}, ContatoBody>, res: Response) => {
    const name = req.body?.name?.trim();
    const message = req.body?.message?.trim();

    if (!name || !message) {
      return res.status(400).json({ error: 'Campos obrigatórios.' });
    }

    try {
      await transporter.sendMail({
        from: `"Portfólio DEEO" <${EMAIL_USER}>`,
        to: EMAIL_USER,
        subject: `Feedback de ${name}`,
        text: `Nome: ${name}\n\n${message}`,
      });
      return res.json({ ok: true });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Falha ao enviar.' });
    }
  }
);

const PORT = Number(process.env.PORT) || 3001;
app.listen(PORT, () => console.log(`API em http://localhost:${PORT}`));