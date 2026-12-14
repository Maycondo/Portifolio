
import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Método não permitido.",
    });
  }

  try {
    const {
      name,
      email,
      projectType,
      budget,
      deadline,
      message,
    } = req.body || {};

    // Validação dos campos
    if (
      !name?.trim() ||
      !email?.trim() ||
      !projectType?.trim() ||
      !budget?.trim() ||
      !message?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Preencha todos os campos obrigatórios.",
      });
    }

    // Verificação das variáveis de ambiente
    const requiredEnv = [
      "SMTP_HOST",
      "SMTP_PORT",
      "SMTP_USER",
      "SMTP_PASS",
      "CONTACT_EMAIL",
    ];

    const missingEnv = requiredEnv.filter(
      (key) => !process.env[key]
    );

    if (missingEnv.length > 0) {
      console.error("Variáveis ausentes:", missingEnv);

      return res.status(500).json({
        success: false,
        message: "Configuração de e-mail incompleta.",
      });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Formulário do Portfólio" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL,
      replyTo: email.trim(),
      subject: `Novo projeto: ${projectType}`,
      text: `
      Nome: ${name}
      E-mail: ${email}
      Tipo de projeto: ${projectType}
      Orçamento: ${budget}
      Prazo: ${deadline || "Não informado"}

      Mensagem:
      ${message}
      `,
    });

    return res.status(200).json({
      success: true,
      message: "Mensagem enviada com sucesso.",
    });

  } catch (error) {
    console.error("Erro ao enviar e-mail:", error);

    return res.status(500).json({
      success: false,
      message: "Não foi possível enviar o e-mail.",
    });
  }
}
