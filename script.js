// Open and close the menu on phones
const menuButton = document.getElementById("menuButton");
const menu = document.getElementById("menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.textContent = open ? "Close" : "Menu";
}

menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));

// Close the menu after choosing a link
menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));

// Show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Fade in sections when they appear on screen
const blocks = document.querySelectorAll(".block");
const revealer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

blocks.forEach(block => {
  block.classList.add("reveal");
  revealer.observe(block);
});

// Contact form: open the visitor's email app
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(data.get("message") + "\n\nFrom: " + data.get("name"));
    window.location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;
  });
}
