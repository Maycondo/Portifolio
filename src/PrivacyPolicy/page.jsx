
import { useEffect, useState } from "react";
import "./PrivacyPolicy.css";

const DADOS = {
  nome: "Maycon Douglas Niculau dos Santos",
  atividade: "Desenvolvedor de Software Freelancer",
  email: "Maycondouglasnicolau@gmail.com",
  atualizadoEm: "19 de dezembro de 2026",
};

const TRADUCOES = {
  PT: {
    voltar: "Voltar ao portfólio",
    identificacao: "05 - INFORMAÇÕES",
    titulo: <>Política de<br />Privacidade.</>,
    introducao:
      "Sua privacidade é importante. Esta política explica como os dados pessoais fornecidos por meio do formulário de contato deste portfólio são coletados, utilizados, armazenados e protegidos, em conformidade com a Lei Geral de Proteção de Dados (LGPD).",
    atualizado: "Atualizada em",
    secoes: [
      {
        titulo: "1. Quem é o responsável pelos seus dados",
        texto: `Eu, ${DADOS.nome}, atuando como ${DADOS.atividade}, sou responsável pelo tratamento dos dados pessoais coletados por meio deste site, observando as disposições da Lei nº 13.709/2018 (Lei Geral de Proteção de Dados – LGPD).`,
      },
      {
        titulo: "2. Quais dados são coletados",
        texto: "Quando você utiliza o formulário de contato do meu portfólio, posso coletar as seguintes informações:",
        lista: [
          "Nome;",
          "Endereço de e-mail;",
          "Tipo de projeto desejado;",
          "Orçamento estimado para o projeto;",
          "Prazo desejado para a entrega;",
          "Mensagem e demais informações fornecidas voluntariamente.",
        ],
        final:
          "Não solicito dados pessoais sensíveis pelo formulário. Por isso, evite compartilhar informações como documentos pessoais, informações financeiras ou dados sensíveis na mensagem.",
      },
      {
        titulo: "3. Para que utilizo seus dados",
        texto: "As informações fornecidas são utilizadas para:",
        lista: [
          "Responder às solicitações enviadas pelo formulário;",
          "Entender suas necessidades e objetivos;",
          "Avaliar o escopo e a viabilidade do projeto;",
          "Preparar orçamentos e propostas comerciais;",
          "Estabelecer contato para possíveis contratações.",
        ],
        final:
          "Seus dados não são vendidos e não são utilizados para finalidades incompatíveis com aquelas informadas nesta política.",
      },
      {
        titulo: "4. Qual é a base legal para o tratamento",
        texto:
          "O tratamento dos dados enviados pelo formulário ocorre principalmente para a realização de procedimentos preliminares relacionados a uma possível contratação, a pedido do próprio titular, conforme o artigo 7º, inciso V, da LGPD. Quando houver contratação, os dados também poderão ser tratados para a execução do contrato e cumprimento de obrigações legais.",
      },
      {
        titulo: "5. Com quem os dados podem ser compartilhados",
        texto:
          "Para possibilitar o funcionamento do site e o recebimento das mensagens, os dados poderão ser processados por prestadores de serviços tecnológicos, como:",
        lista: [
          "Serviços de hospedagem e infraestrutura do site;",
          "Serviços de envio e recebimento de e-mails;",
          "Provedores de infraestrutura necessários ao funcionamento do formulário.",
        ],
        final:
          "Esses serviços recebem apenas os dados necessários para suas respectivas finalidades. O compartilhamento também poderá ocorrer quando exigido por lei ou por autoridade competente.",
      },
      {
        titulo: "6. Por quanto tempo os dados são armazenados",
        texto:
          "Os dados enviados pelo formulário são mantidos pelo período necessário para responder à solicitação, realizar tratativas comerciais e cumprir eventuais obrigações legais. Quando não forem mais necessários, serão eliminados ou anonimizados, ressalvadas as hipóteses legais de conservação.",
        final:
          "O prazo de retenção deve corresponder ao período efetivamente adotado para contatos sem contratação.",
      },
      {
        titulo: "7. Quais são os seus direitos",
        texto: "De acordo com a LGPD, você pode solicitar, conforme aplicável:",
        lista: [
          "Confirmação da existência de tratamento dos seus dados;",
          "Acesso aos dados pessoais tratados;",
          "Correção de informações incompletas ou desatualizadas;",
          "Anonimização, bloqueio ou eliminação de dados desnecessários;",
          "Eliminação dos dados tratados com consentimento, quando aplicável;",
          "Informações sobre o compartilhamento dos seus dados;",
          "Revogação do consentimento, quando essa for a base legal utilizada.",
        ],
        final:
          "Para exercer seus direitos ou esclarecer dúvidas sobre o tratamento dos seus dados, entre em contato pelo e-mail:",
        email: true,
      },
      {
        titulo: "8. Como protegemos suas informações",
        texto:
          "Adoto medidas técnicas e administrativas adequadas para proteger os dados pessoais contra acessos não autorizados, perda, alteração ou divulgação indevida. O site utiliza conexão HTTPS e o acesso às informações recebidas é limitado às finalidades necessárias para o atendimento das solicitações.",
      },
      {
        titulo: "9. Cookies e tecnologias semelhantes",
        texto:
          "Este site não utiliza, atualmente, cookies de publicidade ou rastreamento para fins de marketing. Caso novas ferramentas sejam implementadas e passem a utilizar cookies ou tecnologias semelhantes, esta política será atualizada para informar sua finalidade e as opções disponíveis aos visitantes.",
      },
      {
        titulo: "10. Atualizações desta política",
        texto:
          "Esta Política de Privacidade poderá ser atualizada para refletir alterações nos serviços, nas funcionalidades do site ou nas práticas de tratamento de dados. A data da última atualização estará sempre indicada no início desta página.",
      },
      {
        titulo: "11. Contato",
        texto:
          "Se você tiver dúvidas, solicitações ou desejar obter mais informações sobre esta Política de Privacidade e o tratamento dos seus dados pessoais, entre em contato pelo endereço:",
        email: true,
      },
    ],
    rodape: "Todos os direitos reservados.",
    inicio: "Voltar ao início",
  },

  EN: {
    voltar: "Back to portfolio",
    identificacao: "05 - INFORMATION",
    titulo: <>Privacy<br />Policy.</>,
    introducao:
      "Your privacy is important. This policy explains how personal data provided through the contact form on this portfolio is collected, used, stored, and protected in accordance with applicable data protection laws.",
    atualizado: "Last updated on",
    secoes: [
      {
        titulo: "1. Who is responsible for your data",
        texto: `I, ${DADOS.nome}, working as a ${DADOS.atividade}, am responsible for processing the personal data collected through this website.`,
      },
      {
        titulo: "2. What data is collected",
        texto: "When you use the contact form on my portfolio, I may collect the following information:",
        lista: [
          "Name;",
          "Email address;",
          "Desired project type;",
          "Estimated project budget;",
          "Desired delivery deadline;",
          "Message and other information voluntarily provided.",
        ],
        final:
          "I do not request sensitive personal data through the form. Please avoid sharing personal documents, financial information, or sensitive data in your message.",
      },
      {
        titulo: "3. How your data is used",
        texto: "The information provided is used to:",
        lista: [
          "Respond to requests submitted through the form;",
          "Understand your needs and goals;",
          "Evaluate the scope and feasibility of the project;",
          "Prepare estimates and commercial proposals;",
          "Establish contact regarding potential projects.",
        ],
        final:
          "Your data is not sold or used for purposes incompatible with those described in this policy.",
      },
      {
        titulo: "4. Legal basis for processing",
        texto:
          "Data submitted through the form is primarily processed to take preliminary steps related to a potential contract, at the request of the data subject. Where applicable, data may also be processed to perform a contract and comply with legal obligations.",
      },
      {
        titulo: "5. Who may receive your data",
        texto:
          "To operate the website and receive messages, your data may be processed by technology service providers, such as:",
        lista: [
          "Website hosting and infrastructure providers;",
          "Email sending and receiving services;",
          "Infrastructure providers required for the contact form to work.",
        ],
        final:
          "These services receive only the data necessary for their respective purposes. Data may also be shared when required by law or a competent authority.",
      },
      {
        titulo: "6. How long your data is stored",
        texto:
          "Data submitted through the form is retained for as long as necessary to respond to requests, handle business discussions, and comply with any legal obligations. When no longer needed, it will be deleted or anonymized, subject to applicable legal retention requirements.",
        final:
          "The retention period must reflect the actual period adopted for contacts that do not result in a contract.",
      },
      {
        titulo: "7. Your rights",
        texto: "Under applicable data protection laws, you may request, where applicable:",
        lista: [
          "Confirmation that your personal data is being processed;",
          "Access to your personal data;",
          "Correction of incomplete or outdated information;",
          "Anonymization, blocking, or deletion of unnecessary data;",
          "Deletion of data processed based on consent, where applicable;",
          "Information about data sharing;",
          "Withdrawal of consent when consent is the legal basis.",
        ],
        final:
          "To exercise your rights or ask questions about how your data is processed, contact me by email:",
        email: true,
      },
      {
        titulo: "8. How your information is protected",
        texto:
          "I adopt appropriate technical and administrative measures to protect personal data against unauthorized access, loss, alteration, or improper disclosure. The website uses an HTTPS connection, and access to received information is limited to what is necessary to handle requests.",
      },
      {
        titulo: "9. Cookies and similar technologies",
        texto:
          "This website does not currently use advertising or tracking cookies for marketing purposes. If new tools are implemented that use cookies or similar technologies, this policy will be updated to explain their purposes and the options available to visitors.",
      },
      {
        titulo: "10. Updates to this policy",
        texto:
          "This Privacy Policy may be updated to reflect changes to services, website features, or data processing practices. The date of the latest update will always be displayed at the beginning of this page.",
      },
      {
        titulo: "11. Contact",
        texto:
          "If you have questions, requests, or would like more information about this Privacy Policy and the processing of your personal data, please contact me at:",
        email: true,
      },
    ],
    rodape: "All rights reserved.",
    inicio: "Back to top",
  },
};

export default function PoliticaDePrivacidadePage() {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("language") === "EN" ? "EN" : "PT";
  });

  const [getyear, setGetyear] = useState(0);

  useEffect(() => {
    setGetyear(new Date().getFullYear());
  }, []);

  const t = TRADUCOES[language];

  useEffect(() => {
    document.title =
      language === "PT"
        ? "Política de Privacidade | Maycon Douglas"
        : "Privacy Policy | Maycon Douglas";
  }, [language]);

  useEffect(() => {
    const updateLanguage = () => {
      setLanguage(
        localStorage.getItem("language") === "EN" ? "EN" : "PT"
      );
    };

    window.addEventListener("storage", updateLanguage);

    return () => {
      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  return (
    <main className="page">
      <article className="container">

        <a
          href={`/#${language === "PT" ? "contatos" : "contacts"}`}
          className="voltar"
        >
          <span>←</span> {t.voltar}
        </a>

        <header className="cabecalho-politica">
          <span className="identificacao">
            {t.identificacao}
          </span>

          <h1 className="titulo">{t.titulo}</h1>

          <p className="atualizacao">
            {t.atualizado} {DADOS.atualizadoEm}
          </p>
        </header>

        <p className="intro">{t.introducao}</p>

        <div className="conteudo-politica">
          {t.secoes.map((secao) => (
            <section key={secao.titulo} className="secao">

              <h2>{secao.titulo}</h2>

              <p>{secao.texto}</p>

              {secao.lista && (
                <ul>
                  {secao.lista.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              )}

              {secao.final && <p>{secao.final}</p>}

              {secao.email && (
                <a
                  href={`mailto:${DADOS.email}`}
                  className="email-politica"
                >
                  {DADOS.email}
                </a>
              )}

            </section>
          ))}
        </div>

        <footer className="rodape-politica">
          <p>
            © {getyear} {DADOS.nome}. {t.rodape}
          </p>
        </footer>

      </article>
    </main>
  );
}
