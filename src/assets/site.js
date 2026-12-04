document.querySelectorAll(".nav-toggle").forEach((button) =>
  button.addEventListener("click", () => {
    const menu = document.getElementById("mobilmenu");
    const open = menu.classList.toggle("hidden") === false;
    button.setAttribute("aria-expanded", String(open));
  }),
);

document
  .querySelectorAll("[data-top]")
  .forEach((button) =>
    button.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" }),
    ),
  );

document.querySelectorAll("form[data-demo-form]").forEach((form) =>
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = form.querySelector("[data-status]");
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    status.textContent =
      "Tak. Formularen er en statisk demo og sender endnu ikke data.";
  }),
);
