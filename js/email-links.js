// Shared by every page with a footer. Without JavaScript, mailto still works.
(() => {
  const recipient = 'shellysarfati@gmail.com';
  const to = encodeURIComponent(recipient);
  const dialog = document.createElement('dialog');
  dialog.className = 'email-dialog';
  dialog.setAttribute('aria-labelledby', 'email-dialog-title');
  dialog.setAttribute('aria-describedby', 'email-dialog-address');
  dialog.lang = 'es';
  dialog.innerHTML = `<h2 id="email-dialog-title">Escribir a Shelly</h2>
    <p id="email-dialog-address">${recipient}</p>
    <div class="email-dialog-options">
      <a href="https://mail.google.com/mail/?view=cm&fs=1&to=${to}" target="_blank" rel="noopener noreferrer">Gmail</a>
      <a href="https://outlook.live.com/mail/0/deeplink/compose?to=${to}" target="_blank" rel="noopener noreferrer">Outlook</a>
      <a href="mailto:${recipient}">App de correo</a>
    </div>
    <button class="email-dialog-close" type="button">Cerrar</button>`;
  document.body.append(dialog);
  let opener;
  document.addEventListener('click', event => {
    const link = event.target.closest('.site-footer a[href^="mailto:"]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    opener = link;
    if (!dialog.open) dialog.showModal();
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.querySelectorAll('a').forEach(link => link.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('close', () => opener?.focus());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
})();
