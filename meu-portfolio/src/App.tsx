import { useState } from 'react';
import foto from './imagens/avatar.webp';
import pampatec from './imagens/pampatec.webp';
import autotriage from './imagens/autotriage.webp';
import { BugHunt } from './BugHunt';
import churn from './imagens/churn.webp';
import pet from './imagens/pet_saude.jpg';
import care from './imagens/Care.png';
import seac from './imagens/seac.png';
import dnc from './imagens/dnc.png';
import ai from './imagens/AI-Product-Owner.png';

const GH = 'https://github.com/Marcus-luz';
const IN = 'https://www.linkedin.com/in/marcuslara%C3%BAjo/';
const MAIL = 'marcusvyni3@gmail.com';

const projects = [
  { id: 'pet', title: 'Dashboard de Saúde Pública (PET Saúde)', img: pet, wip: true,
    desc: 'Plataforma modular para dar transparência aos indicadores de saúde locais, em parceria com a UNIPAMPA e as Secretarias de Saúde de Alegrete e Bagé.',
    note: 'Repositório privado para resguardar a governança e a segurança de dados de saúde integrados à RNDS.',
    techs: ['Python', 'Flask', 'Arquitetura Hexagonal', 'Medallion', 'RBAC', 'OAuth'] },
  { id: 'pep', title: 'Portal de Editais PampaTec (PEP)', img: pampatec,
    desc: 'Digitaliza a seleção dos editais de incubação e associação do PampaTec, com perfis de Empreendedor, Gestor e Avaliador. Projeto em grupo, no qual atuei no desenvolvimento full stack e na gestão.',
    techs: ['React', 'NestJS', 'PostgreSQL', 'Docker', 'AWS EC2'], repo: `${GH}/Portal-de-Editais-PampaTec-PEP-` },
  { id: 'autotriage', title: 'AutoTriage & Repro Factory', img: autotriage,
    desc: 'Plataforma multiagente que tria relatos de bugs, barra duplicatas e gera testes E2E reproduzíveis em sandbox com Playwright. Um juiz de QA independente audita evidências reais sob travas anti-alucinação.',
    techs: ['Python', 'FastAPI', 'LangGraph', 'FastMCP', 'Playwright', 'React', 'Docker'],
    repo: `${GH}/autotriage-repro-factory` },
  { id: 'churn', title: 'Churn Radar', img: churn,
    desc: 'Copiloto de retenção para equipes comerciais. Um score determinístico (0 a 100) prioriza os produtores em risco antes que saiam, e a IA explica o resultado. Protótipo com dados simulados.',
    techs: ['Python', 'Servidor MCP', 'Groq', 'JavaScript', 'Pytest', 'Vercel'],
    repo: `${GH}/churn-radar-mcp`, live: 'https://churn-radar-igoi5ypmo-marcus-luzs-projects.vercel.app/' },
  { id: 'ai', title: 'AI Product Backlog Generator', img: ai,
    desc: 'Usa LLMs para gerar backlogs de produto: épicos, requisitos e histórias de usuário.',
    techs: ['Python', 'Flask', 'LLMs', 'SQLAlchemy', 'JavaScript'],
    repo: `${GH}/ai-product-backlog-generator`, live: 'https://agile-artifacts-assistant.onrender.com' },
  { id: 'care', title: 'Plataforma de Dados Intuitive Care', img: care,
    desc: 'Web crawler, pipeline ETL para sanitizar dados da ANS e dashboard de análise financeira.',
    techs: ['Python', 'FastAPI', 'Vue.js', 'Pandas', 'MySQL'], repo: `${GH}/intuitive-care-Test` },
  { id: 'seac', title: 'Dashboard Financeiro SEAC (BRISA)', img: seac,
    desc: 'Fluxo de caixa agrícola com foco em confiabilidade dos dados e componentes reutilizáveis via APIs REST.',
    techs: ['React', 'TypeScript', 'Supabase', 'Pytest'], repo: `${GH}/Cash_flow` },
  { id: 'dnc', title: 'Landing Page Tech (Escola DNC)', img: dnc,
    desc: 'Interface mobile-first com captura de leads e validação de dados no navegador.',
    techs: ['HTML', 'CSS', 'JavaScript'], repo: `${GH}/projeto-Landing-Page`,
    live: 'https://marcus-luz.github.io/projeto-Landing-Page/' },
];

const skills = [
  ['Qualidade e testes', 'Pytest, Unittest, Selenium, Cypress, BDD (Cucumber), Locust, Postman'],
  ['Back-end', 'Flask, FastAPI, APIs REST, RBAC, OAuth'],
  ['Front-end', 'React, Vue.js, HTML, CSS, Tailwind CSS'],
  ['Linguagens', 'Python, JavaScript, TypeScript, SQL, Java'],
  ['Dados', 'MySQL, PostgreSQL (Supabase), Pandas (ETL)'],
  ['Ferramentas e gestão', 'Git (GitHub e GitLab), Scrum, Kanban'],
];

const services = ['Desenvolvimento web full stack', 'Qualidade e testes de software', 'Dados e pipelines ETL'];
const strip = ['Python', 'Java', 'TypeScript', 'React', 'Vue.js', 'Flask', 'FastAPI', 'Git'];
const stats = [[String(projects.length), 'projetos no portfólio'], ['7', 'ferramentas de teste'], ['5', 'linguagens']];

const falas = ['Oi! Clique em mim.', 'Já rodou os testes hoje?', 'Na minha máquina funciona.', 'Tem bug solto lá embaixo!'];
const filtros = ['Todos', 'Python', 'React', 'JavaScript'];

const experiences = [
  { role: 'Desenvolvedor Full Stack Python e Analista de Testes', org: 'Secretaria Municipal de Saúde e UNIPAMPA', when: 'ago/2025 até o momento',
    items: ['Arquitetei o RegulaAE, sistema web de regulação médica do SUS, com Arquitetura Hexagonal e máquina de estados.',
      'Criei 83 testes automatizados, com 100% de cobertura nas 25 rotas privadas.',
      'Construí o motor de regras que classifica o risco clínico em 4 níveis de prioridade.'],
    techs: 'Python, Flask, Pytest, Docker' },
  { role: 'Analista de Dados e Automação (OlharSUS Pampa)', org: 'Secretaria Municipal de Saúde e UNIPAMPA', when: 'ago/2025 até o momento',
    items: ['Estruturei pipelines ETL em arquitetura Medallion sobre 864.546 registros do CNES e do Mais Médicos.',
      'Criei indicadores, dashboards e mapas interativos para 9 municípios da microrregião do Pampa.'],
    techs: 'Python, Pandas, DuckDB, Plotly' },
  { role: 'Analista de Qualidade de Software (voluntário)', org: 'Codefólio, UNIPAMPA', when: 'ago/2025 a dez/2025',
    items: ['Automatizei testes de ponta a ponta em 6 módulos, com mais de 20 requisitos e casos de teste.',
      'Identifiquei requisitos não implementados e desvios de regras de negócio antes da produção.'],
    techs: 'Java, Selenium, JUnit 5' },
  { role: 'Residente em TIC, Desenvolvedor de Software Trainee', org: 'BRISA', when: 'mar/2025 a set/2025',
    items: ['Desenvolvi 10 páginas do SEAC Gestão, plataforma de gestão financeira agrícola.',
      'Protegi as 6 tabelas do banco com Row Level Security.',
      'Automatizei testes de ponta a ponta de 6 módulos com Page Object Model.'],
    techs: 'React, TypeScript, Supabase, Selenium' },
];

const Ext = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) =>
  <a href={href} className={className} target="_blank" rel="noreferrer">{children}</a>;

export default function App() {
  const [open, setOpen] = useState(false);
  const [fala, setFala] = useState(0);
  const [filtro, setFiltro] = useState('Todos');
  const visiveis = projects.filter(p => filtro === 'Todos' || p.techs.includes(filtro));
  return (
    <>
      <header className="nav wrap">
        <a href="#home" className="brand">Marcus Araújo</a>
        <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          <a href="#home">Início</a><a href="#sobre">Sobre</a><a href="#experiencia">Experiência</a><a href="#projetos">Projetos</a><a href="#jogo">Jogo</a><a href="#contato">Contato</a>
        </nav>
      </header>
      <main>
        <section id="home" className="hero wrap">
          <div className="intro">
            <h1><span className="hello">Olá<i>.</i></span><span className="me">Eu sou Marcus</span>Desenvolvedor Full Stack e QA</h1>
            <div className="actions">
              <a className="btn" href="#contato">Tem um projeto?</a>
              <Ext className="btn ghost" href={GH}>Meu GitHub</Ext>
            </div>
          </div>
          <button type="button" className="portrait" onClick={() => setFala((fala + 1) % falas.length)}>
            <span className="bubble" aria-live="polite">{falas[fala]}</span>
            <img src={foto} alt="Avatar em pixel art de Marcus" />
          </button>
        </section>

        <div className="strip"><ul className="wrap">{strip.map(t => <li key={t}>{t}</li>)}</ul></div>

        <section id="sobre" className="about wrap">
          <ul className="services">{services.map(x => <li key={x}>{x}</li>)}</ul>
          <div>
            <h2>Sobre mim</h2>
            <p>Sou graduando em Engenharia de Software na UNIPAMPA e bolsista de Iniciação Científica (CNPq) em Inteligência Artificial aplicada a roteamento de redes, em parceria com a UFRGS. Construo aplicações web com testes automatizados.</p>
            <div className="stats">{stats.map(([n, l]) => <div key={l}><strong>{n}</strong><span>{l}</span></div>)}</div>
          </div>
        </section>

        <section id="experiencia" className="wrap">
          <h2 className="center">Experiência</h2>
          <div className="exp">
            {experiences.map((x, i) => (
              <details key={x.role} open={i === 0}>
                <summary>{x.role}<span>{x.org}{x.when && `, ${x.when}`}</span></summary>
                <ul>{x.items.map(t => <li key={t}>{t}</li>)}</ul>
                <small>{x.techs}</small>
              </details>
            ))}
          </div>
        </section>

        <section id="projetos" className="wrap">
          <h2 className="center">Projetos</h2>
          <div className="filters">
            {filtros.map(f => <button key={f} aria-pressed={f === filtro} onClick={() => setFiltro(f)}>{f}</button>)}
          </div>
          <div className="grid">
            {visiveis.map(p => (
              <article key={p.id} className="card">
                {p.img ? <img src={p.img} alt="" loading="lazy" /> : <div className="cover">{p.title}</div>}
                <div>
                  <h3>{p.title}</h3>
                  {p.wip && <span className="status">Em desenvolvimento</span>}
                  <p>{p.desc}</p>
                  {p.note && <p>{p.note}</p>}
                  <small>{p.techs.join(', ')}</small>
                  <div className="links">
                    {p.repo && <Ext href={p.repo}>Ver código</Ext>}
                    {p.live && <Ext href={p.live}>Abrir aplicação</Ext>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="habilidades" className="wrap">
          <h2>Habilidades</h2>
          <dl>{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </section>

        <section id="jogo" className="wrap center">
          <h2>Caça aos bugs</h2>
          <p>Teste seu olho de QA: clique nos bugs antes que o tempo acabe.</p>
          <BugHunt />
        </section>

        <section id="contato" className="wrap center">
          <h2>Vamos conversar?</h2>
          <a className="btn" href={`mailto:${MAIL}`}>{MAIL}</a>
          <div className="links"><Ext href={IN}>LinkedIn</Ext><Ext href={GH}>GitHub</Ext></div>
        </section>
      </main>
      <footer className="wrap center">© {new Date().getFullYear()} Marcus Vinicius da Luz Araújo</footer>
    </>
  );
}
