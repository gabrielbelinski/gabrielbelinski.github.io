import { t as e } from "./index-yOiJ7BUk.js";
var t = e(),
  n = [
    {
      group: `Engenharia de Dados`,
      items: [
        `SQL avançado`,
        `Python`,
        `Apache Airflow`,
        `dbt`,
        `Embulk`,
        `Dremio`,
        `Data Lake`,
      ],
    },
    {
      group: `BI & Análise`,
      items: [
        `Metabase`,
        `Dashboards`,
        `KPIs`,
        `Data Storytelling`,
        `Análise de Dados`,
      ],
    },
    {
      group: `SQL na prática`,
      items: [`CTEs`, `Window Functions`, `Subqueries`, `Joins`, `Agregações`],
    },
  ],
  r = [
    {
      role: `Bolsista — Profissional Graduado em TI`,
      org: `Universidade Estadual do Centro-Oeste (UNICENTRO)`,
      period: `mar. 2026 — atual`,
      place: `Guarapuava, PR · Presencial`,
      summary: `Projeto de extensão UNIDATA, vinculado à SETI/PR, focado na implantação de um Data Lake institucional e em soluções de BI.`,
      bullets: [
        `Mapeamento da localização dos dados nos bancos da universidade, base de conhecimento para cerca de 30 indicadores (KPIs).`,
        `Consultas SQL avançadas em bancos transacionais (CTEs, Window Functions, Subqueries, Joins e agregações) para ingestão no Data Lake.`,
        `Pipelines de ETL a partir de diversas fontes com Apache Airflow, dbt, Embulk e Dremio.`,
        `Dashboards no Metabase aplicando Data Storytelling para comunicar KPIs aos setores da instituição.`,
      ],
    },
    {
      role: `Estagiário`,
      org: `Santa Maria`,
      period: `set. 2025 — dez. 2025`,
      place: `Guarapuava, PR · Presencial`,
      summary: `Estágio curricular obrigatório (272 horas) em Inteligência de Negócios/BI, Análise de Dados e Data Storytelling.`,
      bullets: [
        `Desenvolvimento de dashboards para monitoramento de KPIs e pontos de melhoria nos setores de Engenharia de Processos e PCP.`,
      ],
    },
  ],
  i = [
    {
      course: `MBA em Governança Corporativa, Digital e de Dados`,
      type: `Pós-graduação Lato Sensu`,
      org: `GRAN`,
      period: `ago. 2026 — atual`,
      skills: [`Governança corporativa`, `Gestão de projetos de software`],
    },
    {
      course: `Inteligência Artificial`,
      type: `Pós-graduação Lato Sensu`,
      org: `GRAN`,
      period: `ago. 2026 — atual`,
      skills: [`Inteligência artificial`, `Agentes de IA`],
    },
    {
      course: `Business Intelligence, Big Data e Analytics — Ciência de Dados`,
      type: `Pós-graduação Lato Sensu`,
      org: `Universidade de Passo Fundo`,
      period: `mar. 2026 — jul. 2026`,
      skills: [`ETL`, `Inteligência de negócios (BI)`],
    },
    {
      course: `Ciência da Computação`,
      type: `Bacharelado`,
      org: `Universidade Estadual do Centro-Oeste (UNICENTRO)`,
      period: `2023 — dez. 2025`,
      skills: [`Gestão de projetos`, `Linux`],
    },
  ],
  a = [
    { value: `~30`, label: `KPIs mapeados` },
    { value: `2`, label: `experiências em dados` },
    { value: `272h`, label: `de estágio em BI` },
  ];
function o() {
  return (0, t.jsxs)(`div`, {
    className: `relative min-h-screen overflow-hidden bg-background font-sans text-foreground`,
    children: [
      (0, t.jsxs)(`div`, {
        "aria-hidden": !0,
        className: `pointer-events-none fixed inset-0`,
        children: [
          (0, t.jsx)(`div`, {
            className: `animate-drift absolute -left-32 -top-32 size-[38rem] rounded-full bg-(--blob-1) opacity-50 blur-3xl`,
          }),
          (0, t.jsx)(`div`, {
            className: `animate-drift absolute -right-40 top-1/3 size-[34rem] rounded-full bg-(--blob-2) opacity-40 blur-3xl [animation-delay:-6s]`,
          }),
          (0, t.jsx)(`div`, {
            className: `animate-drift absolute -bottom-40 left-1/4 size-[30rem] rounded-full bg-(--blob-3) opacity-35 blur-3xl [animation-delay:-12s]`,
          }),
        ],
      }),
      (0, t.jsx)(`header`, {
        className: `sticky top-4 z-20 mx-auto mt-4 w-[min(92%,56rem)]`,
        children: (0, t.jsxs)(`nav`, {
          className: `glass flex items-center justify-between rounded-full px-5 py-3`,
          children: [
            (0, t.jsxs)(`a`, {
              href: `#inicio`,
              className: `font-display font-semibold`,
              children: [
                `Gabriel`,
                (0, t.jsx)(`span`, {
                  className: `text-primary`,
                  children: `.`,
                }),
              ],
            }),
            (0, t.jsxs)(`div`, {
              className: `hidden gap-6 text-sm text-muted-foreground sm:flex`,
              children: [
                (0, t.jsx)(`a`, {
                  href: `#sobre`,
                  className: `hover:text-foreground`,
                  children: `Sobre`,
                }),
                (0, t.jsx)(`a`, {
                  href: `#habilidades`,
                  className: `hover:text-foreground`,
                  children: `Habilidades`,
                }),
                (0, t.jsx)(`a`, {
                  href: `#experiencia`,
                  className: `hover:text-foreground`,
                  children: `Experiência`,
                }),
                (0, t.jsx)(`a`, {
                  href: `#formacao`,
                  className: `hover:text-foreground`,
                  children: `Formação`,
                }),
                (0, t.jsx)(`a`, {
                  href: `#projetos`,
                  className: `hover:text-foreground`,
                  children: `Projetos`,
                }),
              ],
            }),
            (0, t.jsx)(`a`, {
              href: `#contato`,
              className: `rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground`,
              children: `Contato`,
            }),
          ],
        }),
      }),
      (0, t.jsxs)(`main`, {
        className: `relative z-10 mx-auto w-[min(92%,72rem)]`,
        children: [
          (0, t.jsx)(`section`, {
            id: `inicio`,
            className: `grid min-h-[80vh] place-items-center py-20 text-center`,
            children: (0, t.jsxs)(`div`, {
              children: [
                (0, t.jsx)(`span`, {
                  className: `glass inline-block rounded-full px-4 py-1.5 text-xs text-muted-foreground`,
                  children: `Engenharia & Análise de Dados`,
                }),
                (0, t.jsxs)(`h1`, {
                  className: `mt-6 font-display text-5xl font-bold leading-tight tracking-tight sm:text-7xl`,
                  children: [
                    `Transformo dados em `,
                    (0, t.jsx)(`span`, {
                      className: `text-gradient`,
                      children: `decisões`,
                    }),
                    `.`,
                  ],
                }),
                (0, t.jsx)(`p`, {
                  className: `mx-auto mt-6 max-w-2xl text-lg text-muted-foreground`,
                  children: `Sou Gabriel Belinski Salomão, profissional de dados. Construo pipelines de ETL, Data Lakes e dashboards que ajudam pessoas a decidir melhor.`,
                }),
                (0, t.jsxs)(`div`, {
                  className: `mt-8 flex flex-wrap justify-center gap-3`,
                  children: [
                    (0, t.jsx)(`a`, {
                      href: `#projetos`,
                      className: `rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground`,
                      children: `Ver projetos`,
                    }),
                    (0, t.jsx)(`a`, {
                      href: `#contato`,
                      className: `glass rounded-full px-6 py-3 font-medium`,
                      children: `Fale comigo`,
                    }),
                  ],
                }),
              ],
            }),
          }),
          (0, t.jsxs)(`section`, {
            id: `sobre`,
            className: `grid gap-6 py-16 md:grid-cols-[3fr_2fr]`,
            children: [
              (0, t.jsxs)(`div`, {
                className: `glass rounded-3xl p-8`,
                children: [
                  (0, t.jsx)(`h2`, {
                    className: `font-display text-3xl font-semibold`,
                    children: `Sobre mim`,
                  }),
                  (0, t.jsx)(`p`, {
                    className: `mt-4 leading-relaxed text-muted-foreground`,
                    children: `Trabalho na ponte entre engenharia e negócio: da extração de dados em bancos transacionais até o indicador na tela de quem decide.`,
                  }),
                  (0, t.jsx)(`p`, {
                    className: `mt-4 leading-relaxed text-muted-foreground`,
                    children: `Hoje atuo no projeto UNIDATA da UNICENTRO, ajudando a implantar o Data Lake institucional e as soluções de BI da universidade.`,
                  }),
                ],
              }),
              (0, t.jsx)(`div`, {
                className: `grid gap-4`,
                children: a.map((e) =>
                  (0, t.jsxs)(
                    `div`,
                    {
                      className: `glass flex items-baseline gap-3 rounded-3xl p-6`,
                      children: [
                        (0, t.jsx)(`span`, {
                          className: `font-display text-4xl font-bold text-gradient`,
                          children: e.value,
                        }),
                        (0, t.jsx)(`span`, {
                          className: `text-muted-foreground`,
                          children: e.label,
                        }),
                      ],
                    },
                    e.label,
                  ),
                ),
              }),
            ],
          }),
          (0, t.jsxs)(`section`, {
            id: `habilidades`,
            className: `py-16`,
            children: [
              (0, t.jsx)(`h2`, {
                className: `font-display text-3xl font-semibold`,
                children: `Habilidades`,
              }),
              (0, t.jsx)(`div`, {
                className: `mt-8 grid gap-6 md:grid-cols-3`,
                children: n.map((e) =>
                  (0, t.jsxs)(
                    `div`,
                    {
                      className: `glass rounded-3xl p-6`,
                      children: [
                        (0, t.jsx)(`h3`, {
                          className: `font-display font-semibold text-primary`,
                          children: e.group,
                        }),
                        (0, t.jsx)(`div`, {
                          className: `mt-4 flex flex-wrap gap-2`,
                          children: e.items.map((e) =>
                            (0, t.jsx)(
                              `span`,
                              {
                                className: `rounded-full border border-border bg-glass px-3 py-1 text-sm`,
                                children: e,
                              },
                              e,
                            ),
                          ),
                        }),
                      ],
                    },
                    e.group,
                  ),
                ),
              }),
            ],
          }),
          (0, t.jsxs)(`section`, {
            id: `experiencia`,
            className: `py-16`,
            children: [
              (0, t.jsx)(`h2`, {
                className: `font-display text-3xl font-semibold`,
                children: `Experiência`,
              }),
              (0, t.jsx)(`div`, {
                className: `mt-8 grid gap-6`,
                children: r.map((e) =>
                  (0, t.jsxs)(
                    `article`,
                    {
                      className: `glass rounded-3xl p-7`,
                      children: [
                        (0, t.jsxs)(`div`, {
                          className: `flex flex-wrap items-start justify-between gap-3`,
                          children: [
                            (0, t.jsxs)(`div`, {
                              className: `min-w-0`,
                              children: [
                                (0, t.jsx)(`h3`, {
                                  className: `font-display text-xl font-semibold`,
                                  children: e.role,
                                }),
                                (0, t.jsx)(`p`, {
                                  className: `text-primary`,
                                  children: e.org,
                                }),
                              ],
                            }),
                            (0, t.jsxs)(`div`, {
                              className: `text-sm text-muted-foreground sm:text-right`,
                              children: [
                                (0, t.jsx)(`p`, {
                                  className: `font-medium text-foreground`,
                                  children: e.period,
                                }),
                                (0, t.jsx)(`p`, { children: e.place }),
                              ],
                            }),
                          ],
                        }),
                        (0, t.jsx)(`p`, {
                          className: `mt-4 text-muted-foreground`,
                          children: e.summary,
                        }),
                        (0, t.jsx)(`ul`, {
                          className: `mt-4 grid gap-2`,
                          children: e.bullets.map((e) =>
                            (0, t.jsxs)(
                              `li`,
                              {
                                className: `flex gap-3 text-muted-foreground`,
                                children: [
                                  (0, t.jsx)(`span`, {
                                    className: `mt-2 size-1.5 shrink-0 rounded-full bg-primary`,
                                  }),
                                  (0, t.jsx)(`span`, { children: e }),
                                ],
                              },
                              e,
                            ),
                          ),
                        }),
                      ],
                    },
                    e.role,
                  ),
                ),
              }),
            ],
          }),
          (0, t.jsxs)(`section`, {
            id: `formacao`,
            className: `py-16`,
            children: [
              (0, t.jsx)(`h2`, {
                className: `font-display text-3xl font-semibold`,
                children: `Formação acadêmica`,
              }),
              (0, t.jsx)(`div`, {
                className: `mt-8 grid gap-6 md:grid-cols-2`,
                children: i.map((e) =>
                  (0, t.jsxs)(
                    `article`,
                    {
                      className: `glass flex flex-col rounded-3xl p-7`,
                      children: [
                        (0, t.jsxs)(`div`, {
                          className: `flex flex-wrap items-center justify-between gap-2`,
                          children: [
                            (0, t.jsx)(`span`, {
                              className: `text-xs font-medium uppercase tracking-wider text-primary`,
                              children: e.type,
                            }),
                            (0, t.jsx)(`span`, {
                              className: `text-sm text-muted-foreground`,
                              children: e.period,
                            }),
                          ],
                        }),
                        (0, t.jsx)(`h3`, {
                          className: `mt-3 font-display text-xl font-semibold`,
                          children: e.course,
                        }),
                        (0, t.jsx)(`p`, {
                          className: `mt-1 text-muted-foreground`,
                          children: e.org,
                        }),
                        (0, t.jsx)(`div`, {
                          className: `mt-5 flex flex-wrap gap-2`,
                          children: e.skills.map((e) =>
                            (0, t.jsx)(
                              `span`,
                              {
                                className: `rounded-full border border-border px-3 py-1 text-xs text-muted-foreground`,
                                children: e,
                              },
                              e,
                            ),
                          ),
                        }),
                      ],
                    },
                    e.course,
                  ),
                ),
              }),
            ],
          }),
          (0, t.jsxs)(`section`, {
            id: `projetos`,
            className: `py-16`,
            children: [
              (0, t.jsx)(`h2`, {
                className: `font-display text-3xl font-semibold`,
                children: `Projetos`,
              }),
              (0, t.jsxs)(`div`, {
                className: `glass mt-8 rounded-3xl p-10 text-center`,
                children: [
                  (0, t.jsx)(`p`, {
                    className: `font-display text-xl font-semibold`,
                    children: `Em breve`,
                  }),
                  (0, t.jsx)(`p`, {
                    className: `mx-auto mt-2 max-w-md text-muted-foreground`,
                    children: `Novos projetos de dados serão publicados aqui. Enquanto isso, acompanhe meu GitHub.`,
                  }),
                  (0, t.jsx)(`a`, {
                    href: `https://github.com/gabrielbelinski`,
                    target: `_blank`,
                    rel: `noreferrer`,
                    className: `mt-6 inline-block rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground`,
                    children: `Ver GitHub`,
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsx)(`section`, {
            id: `contato`,
            className: `py-20`,
            children: (0, t.jsxs)(`div`, {
              className: `glass rounded-[2.5rem] p-10 text-center sm:p-16`,
              children: [
                (0, t.jsx)(`h2`, {
                  className: `font-display text-4xl font-bold`,
                  children: `Vamos construir algo com dados?`,
                }),
                (0, t.jsx)(`p`, {
                  className: `mx-auto mt-4 max-w-xl text-muted-foreground`,
                  children: `Aberto a oportunidades e boas conversas sobre dados. Escreva para gabrielbelinski@hotmail.com.`,
                }),
                (0, t.jsxs)(`div`, {
                  className: `mt-8 flex flex-wrap justify-center gap-3`,
                  children: [
                    (0, t.jsx)(`a`, {
                      href: `mailto:gabrielbelinski@hotmail.com`,
                      className: `rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground`,
                      children: `Enviar e-mail`,
                    }),
                    (0, t.jsx)(`a`, {
                      href: `https://www.linkedin.com/in/gabrielbelinski`,
                      target: `_blank`,
                      rel: `noreferrer`,
                      className: `glass rounded-full px-6 py-3 font-medium`,
                      children: `LinkedIn`,
                    }),
                    (0, t.jsx)(`a`, {
                      href: `https://github.com/gabrielbelinski`,
                      target: `_blank`,
                      rel: `noreferrer`,
                      className: `glass rounded-full px-6 py-3 font-medium`,
                      children: `GitHub`,
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
      (0, t.jsx)(`footer`, {
        className: `relative z-10 pb-10 text-center text-sm text-muted-foreground`,
        children: `© 2026 Gabriel Belinski Salomão`,
      }),
    ],
  });
}
export { o as component };
