// scripts.js - validación simple del formulario y acción de envío (simulada)
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMessage');
  const yearEl = document.getElementById('year');
  yearEl.textContent = new Date().getFullYear();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    msg.textContent = '';

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const service = form.service.value;
    const message = form.message.value.trim();

    // validación simple
    if (!name || !email) {
      msg.textContent = 'Por favor completa tu nombre y correo.';
      return;
    }
    if (!validateEmail(email)) {
      msg.textContent = 'Correo no válido.';
      return;
    }

    // Simular envío (puedes sustituir por llamada fetch a tu backend o a un servicio)
    const payload = {
      name, email, service, message, company: form.company.value.trim()
    };

    // Muestra confirmación al usuario
    msg.textContent = 'Enviando...';
    setTimeout(() => {
      msg.textContent = '¡Gracias! Tu solicitud fue enviada. Nos pondremos en contacto contigo pronto.';
      form.reset();
    }, 800);

    // Si quieres, descomenta y adapta este fetch para enviar a tu endpoint:
    /*
    fetch('/api/contact', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(payload)
    }).then(r => r.json()).then(data => {
      msg.textContent = '¡Gracias! Nos contactaremos pronto.';
      form.reset();
    }).catch(err => {
      msg.textContent = 'Error al enviar. Intenta de nuevo más tarde.';
    });
    */
  });

  function validateEmail(email) {
    // validación básica
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
});
