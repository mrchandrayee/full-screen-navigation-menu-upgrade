(() => {
  const basicDemo = document.querySelector(".basic-demo");
  const basicOpen = document.querySelector("#basicOpen");
  const basicClose = document.querySelector("#basicClose");
  const premiumWrapper = document.querySelector("#premiumWrapper");
  const premiumMenuBtn = document.querySelector("#premiumMenuBtn");
  const premiumCloseBtn = document.querySelector("#premiumCloseBtn");
  const premiumLinks = [...document.querySelectorAll(".premium-link-item")];

  basicOpen.addEventListener("click", () => {
    basicDemo.classList.remove("is-closed");
  });
  basicClose.addEventListener("click", () => {
    basicDemo.classList.add("is-closed");
  });

  function openPremiumMenu() {
    premiumWrapper.classList.add("menu-open");
    premiumMenuBtn.setAttribute("aria-expanded", "true");
    premiumCloseBtn.focus();
  }
  function closePremiumMenu() {
    premiumWrapper.classList.remove("menu-open");
    premiumMenuBtn.setAttribute("aria-expanded", "false");
    premiumMenuBtn.focus();
  }
  premiumMenuBtn.addEventListener("click", openPremiumMenu);
  premiumCloseBtn.addEventListener("click", closePremiumMenu);

  premiumLinks.forEach(link => {
    link.addEventListener("click", () => {
      closePremiumMenu();
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && premiumWrapper.classList.contains("menu-open")) {
      closePremiumMenu();
    }
  });
})();