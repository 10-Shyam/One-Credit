const e = React.createElement;

const sections = [
  {
    id: "about",
    title: "About Me",
    body:
      "Hi, I’m a BE-AIML enthusiast focusing on practical AI/ML and full-stack backend skills. I code in Python, Java, and HTML, and I build scalable workflows for intelligent apps.",
  },
  {
    id: "skills",
    title: "Core Skillset",
    body: "My current learning path prioritizes AI/ML fundamentals, production-ready backend services, and clean web interfaces.",
    list: ["Python", "Java", "HTML"],
  },
  {
    id: "projects",
    title: "Projects & Highlights",
    body:
      "Projects showcase applied learning: web scraping, data processing, backend services, and frontend interfaces. Clean code, version control, and real-world problem solving.",
    list: [
      "Web Scraper with Python & BeautifulSoup",
      "Student Management System (Java Console App)",
      "Personal Portfolio Website (HTML + CSS)",
      "Python Automation Script for File Processing",
    ],
  },
  {
    id: "goals",
    title: "Growth Roadmap",
    body:
      "Next steps: deploy ML models to cloud, integrate real-time inference, optimize backend for low latency, and contribute open-source AIML pipelines.",
  },
];

function Card({ item }) {
  return e(
    "article",
    { className: "card", id: item.id },
    e("h2", null, item.title),
    e("p", null, item.body),
    item.list &&
      e(
        "ul",
        { className: "skill-list" },
        item.list.map((entry) => e("li", { key: entry }, entry))
      )
  );
}

function App() {
  return e(
    "main",
    { className: "wrap" },
    e(
      "header",
      { className: "header" },
      e("h1", null, "Shyam L K"),
      e("p", null, "BE-AIML Portfolio"),
      e(
        "p",
        null,
        "Engineering curiosity, modern web UX, and strong backend + AI/ML workflow design in one place."
      ),
      e(
        "div",
        { className: "badges" },
        ["Python", "Java", "HTML"].map((skill) =>
          e("span", { key: skill, className: "badge" }, skill)
        )
      )
    ),
    e(
      "section",
      { className: "section" },
      sections.map((sec) => e(Card, { key: sec.id, item: sec }))
    ),
    e(
      "footer",
      { className: "card" },
      e("h2", null, "Connect & Collaborate"),
      e(
        "p",
        null,
        "I’m building the future of intelligent systems—let’s work together on impactful AI and backend products."
      ),
      e(
        "a",
        { className: "cta", href: "mailto:youremail@example.com" },
        "Email me",
        " 📩"
      )
    )
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(e(App));
