const catalog = document.querySelector("#catalog");
const detail = document.querySelector("#detail");
const detailPanel = detail.querySelector(".split");
const title = document.querySelector("#project-title");
const preview = document.querySelector("#preview");
const links = document.querySelector("#project-links");
const svgNamespace = "http://www.w3.org/2000/svg";
let activeProject = null;

function svgElement(tag, attributes = {}) {
  const node = document.createElementNS(svgNamespace, tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  return node;
}

function engraving({ icon, detail }, name) {
  const svg = svgElement("svg", { viewBox: "0 0 32 32", "aria-hidden": "true" });
  const hatchId = "engraved-" + name;
  const hatch = svgElement("pattern", { id: hatchId, width: 2.1, height: 2.1, patternUnits: "userSpaceOnUse" });
  hatch.append(svgElement("path", { d: "M-1 1L1-1M0 2.1L2.1 0M1.1 3.1L3.1 1.1", stroke: "currentColor", "stroke-width": .65 }));
  const defs = svgElement("defs");
  defs.append(hatch);
  svg.append(
    defs,
    svgElement("path", {
      d: icon, fill: "url(#" + hatchId + ")", "fill-rule": "evenodd",
      stroke: "currentColor", "stroke-width": .85, "stroke-linejoin": "round"
    }),
    svgElement("path", { d: detail, fill: "none", stroke: "currentColor", "stroke-width": .7, "stroke-linecap": "round" })
  );
  return svg;
}

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function link(label, href, className) {
  const node = element("a", className, label);
  node.href = href;
  return node;
}

const projectsById = new Map(projects.map((project) => [project.id, project]));
const leafField = document.querySelector("#canopy");
const acornCluster = document.querySelector("#socials");

projects.forEach((project, index) => {
  const [specimen, angle] = leafPoses[index % leafPoses.length];
  const item = element("li", "leaf-position");
  const entry = link("", "#" + project.id, "project-leaf");
  entry.id = "entry-" + project.id;
  entry.style.setProperty("--tilt", angle + "deg");
  const name = element("span", "leaf-name", project.name);
  const illustration = element("span", "leaf-illustration");
  const leaf = element("img", "specimen");
  leaf.src = "./assets/engraved-leaf-" + specimen + ".webp";
  leaf.alt = "";
  leaf.width = 400;
  leaf.height = 400;
  leaf.decoding = "async";
  illustration.append(leaf);
  entry.append(name, illustration);
  item.append(entry);
  leafField.append(item);
});

for (const social of socials) {
  const item = link("", social.url, "social-acorn");
  item.setAttribute("aria-label", social.label);
  item.append(engraving(social, social.label.toLowerCase()));
  acornCluster.append(item);
}

function buildPreview(project) {
  const figure = element("figure");
  const caption = element("figcaption", "", project.caption);
  if (project.image) {
    const image = element("img");
    image.alt = project.alt;
    image.src = "./assets/" + project.image;
    const fullSize = link("", image.src);
    fullSize.setAttribute("aria-label", "Open full-size screenshot of " + project.name);
    fullSize.append(image);
    image.addEventListener("error", () => {
      fullSize.replaceWith(element("p", "terminal", "Screenshot unavailable."));
    }, { once: true });
    figure.append(fullSize);
  } else {
    const terminal = element("pre", "terminal");
    terminal.append(element("code", "", project.terminal));
    figure.append(terminal);
  }
  figure.append(caption);
  preview.replaceChildren(figure);
}

function render() {
  const previous = activeProject;
  activeProject = projectsById.get(location.hash.slice(1));
  catalog.hidden = Boolean(activeProject);
  detail.hidden = !activeProject;
  if (!activeProject) {
    document.title = "Nexus Agentium · KingQueue";
    if (previous) document.querySelector("#entry-" + previous.id).focus();
    return;
  }

  const project = activeProject;
  document.title = project.name + " · Nexus Agentium";
  title.textContent = project.name;
  document.querySelector("#project-category").textContent = project.kind;
  document.querySelector("#project-summary").textContent = project.summary;
  const projectIcon = document.querySelector("#project-icon");
  projectIcon.classList.toggle("has-logo", Boolean(project.logo));
  if (project.logo) {
    const image = element("img");
    image.src = "./assets/" + project.logo;
    image.alt = project.name + " logo";
    image.width = 1254;
    image.height = 1254;
    const fullSize = link("", image.src);
    fullSize.setAttribute("aria-label", "Open full-size " + project.name + " logo");
    fullSize.append(image);
    projectIcon.removeAttribute("aria-hidden");
    projectIcon.replaceChildren(fullSize);
  } else {
    projectIcon.setAttribute("aria-hidden", "true");
    projectIcon.replaceChildren(engraving(projectEngravings[project.icon], project.id));
  }
  buildPreview(project);
  links.replaceChildren();
  if (project.url) links.append(link(project.action, project.url, "primary"));
  if (project.demo) links.append(link("Watch demo", project.demo));
  links.append(link("View source", "https://github.com/kingQueue/" + project.repo));
  const related = projectsById.get(project.related);
  if (related) links.append(link(related.name, "#" + related.id));
  window.scrollTo(0, 0);
  title.focus({ preventScroll: true });
}

window.addEventListener("hashchange", render);
document.addEventListener("click", (event) => {
  if (activeProject && !detailPanel.contains(event.target) && !event.target.closest("a, button, input")) {
    location.hash = "apps";
  }
});
document.addEventListener("keydown", (event) => {
  if (activeProject && event.key === "Escape" && !event.defaultPrevented) {
    event.preventDefault();
    location.hash = "apps";
  }
});
render();
