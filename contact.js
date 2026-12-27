// Write the public contact address between the quotes, then save.
const CONTACT_EMAIL = "yigitsaglameee@gmail.com";

if (CONTACT_EMAIL) {
  for (const a of document.querySelectorAll("[data-mail]"))
    a.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(a.dataset.mail);
  const shown = document.querySelector(".mail");
  if (shown) shown.textContent = CONTACT_EMAIL;
}
