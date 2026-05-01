import { Request, Response } from 'express'
import { sendMail } from '../../config/mailer'

export async function send(req: Request, res: Response) {
  const { name, email, phone, subject, message } = req.body

  try {
    await sendMail({
      to: 'contato@pixelarena.com.br',
      subject: `[Contato] ${subject}`,
      html: `
        <h2>Nova mensagem de contato</h2>
        <p><strong>Nome:</strong> ${name}</p>
        <p><strong>E-mail:</strong> ${email}</p>
        ${phone ? `<p><strong>Telefone:</strong> ${phone}</p>` : ''}
        <p><strong>Assunto:</strong> ${subject}</p>
        <p><strong>Mensagem:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    })

    await sendMail({
      to: email,
      subject: 'PixelArena — Recebemos sua mensagem!',
      html: `
        <div style="font-family:sans-serif;">
          <h1 style="color:#FF6B35;">PixelArena</h1>
          <p>Olá ${name}, recebemos sua mensagem e retornaremos em breve!</p>
          <p>Equipe PixelArena 🎮</p>
        </div>
      `,
    })

    return res.json({ message: 'Mensagem enviada com sucesso!' })
  } catch {
    return res.status(500).json({ message: 'Erro ao enviar mensagem' })
  }
}
