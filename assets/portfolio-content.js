const dataUrl = new URL("../data/portfolio.json", import.meta.url);

function requiredString(value, field) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new TypeError(`O campo "${field}" deve ser um texto não vazio.`);
  }
  return value;
}

function requiredArray(value, field) {
  if (!Array.isArray(value)) {
    throw new TypeError(`O campo "${field}" deve ser uma lista.`);
  }
  return value;
}

function validateExternalUrl(value, field) {
  const parsedUrl = new URL(requiredString(value, field));
  if (parsedUrl.protocol !== "https:") {
    throw new TypeError(`O link "${field}" deve usar HTTPS.`);
  }
}

function validatePortfolio(portfolio) {
  if (!portfolio || typeof portfolio !== "object" || !portfolio.profile || typeof portfolio.profile !== "object") {
    throw new TypeError('O arquivo deve conter um objeto "profile".');
  }

  const { profile } = portfolio;
  for (const field of [
    "fullName",
    "displayName",
    "role",
    "headline",
    "headlineHighlight",
    "intro",
    "email",
    "contactTitle",
    "contactMessage"
  ]) {
    requiredString(profile[field], `profile.${field}`);
  }
  if (!profile.email.includes("@")) {
    throw new TypeError('O campo "profile.email" deve conter um endereço de e-mail.');
  }
  if (!profile.photo || typeof profile.photo !== "object") {
    throw new TypeError('O campo "profile.photo" deve ser um objeto.');
  }
  requiredString(profile.photo.alt, "profile.photo.alt");
  if (typeof profile.photo.src !== "string") {
    throw new TypeError('O campo "profile.photo.src" deve ser um texto.');
  }
  if (profile.photo.src.trim() !== "") {
    const photoUrl = new URL(profile.photo.src, document.baseURI);
    if (photoUrl.origin !== location.origin && photoUrl.protocol !== "https:") {
      throw new TypeError('O campo "profile.photo.src" deve usar HTTPS ou ser do mesmo site.');
    }
  }
  validateExternalUrl(profile.linkedin, "profile.linkedin");
  validateExternalUrl(profile.github, "profile.github");

  for (const stat of requiredArray(profile.stats, "profile.stats")) {
    requiredString(stat.label, "profile.stats.label");
    if (stat.key !== undefined) {
      requiredString(stat.key, "profile.stats.key");
    }
    if (stat.key !== "experience") {
      requiredString(stat.value, "profile.stats.value");
    }
  }
  for (const paragraph of requiredArray(profile.about, "profile.about")) {
    requiredString(paragraph, "profile.about item");
  }
  for (const { title, items } of requiredArray(portfolio.skills, "skills")) {
    requiredString(title, "skills.title");
    for (const item of requiredArray(items, "skills.items")) {
      requiredString(item, "skills.items item");
    }
  }
  for (const experience of requiredArray(portfolio.experience, "experience")) {
    for (const field of ["role", "organization", "period", "location", "description"]) {
      requiredString(experience[field], `experience.${field}`);
    }
    for (const highlight of requiredArray(experience.highlights, "experience.highlights")) {
      requiredString(highlight, "experience.highlights item");
    }
  }
  for (const entry of requiredArray(portfolio.education, "education")) {
    for (const field of ["level", "period", "title", "institution"]) {
      requiredString(entry[field], `education.${field}`);
    }
    for (const topic of requiredArray(entry.topics, "education.topics")) {
      requiredString(topic, "education.topics item");
    }
  }
  for (const project of requiredArray(portfolio.projects, "projects")) {
    requiredString(project.title, "projects.title");
    requiredString(project.description, "projects.description");
    for (const technology of requiredArray(project.technologies, "projects.technologies")) {
      requiredString(technology, "projects.technologies item");
    }
    if (project.url) validateExternalUrl(project.url, "projects.url");
  }
  requiredString(portfolio.projectsEmptyMessage, "projectsEmptyMessage");
  requiredString(portfolio.projectsEmptyDescription, "projectsEmptyDescription");

  const { ui } = portfolio;
  if (!ui || typeof ui !== "object") {
    throw new TypeError('O arquivo deve conter um objeto "ui".');
  }
  for (const field of [
    "contactButton",
    "heroProjectsButton",
    "heroContactButton",
    "aboutTitle",
    "skillsTitle",
    "experienceTitle",
    "educationTitle",
    "projectsTitle",
    "projectLinkLabel",
    "projectsGithubButton",
    "contactEmailButton",
    "linkedinButton",
    "githubButton"
  ]) {
    requiredString(ui[field], `ui.${field}`);
  }
  for (const item of requiredArray(ui.navigation, "ui.navigation")) {
    requiredString(item.label, "ui.navigation.label");
    const target = requiredString(item.target, "ui.navigation.target");
    if (!/^#[a-z][a-z0-9-]*$/i.test(target) || !document.querySelector(target)) {
      throw new TypeError(`Alvo inválido no campo "ui.navigation.target": ${target}`);
    }
  }
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function setExternalLink(field, url, anchor) {
  validateExternalUrl(url, field);
  anchor.href = new URL(url).href;
}

function renderStats(stats, experiences) {
  const container = document.querySelector("#portfolio-stats");
  const experienceCount = requiredArray(experiences, "experience").length;
  container.replaceChildren(
    ...requiredArray(stats, "profile.stats").map((stat) => {
      const value = stat.key === "experience"
        ? String(experienceCount)
        : requiredString(stat.value, "profile.stats.value");
      const card = element("div", "glass flex items-baseline gap-3 rounded-3xl p-6");
      card.append(
        element("span", "font-display text-4xl font-bold text-gradient", value),
        element("span", "text-muted-foreground", requiredString(stat.label, "profile.stats.label"))
      );
      return card;
    })
  );
}

function renderAbout(paragraphs) {
  const container = document.querySelector("#portfolio-about");
  const heading = container.querySelector("h2");
  container.replaceChildren(heading);
  for (const paragraph of requiredArray(paragraphs, "profile.about")) {
    container.append(element("p", "mt-4 leading-relaxed text-muted-foreground", requiredString(paragraph, "profile.about item")));
  }
}

function renderSkills(groups) {
  const container = document.querySelector("#portfolio-skills");
  container.replaceChildren(
    ...requiredArray(groups, "skills").map(({ title, items }) => {
      const card = element("div", "glass rounded-3xl p-6");
      card.append(element("h3", "font-display font-semibold text-primary", requiredString(title, "skills.title")));
      const itemList = element("div", "mt-4 flex flex-wrap gap-2");
      for (const item of requiredArray(items, "skills.items")) {
        itemList.append(element("span", "rounded-full border border-border bg-glass px-3 py-1 text-sm", requiredString(item, "skills.items item")));
      }
      card.append(itemList);
      return card;
    })
  );
}

function renderExperience(experiences) {
  const container = document.querySelector("#portfolio-experience");
  container.replaceChildren(
    ...requiredArray(experiences, "experience").map((experience) => {
      const card = element("article", "glass rounded-3xl p-7");
      const header = element("div", "flex flex-wrap items-start justify-between gap-3");
      const identity = element("div", "min-w-0");
      identity.append(
        element("h3", "font-display text-xl font-semibold", requiredString(experience.role, "experience.role")),
        element("p", "text-primary", requiredString(experience.organization, "experience.organization"))
      );
      const dates = element("div", "text-sm text-muted-foreground sm:text-right");
      dates.append(
        element("p", "font-medium text-foreground", requiredString(experience.period, "experience.period")),
        element("p", "", requiredString(experience.location, "experience.location"))
      );
      header.append(identity, dates);
      card.append(
        header,
        element("p", "mt-4 text-muted-foreground", requiredString(experience.description, "experience.description"))
      );
      const highlights = element("ul", "mt-4 grid gap-2");
      for (const highlight of requiredArray(experience.highlights, "experience.highlights")) {
        const item = element("li", "flex gap-3 text-muted-foreground");
        item.append(
          element("span", "mt-2 size-1.5 shrink-0 rounded-full bg-primary"),
          element("span", "", requiredString(highlight, "experience.highlights item"))
        );
        highlights.append(item);
      }
      card.append(highlights);
      return card;
    })
  );
}

function renderEducation(education) {
  const container = document.querySelector("#portfolio-education");
  container.replaceChildren(
    ...requiredArray(education, "education").map((entry) => {
      const card = element("article", "glass flex flex-col rounded-3xl p-7");
      const header = element("div", "flex flex-wrap items-center justify-between gap-2");
      header.append(
        element("span", "text-xs font-medium uppercase tracking-wider text-primary", requiredString(entry.level, "education.level")),
        element("span", "text-sm text-muted-foreground", requiredString(entry.period, "education.period")),
        element("span", "text-xs font-medium uppercase tracking-wider text-primary", requiredString(entry.status, "education.status"))
      );
      card.append(
        header,
        element("h3", "mt-3 font-display text-xl font-semibold", requiredString(entry.title, "education.title")),
        element("p", "mt-1 text-muted-foreground", requiredString(entry.institution, "education.institution"))
      );
      const topics = element("div", "mt-5 flex flex-wrap gap-2");
      for (const topic of requiredArray(entry.topics, "education.topics")) {
        topics.append(element("span", "rounded-full border border-border px-3 py-1 text-xs text-muted-foreground", requiredString(topic, "education.topics item")));
      }
      card.append(topics);
      return card;
    })
  );
}

function renderNavigation(navigation) {
  const container = document.querySelector("#portfolio-navigation");
  container.replaceChildren(
    ...requiredArray(navigation, "ui.navigation").map(({ label, target }) => {
      const link = element("a", "hover:text-foreground", requiredString(label, "ui.navigation.label"));
      link.href = requiredString(target, "ui.navigation.target");
      return link;
    })
  );
}

function renderContactLinks(profile, ui) {
  const container = document.querySelector("#portfolio-contact-links");
  const email = element(
    "a",
    "rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground",
    requiredString(ui.contactEmailButton, "ui.contactEmailButton")
  );
  email.href = `mailto:${requiredString(profile.email, "profile.email")}`;

  const linkedin = element(
    "a",
    "glass rounded-full px-6 py-3 font-medium",
    requiredString(ui.linkedinButton, "ui.linkedinButton")
  );
  setExternalLink("profile.linkedin", profile.linkedin, linkedin);
  linkedin.target = "_blank";
  linkedin.rel = "noreferrer";

  const github = element(
    "a",
    "glass rounded-full px-6 py-3 font-medium",
    requiredString(ui.githubButton, "ui.githubButton")
  );
  setExternalLink("profile.github", profile.github, github);
  github.target = "_blank";
  github.rel = "noreferrer";
  container.replaceChildren(email, linkedin, github);
}

function renderProjects(projects, portfolio) {
  const container = document.querySelector("#portfolio-projects");
  const items = requiredArray(projects, "projects");

  if (items.length === 0) {
    const emptyState = element("div", "text-center");
    emptyState.append(
      element("p", "font-display text-xl font-semibold", requiredString(portfolio.projectsEmptyMessage, "projectsEmptyMessage")),
      element("p", "mx-auto mt-2 max-w-md text-muted-foreground", requiredString(portfolio.projectsEmptyDescription, "projectsEmptyDescription"))
    );
    const link = element(
      "a",
      "mt-6 inline-block rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground",
      requiredString(portfolio.ui.projectsGithubButton, "ui.projectsGithubButton")
    );
    setExternalLink("profile.github", portfolio.profile.github, link);
    link.target = "_blank";
    link.rel = "noreferrer";
    emptyState.append(link);
    container.className = "glass mt-8 rounded-3xl p-10 text-center";
    container.replaceChildren(emptyState);
    return;
  }

  container.className = "mt-8 grid gap-6 md:grid-cols-2";
  container.replaceChildren(
    ...items.map((project) => {
      const card = element("article", "glass rounded-3xl p-7");
      card.append(
        element("h3", "font-display text-xl font-semibold", requiredString(project.title, "projects.title")),
        element("p", "mt-3 text-muted-foreground", requiredString(project.description, "projects.description"))
      );
      const tags = element("div", "mt-4 flex flex-wrap gap-2");
      for (const tag of requiredArray(project.technologies, "projects.technologies")) {
        tags.append(element("span", "rounded-full border border-border bg-glass px-3 py-1 text-sm", requiredString(tag, "projects.technologies item")));
      }
      card.append(tags);
      if (project.url) {
        const link = element(
          "a",
          "mt-6 inline-block rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground",
          requiredString(portfolio.ui.projectLinkLabel, "ui.projectLinkLabel")
        );
        setExternalLink("projects.url", project.url, link);
        link.target = "_blank";
        link.rel = "noreferrer";
        card.append(link);
      }
      return card;
    })
  );
}

function applyPortfolio(portfolio) {
  validatePortfolio(portfolio);
  const profile = portfolio.profile;
  const displayName = requiredString(profile.displayName, "profile.displayName");
  const fullName = requiredString(profile.fullName, "profile.fullName");
  const title = `${displayName} - Portfólio`;
  const description = requiredString(profile.intro, "profile.intro");

  document.title = title;
  document.querySelector('meta[name="author"]').content = fullName;
  document.querySelector('meta[name="description"]').content = description;
  document.querySelector('meta[property="og:title"]').content = title;
  document.querySelector('meta[property="og:description"]').content = description;
  document.querySelector("#portfolio-brand-name").textContent = "Olá, me chamo " + displayName;
  const photo = document.querySelector("#portfolio-photo");
  photo.alt = requiredString(profile.photo.alt, "profile.photo.alt");
  photo.classList.add("hidden");
  photo.removeAttribute("src");
  if (profile.photo.src.trim() !== "") {
    photo.addEventListener("load", () => photo.classList.remove("hidden"), { once: true });
    photo.addEventListener(
      "error",
      () => {
        photo.classList.add("hidden");
        console.error(`Não foi possível carregar a foto do perfil: ${profile.photo.src}`);
      },
      { once: true }
    );
    photo.src = profile.photo.src;
  }
  document.querySelector("#portfolio-contact-button").textContent = portfolio.ui.contactButton;
  document.querySelector("#portfolio-hero-projects-button").textContent = portfolio.ui.heroProjectsButton;
  document.querySelector("#portfolio-hero-contact-button").textContent = portfolio.ui.heroContactButton;
  document.querySelector("#portfolio-role").textContent = requiredString(profile.role, "profile.role");
  document.querySelector("#portfolio-headline").replaceChildren(
    document.createTextNode(`${requiredString(profile.headline, "profile.headline")} `),
    element("span", "text-gradient", requiredString(profile.headlineHighlight, "profile.headlineHighlight"))
  );
  document.querySelector("#portfolio-intro").textContent = description;
  document.querySelector("#portfolio-about-title").textContent = portfolio.ui.aboutTitle;
  document.querySelector("#portfolio-skills-title").textContent = portfolio.ui.skillsTitle;
  document.querySelector("#portfolio-experience-title").textContent = portfolio.ui.experienceTitle;
  document.querySelector("#portfolio-education-title").textContent = portfolio.ui.educationTitle;
  document.querySelector("#portfolio-projects-title").textContent = portfolio.ui.projectsTitle;
  renderNavigation(portfolio.ui.navigation);
  renderAbout(profile.about);
  renderStats(profile.stats, portfolio.experience);
  renderSkills(portfolio.skills);
  renderExperience(portfolio.experience);
  renderEducation(portfolio.education);
  renderProjects(portfolio.projects, portfolio);

  document.querySelector("#portfolio-contact-title").textContent = requiredString(profile.contactTitle, "profile.contactTitle");
  document.querySelector("#portfolio-contact-message").textContent = requiredString(profile.contactMessage, "profile.contactMessage");
  renderContactLinks(profile, portfolio.ui);
  document.querySelector("#portfolio-footer").textContent = `© ${new Date().getFullYear()} ${fullName}`;
}

async function loadPortfolio() {
  try {
    const response = await fetch(dataUrl);
    if (!response.ok) {
      throw new Error(`Falha ao carregar os dados do portfólio: HTTP ${response.status}.`);
    }
    applyPortfolio(await response.json());
  } catch (error) {
    console.error("Não foi possível carregar ou validar data/portfolio.json. Verifique a conexão e o formato do arquivo.", error);
  }
}

if (document.readyState === "complete") {
  loadPortfolio();
} else {
  window.addEventListener("load", loadPortfolio, { once: true });
}
