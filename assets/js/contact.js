// Demo contact form: validates fields and displays local confirmation.
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = form.elements.name.value.trim();
    status.textContent = `Rahmat, ${name}! Xabaringiz demo tarzida qabul qilindi. Forma hozircha serverga ulanmagan.`;
    status.classList.add("success");
    form.reset();
  });
});
