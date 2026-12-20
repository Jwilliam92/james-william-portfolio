"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, ArrowUp, Download, Plus } from "lucide-react";
import Sculpture from "./sculpture";
import { copy, projects, skills, type Lang } from "./content";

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
  const [lang, setLang] = useState<Lang>("pt");
  const t = copy[lang];
  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  return (
    <>
      <header className="frame">
        <a className="brand" href="#inicio" aria-label="James William">
          <Mark />
          JW
        </a>
        <nav aria-label="Principal">
          <a href="#projetos">{t.nav.projects}</a>
          <a href="#competencias">{t.nav.skills}</a>
          <a href="#sobre">{t.nav.about}</a>
          <a href="#experiencia">{t.nav.experience}</a>
          <a href="#contato">{t.nav.contact}</a>
        </nav>
        <div className="tools">
          <button
            className="lang"
            onClick={() => setLang(lang === "pt" ? "en" : "pt")}
          >
            {t.lang}
          </button>
          <a className="pill" href="/CV_James_William_IA.pdf" download>
            {t.download} <Download />
          </a>
        </div>
      </header>
      <main id="inicio">
        <section className="hero frame">
          <div className="copy">
            <div className="eyebrow">
              <span /> {t.role}
            </div>
            <h1>
              James
              <br />
              William<span>.</span>
            </h1>
            <p>{t.intro}</p>
            <div className="tags">
              {t.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="links">
              <a className="pill solid" href="#projetos">
                {t.seeProjects} <ArrowDown />
              </a>
              <a className="textLink" href="#contato">
                {t.talk} <ArrowUpRight />
              </a>
            </div>
          </div>
          <Sculpture lang={lang} />
        </section>
        <div className="strip" aria-hidden="true">
          {[0, 1].map((i) => (
            <div key={i}>
              {[
                ...t.tags,
                lang === "pt" ? "Visão computacional" : "Computer vision",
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
          <div className="eyebrow">{t.projectsEyebrow}</div>
          <h2>
            {t.projectsTitle}
            <span>.</span>
          </h2>
          {projects[lang].map((item, i) => (
            <details key={item.title} name="projeto">
              <summary>
                <small>{String(i + 1).padStart(2, "0")}</small>
                <h3>{item.title}</h3>
                <span>{item.type}</span>
                <Plus />
              </summary>
              <div className="case">
                <dl>
                  <div>
                    <dt>{t.labels.problem}</dt>
                    <dd>{item.problem}</dd>
                  </div>
                  <div>
                    <dt>{t.labels.architecture}</dt>
                    <dd>
                      <ol className="flow">
                        {item.architecture.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </dd>
                  </div>
                  <div>
                    <dt>{t.labels.stack}</dt>
                    <dd>{item.tech}</dd>
                  </div>
                  <div>
                    <dt>{t.labels.role}</dt>
                    <dd>{item.role}</dd>
                  </div>
                  <div>
                    <dt>{t.labels.results}</dt>
                    <dd>{item.results}</dd>
                  </div>
                  {item.href ? (
                    <div>
                      <dt>{t.labels.link}</dt>
                      <dd>
                        <a href={item.href}>
                          {item.link} <ArrowUpRight />
                        </a>
                      </dd>
                    </div>
                  ) : null}
                </dl>
                <small>{item.stack}</small>
              </div>
            </details>
          ))}
        </section>
        <section className="frame chapter" id="competencias">
          <div className="eyebrow">{t.skillsEyebrow}</div>
          <h2>
            {t.skillsTitle}
            <span>.</span>
          </h2>
          <div className="skills">
            {skills[lang].map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="bio" id="sobre">
          <div className="frame chapter split">
            <div>
              <div className="eyebrow">{t.aboutEyebrow}</div>
              <h2>
                {t.aboutTitle}
                <span>.</span>
              </h2>
              <Mark />
            </div>
            <div>
              <p>{t.about}</p>
              <h3>{t.education}</h3>
              {t.degrees.map((degree) => (
                <p key={degree}>{degree}</p>
              ))}
            </div>
          </div>
        </section>
        <section className="frame chapter" id="experiencia">
          <div className="eyebrow">{t.careerEyebrow}</div>
          <h2>
            {t.careerTitle}
            <span>.</span>
          </h2>
          {t.jobs.map((job) => (
            <article className="split" key={job.org}>
              <small>{job.period}</small>
              <div>
                <h3>{job.org}</h3>
                <b>{job.role}</b>
                <p>{job.text}</p>
              </div>
            </article>
          ))}
        </section>
      </main>
      <footer id="contato">
        <div className="frame chapter">
          <div className="eyebrow">{t.contactEyebrow}</div>
          <h2>{t.contactTitle}</h2>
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
              {t.top} <ArrowUp />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
