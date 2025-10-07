// Scroll Reveal Effect
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".section");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    { threshold: 0.1 }
  );

  sections.forEach((section) => observer.observe(section));
});
// Typewriter Animation using TypeIt
new TypeIt("#typewriter", {
  speed: 100,
  loop: true,
  waitUntilVisible: true,
})
  .type("Mansour Alaa")
  .pause(1500)
  .delete()
  .type("Frontend Developer")
  .pause(1500)
  .delete()
  .go();
