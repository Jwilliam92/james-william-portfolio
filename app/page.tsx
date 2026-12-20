import { ArrowDown, ArrowUpRight, ArrowUp, Download, Plus } from "lucide-react";
import Sculpture from "./sculpture";

const work = [
  {
    title: "Assistente com RAG",
    type: "IA generativa",
    source: "RAG",
    stack: "LangGraph / MiniLM / FastAPI / React",
    text: "RAG, ou geração aumentada por recuperação, combina um modelo de linguagem com uma busca em documentos. O assistente transforma a pergunta e os textos em vetores, recupera os trechos mais próximos e usa esse contexto para gerar a resposta. Participei da construção desse fluxo com embeddings MiniLM, orquestração em LangGraph, API em FastAPI e interface em React.",
  },
  {
    title: "Tarefas Perto",
    type: "Produto digital",
    source: "Startup",
    stack: "React Native / Firebase / Firestore / Pagar.me / Machine Learning",
    text: "Liderei o desenvolvimento de uma plataforma de serviços domésticos em React Native, com backend em Firebase e Firestore. O app usa geolocalização, verificação de identidade e pagamento em garantia via Pagar.me. Também projetei um modelo de Machine Learning para ordenar os prestadores. O beta saiu para Android e iOS, e o projeto foi um dos 80 selecionados no Startup NE 2025.",
  },
  {
    title: "Visão de estoque",
    type: "Visão computacional",
    source: "Varejo",
    stack: "YOLOv8 / OpenCV / Python",
    text: "Treinei um YOLOv8n para localizar espaços vazios em gôndolas de supermercado. O modelo usa um conjunto público de imagens e marca as detecções com caixas delimitadoras. Depois de 10 épocas, a validação chegou a 62% de precisão e mAP@0.5 de 49%. O recall ficou em 42%, o que indica espaço para mais treinamento e ajuste fino.",
  },
  {
    title: "Libras em tempo real",
    type: "Visão computacional",
    source: "2024",
    stack: "OpenCV / MediaPipe / Deep Learning",
    text: "Criei um conjunto próprio de dados e desenvolvi um sistema que identifica sinais de Libras em vídeo e os converte em texto. O modelo alcançou 88% de acurácia nos testes do projeto.",
  },
  {
    title: "Voz em português",
    type: "Reconhecimento de fala",
    source: "2024",
    stack: "Áudio / Transcrição / PT-BR",
    text: "Integrei um modelo de reconhecimento de voz personalizado para português brasileiro a um gerador de legendas. O sistema transcreve a fala em tempo real.",
  },
];

function Mark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className="mark">
      {Array.from({ length: 6 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${30 * i} 20 20)`}
          stroke="currentColor"
          strokeWidth="4.5"
          d="M20 0v40"
        />
      ))}
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="frame">
        <a className="brand" href="#inicio" aria-label="James William">
          <Mark />
          JW
        </a>
        <nav aria-label="Principal">
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#experiencia">Experiência</a>
          <a href="#contato">Contato</a>
        </nav>
        <a className="pill" href="/CV_James_William_IA.pdf" download>
          Baixar CV <Download />
        </a>
      </header>
      <main id="inicio">
        <section className="hero frame">
          <div className="copy">
            <div className="eyebrow">
              <span /> Analista de sistemas e dados
            </div>
            <h1>
              James
              <br />
              William<span>.</span>
            </h1>
            <p>
              Desenvolvo produtos com inteligência artificial, da pesquisa em
              dados ao software em produção.
            </p>
            <div className="links">
              <a className="pill solid" href="#projetos">
                Ver projetos <ArrowDown />
              </a>
              <a className="textLink" href="#contato">
                Falar comigo <ArrowUpRight />
              </a>
            </div>
          </div>
          <Sculpture />
        </section>
        <div className="strip" aria-hidden="true">
          {[0, 1].map((i) => (
            <div key={i}>
              {[
                "Inteligência artificial",
                "Machine learning",
                "Engenharia de dados",
                "Visão computacional",
                "Software",
              ].map((item) => (
                <span key={item}>
                  <Mark />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
        <section className="frame chapter" id="projetos">
          <div className="eyebrow">01 / Portfólio</div>
          <h2>
            Projetos selecionados<span>.</span>
          </h2>
          {work.map((item, i) => (
            <details key={item.title} name="projeto">
              <summary>
                <small>{String(i + 1).padStart(2, "0")}</small>
                <h3>{item.title}</h3>
                <span>{item.type}</span>
                <Plus />
              </summary>
              <div className="case">
                <b>{item.source}</b>
                <p>{item.text}</p>
                <small>{item.stack}</small>
              </div>
            </details>
          ))}
        </section>
        <section className="bio" id="sobre">
          <div className="frame chapter split">
            <div>
              <div className="eyebrow">02 / Sobre</div>
              <h2>
                De Recife, PE<span>.</span>
              </h2>
              <Mark />
            </div>
            <div>
              <p>
                Sou James William. Atualmente atuo como analista de sistemas
                em um órgão de ciência e tecnologia do estado de Pernambuco,
                onde desenvolvo assistentes de IA e trabalho com dados para
                apoiar decisões no setor público. Antes disso, cofundei uma
                startup de tecnologia, onde levei uma ideia de aplicativo até as
                lojas e os primeiros usuários.
              </p>
              <h3>Formação</h3>
              <p>
                Pós-graduação em Data Science
                <br />
                Descomplica · 2024–2025
              </p>
              <p>
                Análise e Desenvolvimento de Sistemas
                <br />
                Estácio de Sá · 2021–2023
              </p>
              <h3>Ferramentas</h3>
              <p>
                Python, SQL Server, Pandas, TensorFlow, Scikit-learn, YOLOv8,
                OpenCV, LangGraph, FastAPI, React e TypeScript.
              </p>
            </div>
          </div>
        </section>
        <section className="frame chapter" id="experiencia">
          <div className="eyebrow">03 / Carreira</div>
          <h2>
            Experiência<span>.</span>
          </h2>
          <article className="split">
            <small>2026 — Atual</small>
            <div>
              <h3>
                FACEPE — Fundação de Amparo à Ciência e Tecnologia do Estado de
                Pernambuco
              </h3>
              <b>Analista de Sistemas e Dados</b>
              <p>
                Desenvolvimento de assistente com RAG, consultas SQL e
                indicadores para apoio à decisão. Mapeamento de processos e
                análise de diretrizes de governança de IA.
              </p>
            </div>
          </article>
          <article className="split">
            <small>2024 — Atual</small>
            <div>
              <h3>Tecnologia</h3>
              <b>Cofundador e líder técnico de IA e Produto</b>
              <p>
                Liderança técnica do Tarefas Perto, feito em React Native,
                Firebase e Machine Learning. O projeto foi um dos 80
                selecionados no Startup NE 2025. A startup também foi incubada e
                contemplada por edital de fomento.
              </p>
            </div>
          </article>
        </section>
      </main>
      <footer id="contato">
        <div className="frame chapter">
          <div className="eyebrow">04 / Contato</div>
          <h2>Vamos conversar?</h2>
          <a className="email" href="mailto:james.william.code@gmail.com">
            james.william.code@gmail.com <ArrowUpRight />
          </a>
          <div className="links">
            <a href="https://github.com/Jwilliam92">
              GitHub <ArrowUpRight />
            </a>
            <a href="https://www.linkedin.com/in/jwilliam-s/">
              LinkedIn <ArrowUpRight />
            </a>
            <a href="#inicio">
              Topo <ArrowUp />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
