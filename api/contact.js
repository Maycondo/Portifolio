import nodemailer from "nodemailer";

// Evita injeção de HTML vinda do formulário
const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const buildEmailHtml = ({ name, email, projectType, budget, deadline, message }) => {
  const n = escapeHtml(name);
  const e = escapeHtml(email);
  const p = escapeHtml(projectType);
  const b = escapeHtml(budget);
  const d = escapeHtml(deadline || "Flexível");
  const m = escapeHtml(message).replace(/\n/g, "<br />");

  const date = new Date().toLocaleString("pt-BR", {
    timeZone: "America/Maceio",
    dateStyle: "long",
    timeStyle: "short",
  });

  const font = "'Josefin Sans', 'Segoe UI', Helvetica, Arial, sans-serif";

  // Linha com label pequena em caixa alta + valor em negrito (igual aos cards de contato)
  const field = (label, value) => `
    <td valign="top" width="50%" class="col" style="width:50%;padding:0 16px 22px 0;">
      <div style="font-family:${font};font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#8a8a8a;margin-bottom:6px;">${label}</div>
      <div style="font-family:${font};font-size:16px;font-weight:700;color:#222222;word-break:break-word;overflow-wrap:anywhere;">${value}</div>
    </td>`;

  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light" />
  <link href="https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
  <title>Novo projeto</title>
  <style>
    @media only screen and (max-width: 620px) {
      .outer { padding: 20px 12px !important; }
      .container { width: 100% !important; }
      .card { padding: 24px 20px !important; }
      .title { font-size: 40px !important; letter-spacing: -1.5px !important; }
      .col { display: block !important; width: 100% !important; box-sizing: border-box !important; padding-right: 0 !important; }
      .message { padding: 16px !important; font-size: 15px !important; }
      .btn { display: block !important; text-align: center !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#f2f2f2;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f2f2f2;">
    <tr>
      <td align="center" class="outer" style="padding:40px 16px;">

        <table role="presentation" width="600" cellpadding="0" cellspacing="0" class="container" style="max-width:600px;width:100%;">

          <!-- Cabeçalho -->
          <tr>
            <td style="padding:0 4px 28px 4px;">
              <div style="font-family:${font};font-size:12px;letter-spacing:4px;text-transform:uppercase;color:#6b6b6b;margin-bottom:14px;">
                01 — Novo contato
              </div>
              <div class="title" style="font-family:${font};font-size:48px;line-height:1.0;font-weight:700;letter-spacing:-2px;color:#222222;">
                Novo<br />projeto.
              </div>
              <div style="font-family:${font};font-size:14px;color:#8a8a8a;margin-top:16px;">
                Recebido em ${date}
              </div>
            </td>
          </tr>

          <!-- Card principal -->
          <tr>
            <td class="card" style="background-color:#ffffff;border:1px solid #e6e6e6;border-radius:16px;padding:36px;">

              <!-- Tipo de projeto (chip escuro) -->
              <div style="font-family:${font};font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#8a8a8a;margin-bottom:10px;">
                Tipo de projeto
              </div>
              <div style="margin-bottom:30px;">
                <span style="display:inline-block;background-color:#222222;color:#ffffff;font-family:${font};font-size:15px;font-weight:600;padding:9px 22px;border-radius:999px;">
                  ${p}
                </span>
              </div>

              <div style="border-top:1px solid #ececec;margin-bottom:28px;"></div>

              <!-- Nome / E-mail -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  ${field("Nome", n)}
                  ${field(
                    "E-mail",
                    `<a href="mailto:${e}" style="color:#222222;text-decoration:none;border-bottom:1px solid #222222;">${e}</a>`
                  )}
                </tr>
                <tr>
                  ${field("Orçamento", b)}
                  ${field("Prazo", d)}
                </tr>
              </table>

              <div style="border-top:1px solid #ececec;margin:6px 0 28px 0;"></div>

              <!-- Mensagem -->
              <div style="font-family:${font};font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#8a8a8a;margin-bottom:12px;">
                Mensagem
              </div>
              <div class="message" style="font-family:${font};font-size:16px;line-height:1.7;word-break:break-word;color:#222222;background-color:#f7f7f7;border-radius:12px;padding:20px;">
                ${m}
              </div>

              <!-- Botão -->
              <div style="margin-top:32px;">
                <a href="mailto:${e}?subject=${encodeURIComponent("Re: Novo projeto: " + projectType)}"
                   class="btn" style="display:inline-block;background-color:#222222;color:#ffffff;font-family:${font};font-size:14px;font-weight:700;text-decoration:none;padding:15px 28px;border-radius:12px;">
                  Responder ${n.split(" ")[0]} &rarr;
                </a>
              </div>

            </td>
          </tr>

          <!-- Rodapé -->
          <tr>
            <td style="padding:24px 4px 0 4px;">
              <span style="display:inline-block;width:8px;height:8px;background-color:#22c55e;border-radius:50%;margin-right:8px;"></span>
              <span style="font-family:${font};font-size:13px;color:#6b6b6b;">
                Enviado pelo formulário do portfólio · Maceió, AL
              </span>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>
</body>
</html>`;
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Método não permitido.",
    });
  }

  try {
    const { name, email, projectType, budget, deadline, message } = req.body || {};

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
    const requiredEnv = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "CONTACT_EMAIL"];
    const missingEnv = requiredEnv.filter((key) => !process.env[key]);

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

    const data = {
      name: name.trim(),
      email: email.trim(),
      projectType: projectType.trim(),
      budget: budget.trim(),
      deadline: deadline?.trim(),
      message: message.trim(),
    };

    await transporter.sendMail({
      from: `"Portfólio · Novo projeto" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL,
      replyTo: data.email,
      subject: `Novo projeto: ${data.projectType} — ${data.name}`,
      // Versão em texto puro (fallback para clientes sem HTML)
      text: [
        `Nome: ${data.name}`,
        `E-mail: ${data.email}`,
        `Tipo de projeto: ${data.projectType}`,
        `Orçamento: ${data.budget}`,
        `Prazo: ${data.deadline || "Flexível"}`,
        "",
        "Mensagem:",
        data.message,
      ].join("\n"),
      html: buildEmailHtml(data),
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