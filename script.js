// Edit your content here. Add or remove a block to add or remove a section.
const sections = [
  {
    id: "1",
    title: "1. Sáng tạo số cùng Di Sản",
    text: "mô tả",
    image: "images/logo.png",
    pdf: "docs/den-xa-tac.pdf",
    pdfText: "Xem ngay",
  },
  {
    id: "2",
    title: "2. Bộ học liệu số - Quảng Ninh trong mắt em",
    text: "mô tả",
    image: "images/logo.png",
    videoText: "Xem ngay",
  },
  {
    id: "3",
    title: "3. E-Book Sáng tác",
    text: "mô tả",
    image: "images/logo.png",
    website: "https://heyzine.com/flip-book/a9cba77ad6.html",
    websiteText: "Đọc ngay",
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
          ${s.website ? `<a href="${s.website}" target="_blank" rel="noopener">${s.websiteText || "Website"}</a>` : ""}
          ${s.pdf ? `<a href="${s.pdf}" target="_blank" rel="noopener">${s.pdfText || "PDF"}</a>` : ""}
          ${s.videoText ? `<a href="videos.html?s=${s.id}">${s.videoText}</a>` : ""}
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

// Grow each section when it scrolls into view
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const watcher = new IntersectionObserver(
    entries => entries.forEach(e => e.target.classList.toggle("shown", e.isIntersecting)),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".card").forEach(card => {
    card.classList.add("grow");
    watcher.observe(card);
  });
}
