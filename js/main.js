const button = document.querySelector(".menu");
const menu = document.querySelector("#mobile-nav");

if (button && menu) {
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    button.textContent = open ? "Menu" : "Close";
    menu.hidden = open;
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      button.setAttribute("aria-expanded", "false");
      button.textContent = "Menu";
      menu.hidden = true;
    });
  });
}
