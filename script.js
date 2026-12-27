// Edit your content here. Add or remove a block to add or remove a section.
const sections = [
  {
    id: "dashboard",
    title: "Dashboard",
    text: "See the system's status and key figures at a glance.",
    image: "images/dashboard.svg",
    website: "https://example.com",
    pdf: "docs/dashboard.pdf"
  },
  {
    id: "records",
    title: "Records",
    text: "Add, search and update the information the system stores.",
    image: "images/records.svg",
    website: "https://example.com",
    pdf: "docs/records.pdf"
  },
  {
    id: "reports",
    title: "Reports",
    text: "Create summaries to review or share with your team.",
    image: "images/reports.svg",
    website: "https://example.com",
    pdf: "docs/reports.pdf"
  }
];

const menu = document.getElementById("menu");
const gallery = document.getElementById("gallery");
const button = document.querySelector(".menu-btn");

sections.forEach(s => {
  menu.insertAdjacentHTML("beforeend", `<a href="#${s.id}">${s.title}</a>`);
  gallery.insertAdjacentHTML("beforeend", `
    <section class="card" id="${s.id}">
      <img src="${s.image}" alt="${s.title} preview">
      <div>
        <h2>${s.title}</h2>
        <p>${s.text}</p>
        <div class="links">
          ${s.website ? `<a href="${s.website}" target="_blank" rel="noopener">Visit website</a>` : ""}
          ${s.pdf ? `<a href="${s.pdf}" target="_blank" rel="noopener">Open PDF</a>` : ""}
        </div>
      </div>
    </section>`);
});

button.addEventListener("click", () => {
  button.setAttribute("aria-expanded", menu.classList.toggle("open"));
});
menu.addEventListener("click", () => {
  menu.classList.remove("open");
  button.setAttribute("aria-expanded", "false");
});

// Tapping or clicking elsewhere closes the menu
document.addEventListener("click", e => {
  if (!e.target.closest(".dropdown")) {
    menu.classList.remove("open");
    button.setAttribute("aria-expanded", "false");
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
