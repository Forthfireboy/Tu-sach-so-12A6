// Opens every PDF link in a floating box on the current page (uses PDF.js)
const PDFJS = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/";

const box = document.createElement("dialog");
box.className = "pdf-box";
box.innerHTML = `
  <div class="pdf-bar"><strong></strong><button type="button" aria-label="Đóng">✕</button></div>
  <div class="pdf-pages"></div>`;
document.body.appendChild(box);

const heading = box.querySelector("strong");
const pages = box.querySelector(".pdf-pages");
let task, observer;

async function openPdf(url, title) {
  heading.textContent = title;
  pages.textContent = "Đang tải…";
  box.showModal();
  document.body.style.overflow = "hidden";

  let current;
  try {
    const lib = await import(PDFJS + "pdf.min.mjs");
    if (!box.open) return;
    lib.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.mjs";
    observer?.disconnect();
    task?.destroy();
    current = task = lib.getDocument(url);
    const pdf = await current.promise;
    const first = (await pdf.getPage(1)).getViewport({ scale: 1 });
    if (current !== task) return;
    pages.textContent = "";

    // Draw each page only when it is about to be seen
    observer = new IntersectionObserver(entries => entries.forEach(async e => {
      if (!e.isIntersecting) return;
      const canvas = e.target;
      observer.unobserve(canvas);
      try {
        const page = await pdf.getPage(Number(canvas.dataset.page));
        const width = page.getViewport({ scale: 1 }).width;
        const view = page.getViewport({ scale: canvas.clientWidth * Math.min(devicePixelRatio, 2) / width });
        canvas.width = view.width;
        canvas.height = view.height;
        canvas.style.aspectRatio = `${view.width} / ${view.height}`;
        await page.render({ canvasContext: canvas.getContext("2d"), viewport: view }).promise;
      } catch (error) {
        if (box.open) console.error(error);
      }
    }), { root: pages, rootMargin: "300px" });

    for (let n = 1; n <= pdf.numPages; n++) {
      const canvas = document.createElement("canvas");
      canvas.dataset.page = n;
      canvas.style.aspectRatio = `${first.width} / ${first.height}`;
      pages.appendChild(canvas);
      observer.observe(canvas);
    }
  } catch (error) {
    if (box.open && current === task) pages.textContent = "Không mở được tệp PDF này.";
    console.error(error);
  }
}

document.addEventListener("click", e => {
  const link = e.target.closest('a[href$=".pdf" i]');
  if (!link) return;
  e.preventDefault();
  openPdf(link.href, link.closest(".card")?.querySelector("h2").textContent || "PDF");
});

box.querySelector("button").addEventListener("click", () => box.close());
box.addEventListener("click", e => { if (e.target === box) box.close(); });
box.addEventListener("close", () => {
  observer?.disconnect();
  task?.destroy();
  task = null;
  pages.textContent = "";
  document.body.style.overflow = "";
});
