const projects = [
  {
    id: "phonedrop", name: "PhoneDrop", date: "2026-12-30",
    kind: "Phone-to-computer file transfer", icon: "phone", repo: "PhoneDrop",
    summary: "Scan a QR code on your computer, pick photos, videos, music, or any other file on your phone, and leave it on the desk. Files travel over your own Wi-Fi, dropped connections resume, and everything arrives as one checked zip. On the computer, you can draw on a photo, such as a 3D print that needs fixing, and add numbered notes to give to Claude or Codex. Runs on Windows, Mac, and Chromebooks with Linux.",
    image: "phonedrop.png", caption: "Receiving files, with the code for the phone to scan",
    alt: "PhoneDrop’s computer page with a QR code, one transfer in progress, and one finished zip.",
    url: "https://github.com/kingQueue/PhoneDrop#download", action: "Download"
  },
  {
    id: "red-red-oak", name: "Red Red Oak", date: "2026-12-11",
    kind: "Container security action", icon: "shield", repo: "Red-Red-Oak",
    logo: "red-red-oak-logo.png",
    summary: "Scans Docker images with Trivy before they are pushed and traces each vulnerability to the base image, a Dockerfile line, or a package manifest. Rule-based fixes run first, an optional AI model handles the rest, and every fix is rebuilt and rescanned.",
    terminal: "- uses: actions/checkout@v5\n- uses: kingQueue/Red-Red-Oak@v1\n  with:\n    mode: fix          # or scan\n    dockerfile: Dockerfile\n    ai-api-key: ${{ secrets.GEMINI_API_KEY }}",
    caption: "Adding the action to a GitHub Actions workflow",
    url: "https://github.com/marketplace/actions/red-red-oak-container-scan", action: "GitHub Marketplace"
  },
  {
    id: "software-factory", name: "Software Factory", date: "2026-12-03",
    kind: "Local agent workspace", icon: "factory", repo: "software_factory",
    summary: "Turns a software brief into a local Git project. A pixel-art lab shows the workers’ progress, including test output and review decisions.",
    image: "factory.png", caption: "Live lab replay of a recorded build",
    alt: "Software Factory’s pixel-art lab with worker stations and an event feed."
  },
  {
    id: "carepath-ai", name: "CarePath AI",
    kind: "Discharge-planning demo", icon: "care", repo: "carepathai",
    summary: "A healthcare operations demo that drafts discharge plans from synthetic patient records. Clinicians can review evidence, edit the draft, and approve the workflow at checkpoints.",
    image: "carepath-ai.png", caption: "CarePath AI’s public project and architecture site",
    alt: "CarePath AI project homepage introducing its clinician-reviewed discharge planning workflow.",
    url: "https://kingqueue.github.io/carepath_website/", action: "Open website",
    demo: "https://kingqueue.github.io/carepath_website/#demo",
    related: "healthcare-operations"
  },
  {
    id: "healthcare-operations", name: "Healthcare Operations MCP", date: "2026-12-03",
    kind: "Backend service", icon: "service", repo: "healthcare_ops_mcp",
    summary: "A read-only MCP service for CarePath. It gives the app access to synthetic patient records, medication allergies, and scheduling data.",
    image: "healthcare-schema.png", caption: "Healthcare Operations MCP tool reference",
    alt: "The tool reference listing the service’s read-only tools and their purposes.",
    related: "carepath-ai"
  },
  {
    id: "management-pipeline", name: "Agentic Management Pipeline", date: "2026-11-27",
    kind: "Local assistant backend", icon: "graph", repo: "agentic_management_pipeline",
    summary: "A LangChain and LangGraph backend for a Character Room assistant. It keeps conversation state and project records and supports email drafts, calendar updates, and résumé formatting.",
    terminal: "GET  /health\nPOST /v1/character-room/messages\nGET  /v1/tools\nGET  /v1/skills\nGET  /v1/rag/documents",
    caption: "Selected endpoints from the project documentation"
  },
  {
    id: "spacefruit-website", name: "Spacefruit Website", date: "2026-11-24",
    kind: "Public website", icon: "world", repo: "spacefruit_website",
    summary: "The public home for the Spacefruit farming robot project, with an interactive 3D garden, prototype tooling, and an overview of how the robot is designed to work.",
    image: "spacefruit-site.png", caption: "Spacefruit’s live website",
    alt: "The Spacefruit homepage with the robot project introduction and 3D garden.",
    url: "https://kingqueue.github.io/spacefruit_website/", action: "Open website"
  },
  {
    id: "drawtolife", name: "DrawtoLife", date: "2026-11-22",
    kind: "Local CAD tool", icon: "draw", repo: "drawtolife",
    summary: "Turns a photo of a paper drawing into editable geometry. Send the photo from your phone, refine the traced shapes on your PC, and export SVG paths, FreeCAD sketches, or Blender curves.",
    image: "drawtolife.png", caption: "Tracing and refining a mounting plate",
    alt: "DrawtoLife workspace showing a mounting plate and circular and elliptical alternatives for its center hole."
  },
  {
    id: "medqueue", name: "MedQueue", date: "2026-11-20",
    kind: "Windows desktop pilot", icon: "medical", repo: "medqueue",
    summary: "A Windows pilot for clinic downtime. Staff can check patients in, collect form signatures, and queue chart updates when the cloud charting system is unavailable.",
    image: "medqueue.png", caption: "MedQueue training workspace",
    alt: "MedQueue’s Windows interface in a fictional training clinic.",
    url: "https://github.com/kingQueue/medqueue#install", action: "Windows installer"
  },
  {
    id: "partmap", name: "Partmap", date: "2026-10-24",
    kind: "Local hardware workspace", icon: "circuit", repo: "partsmapper",
    summary: "A browser-based workbench for laying out hardware, mapping pin-to-pin wiring, and keeping a parts inventory as a project changes.",
    image: "partmap.png", caption: "Partmap’s PCB workspace",
    alt: "Partmap interface showing a PCB component layout."
  },
  {
    id: "character-room", name: "Character Room", date: "2026-10-18",
    kind: "Local AI chat", icon: "chat", repo: "Chatapp",
    summary: "A private chat app for creating characters and running one-on-one or group conversations with local Ollama models. Each character can have its own voice, model, and role.",
    image: "character-room.png", caption: "Character Room with its starter library",
    alt: "Character Room’s local chat interface and starter characters."
  },
  {
    id: "spacefruit-runtime", name: "Spacefruit Robot Runtime", date: "2026-10-10",
    kind: "Robotics firmware prototype", icon: "robot", repo: "spacefruit_robot",
    summary: "A C++ and FreeRTOS simulation for the Spacefruit robot on Raspberry Pi OS. It exercises the mission sequence from plan confirmation and seed loading through planting, care checks, harvesting, and replanting.",
    terminal: "sample=1 moisture=20 pump=1 valid=1\nsample=2 moisture=35 pump=1 valid=1\nsample=3 moisture=50 pump=0 valid=1\nsample=4 moisture=101 pump=0 valid=0",
    caption: "Example console output from the project README"
  },
  {
    id: "spacefruit", name: "Spacefruit Garden App", date: "2026-09-29",
    kind: "Garden planning app", icon: "sprout", repo: "spacefruit",
    summary: "Plans a garden plot, recommends crops, and walks the grower through seed loading and simulated planting. The browser app also tracks plots and harvests.",
    image: "spacefruit-simulation.png", caption: "Garden dashboard after a simulated planting run",
    alt: "Spacefruit’s garden dashboard showing nine plants growing and the completed planting plan."
  }
];
