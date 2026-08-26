import Image from "next/image";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  LockKeyhole,
  Newspaper,
} from "lucide-react";
import { CurrentDate } from "./current-date";

const checkoutUrl = "https://pay.cakto.com.br/bqm8ksb_1065013";

const evidence = [
  {
    tag: "SENADO FEDERAL",
    title: "O vídeo do GSI chegou à CPMI",
    text: "O depoimento de Gonçalves Dias entrou na apuração dos atos de ação e omissão ocorridos em 8 de janeiro.",
    source: "Ver registro oficial do Senado",
    href: "https://www12.senado.leg.br/noticias/materias/2023/08/25/goncalves-dias-presta-depoimento-na-cpmi-nesta-quinta-feira",
  },
  {
    tag: "CGU E POLÍCIA FEDERAL",
    title: "A Operação Sem Desconto avançou",
    text: "Órgãos oficiais divulgaram ações para investigar descontos associativos não autorizados em benefícios do INSS.",
    source: "Ver registro oficial da PF",
    href: "https://www.gov.br/pf/pt-br/assuntos/noticias/2025/05/policia-federal-cumpre-mandado-judicial-em-investigacao-que-apura-fraudes-no-inss",
  },
  {
    tag: "TRIBUNAL DE CONTAS DA UNIÃO",
    title: "Contas de 2025 tiveram ressalvas",
    text: "O parecer técnico do TCU considerou as contas em condições de aprovação pelo Congresso, mas apresentou ressalvas e alertas.",
    source: "Ver registro oficial do TCU",
    href: "https://portal.tcu.gov.br/imprensa/minuto-do-tcu/uh02uj7tlfi8ecz71vjdsfpn",
  },
];

export default function Home() {
  return (
    <main>
      <div className="topline">
        <div className="container">
          <span>ESPECIAL</span>
          <p>Política • Documento • Contexto</p>
          <CurrentDate />
        </div>
      </div>

      <header className="masthead">
        <div className="container masthead-inner">
          <div className="brand-icon" aria-hidden="true">P</div>
          <div>
            <p className="brand">PANORAMA BRASIL</p>
            <p className="brand-line">Informação além da manchete</p>
          </div>
        </div>
      </header>

      <article className="container story">
        <header className="story-header">
          <p className="kicker">
            <Newspaper size={16} aria-hidden="true" />
            REPORTAGEM ESPECIAL
          </p>
          <h1>
            Documentos revelam uma linha do tempo que as notícias soltas não mostram
          </h1>
          <p className="subtitle">
            GSI, gastos públicos, crises diplomáticas, INSS e decisões do TCU:
            os episódios que marcaram o terceiro mandato agora reunidos em contexto.
          </p>
          <div className="meta">
            <span>Leitura documental</span>
            <CurrentDate format="long" prefix="Atualizado em " />
          </div>
        </header>

        <div className="news-copy">
          <p className="lead">
            A cada semana, uma nova manchete toma o lugar da anterior. O problema
            é que, sem uma sequência clara, fatos documentados, investigações e
            acusações acabam parecendo a mesma coisa.
          </p>
          <p>
            Ao colocar os acontecimentos em ordem, surge um retrato mais completo:
            o que foi registrado, como as instituições reagiram e o que ainda
            depende de apuração ou julgamento.
          </p>
        </div>

        <section className="evidence-section" aria-labelledby="proof-title">
          <div className="section-title">
            <span>PROVAS DOCUMENTAIS</span>
            <h2 id="proof-title">Três registros oficiais citados no dossiê</h2>
          </div>

          <div className="evidence-grid">
            {evidence.map((item) => (
              <article className="evidence-card" key={item.title}>
                <p className="evidence-tag">{item.tag}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.source}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <aside className="context-note">
          <strong>Importante:</strong>
          <p>
            A existência de investigação, auditoria ou ressalva não equivale a
            uma declaração de culpa. O material preserva essa diferença em todas
            as entradas.
          </p>
        </aside>

        <section className="offer" id="oferta" aria-labelledby="offer-title">
          <div className="offer-image">
            <Image
              src="/images/capa-dossie-terceiro-mandato.png"
              alt="Capa ilustrativa do e-book 100 Notícias do Terceiro Mandato"
              width={992}
              height={1634}
              priority
              sizes="(max-width: 720px) 62vw, 340px"
            />
          </div>

          <div className="offer-content">
            <p className="offer-kicker">DOSSIÊ DIGITAL COMPLETO</p>
            <h2 id="offer-title">100 Notícias do Terceiro Mandato</h2>
            <p className="offer-text">
              Leia a sequência completa dos fatos em um material organizado,
              direto e acompanhado de fontes.
            </p>

            <ul>
              <li><Check aria-hidden="true" /> 100 notícias numeradas</li>
              <li><Check aria-hidden="true" /> 109 páginas em PDF</li>
              <li><Check aria-hidden="true" /> Cinco capítulos temáticos</li>
              <li><Check aria-hidden="true" /> Fontes indicadas em cada notícia</li>
            </ul>

            <div className="price">
              <p>ACESSO AO E-BOOK POR APENAS</p>
              <div><span>R$</span><strong>17</strong><span>,00</span></div>
              <small>pagamento único</small>
            </div>

            <a
              className="cta"
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <BookOpen size={20} aria-hidden="true" />
              QUERO ACESSAR O DOSSIÊ
            </a>

            <p className="secure">
              <LockKeyhole size={13} aria-hidden="true" />
              Compra processada no ambiente seguro da Cakto
            </p>
          </div>
        </section>

        <p className="image-disclaimer">
          A capa é uma montagem editorial ilustrativa gerada por IA e não
          representa fotografia, prova ou reconstituição literal dos fatos.
        </p>
      </article>

      <footer>
        <div className="container footer-inner">
          <strong>PANORAMA BRASIL</strong>
          <p>
            Conteúdo editorial independente. Não representa governo, partido
            político ou órgão público.
          </p>
        </div>
      </footer>
    </main>
  );
}
