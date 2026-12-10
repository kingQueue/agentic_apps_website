const iconPaths = {
  factory: "M3 21V11l6 3v-4l6 3V8h6v13H3z M17 8V4h3v4 M7 17h1m3 0h1m3 0h1",
  service: "M4 4h16v5H4z M4 15h16v5H4z M8 6.5h.1m-.1 11h.1 M12 9v6 M2 12h4m12 0h4",
  graph: "M9 3h6v6H9z M2 15h6v6H2z M16 15h6v6h-6z M12 9v3m-7 3v-3h14v3",
  world: "M8 3h8l5 5v8l-5 5H8l-5-5V8z M3 12h18M12 3l-3 5v8l3 5m0-18 3 5v8l-3 5",
  draw: "M3 16 15 4l5 5L8 21H3z M12 7l5 5M4 16l4 4 M14 21h7",
  medical: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z M12 10v4m-2-2h4",
  circuit: "M7 7h10v10H7z M10 10h4v4h-4z M9 3v4m6-4v4M9 17v4m6-4v4M3 9h4m-4 6h4m10-6h4m-4 6h4",
  chat: "M3 4h18v12H11l-5 4v-4H3z M7 10h.2m4.8 0h.2m4.8 0h.2",
  robot: "M5 8h14v11H5z M2 11v5m20-5v5M12 4v4m-2-4h4M9 12h.2m5.6 0h.2M9 16h6",
  sprout: "M12 21v-9m0 4H8l-5-5V7h4l5 5m0 1h4l5-5V4h-4l-5 5v3M6 21h12"
};

const catalog = document.querySelector("#catalog");
const detail = document.querySelector("#detail");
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

function iconShape(path) {
  return svgElement("path", {
    d: path, fill: "none", stroke: "currentColor", "stroke-width": 1.6,
    "stroke-linecap": "round", "stroke-linejoin": "round"
  });
}

function icon(project) {
  const svg = svgElement("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" });
  svg.append(iconShape(iconPaths[project.icon]));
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
  const logo = svgElement("svg", { viewBox: "0 0 32 32", "aria-hidden": "true" });
  const hatchId = "engraved-" + social.label.toLowerCase();
  const hatch = svgElement("pattern", { id: hatchId, width: 2.1, height: 2.1, patternUnits: "userSpaceOnUse" });
  hatch.append(svgElement("path", { d: "M-1 1L1-1M0 2.1L2.1 0M1.1 3.1L3.1 1.1", stroke: "currentColor", "stroke-width": .65 }));
  const defs = svgElement("defs");
  defs.append(hatch);
  logo.append(defs, svgElement("path", {
    d: social.icon, fill: "url(#" + hatchId + ")", "fill-rule": "evenodd",
    stroke: "currentColor", "stroke-width": .9, "stroke-linejoin": "round"
  }));
  logo.append(svgElement("path", { d: social.detail, fill: "none", stroke: "currentColor", "stroke-width": .75, "stroke-linecap": "round" }));
  item.append(logo);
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
  projectIcon.replaceChildren(icon(project));
  buildPreview(project);
  links.replaceChildren();
  if (project.url) links.append(link(project.action, project.url, "primary"));
  links.append(link("View source", "https://github.com/kingQueue/" + project.repo));
  const related = projectsById.get(project.related);
  if (related) links.append(link(related.name, "#" + related.id));
  window.scrollTo(0, 0);
  title.focus({ preventScroll: true });
}

window.addEventListener("hashchange", render);
render();
