(() => {
  const forms = document.querySelectorAll(".needs-validation");
  const navLinks = document.querySelectorAll(".navbar-collapse .nav-link, .dropdown-item");
  const menu = document.querySelector("#menuPrincipal");
  const bootstrapCollapse = menu ? new bootstrap.Collapse(menu, { toggle: false }) : null;

  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }

      form.classList.add("was-validated");
    });
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 768 && menu?.classList.contains("show")) {
        bootstrapCollapse.hide();
      }
    });
  });
})();
