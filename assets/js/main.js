/* AIRVOLT — scripts communs */
(function () {
  // Menu mobile
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Année du pied de page
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Pré-sélection de la prestation via l'URL (contact.html?prestation=climatisation)
  var form = document.getElementById('devis-form');
  if (!form) return;

  var params = new URLSearchParams(window.location.search);
  var presta = params.get('prestation');
  var select = form.querySelector('#service_type');
  if (presta && select) {
    for (var i = 0; i < select.options.length; i++) {
      if (select.options[i].dataset.key === presta) { select.selectedIndex = i; break; }
    }
  }
  if (params.get('profil') === 'pro') {
    var pro = form.querySelector('input[name="client_type"][value="Professionnel"]');
    if (pro) pro.checked = true;
  }

  // Envoi du formulaire via EmailJS
  var EMAILJS_PUBLIC_KEY = 'XorXS8LgqPQhJsNeR';
  var EMAILJS_SERVICE = 'service_k5pfv8d';
  var EMAILJS_TEMPLATE = 'template_bqyf3d6';
  var status = document.getElementById('form-status');
  var submit = form.querySelector('button[type="submit"]');

  if (window.emailjs) window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

  function show(type, html) {
    status.className = 'form-status ' + type;
    status.innerHTML = html;
    status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  var fallback = 'Vous pouvez aussi nous appeler au <a href="tel:+33695844271">06 95 84 42 71</a> ' +
    'ou écrire à <a href="mailto:contact@airvolt.fr">contact@airvolt.fr</a>.';

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }

    var fd = new FormData(form);
    var files = form.querySelector('#photos').files;
    var params = {
      from_name: fd.get('from_name'),
      from_phone: fd.get('from_phone'),
      from_email: fd.get('from_email'),
      reply_to: fd.get('from_email'),
      client_type: fd.get('client_type'),
      service_type: fd.get('service_type'),
      city: fd.get('city'),
      delay: fd.get('delay'),
      message:
        'Profil : ' + fd.get('client_type') + '\n' +
        'Prestation : ' + fd.get('service_type') + '\n' +
        'Ville du chantier : ' + fd.get('city') + '\n' +
        'Délai souhaité : ' + fd.get('delay') + '\n' +
        'Photos jointes : ' + (files.length ? files.length + ' fichier(s)' : 'aucune') + '\n\n' +
        fd.get('project')
    };
    form.querySelector('#message').value = params.message;

    if (!window.emailjs) {
      show('err', "Le service d'envoi est momentanément indisponible. " + fallback);
      return;
    }

    submit.disabled = true;
    submit.dataset.label = submit.innerHTML;
    submit.textContent = 'Envoi en cours…';

    // Le compte EmailJS gratuit n'accepte pas les pièces jointes :
    // la demande part sans les photos et le client est invité à les envoyer par e-mail.
    var send = window.emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE, params).then(function (r) {
      r.photosFailed = files.length > 0; return r;
    });

    send.then(function (r) {
      form.reset();
      var extra = r && r.photosFailed
        ? ' Pour vos photos, envoyez-les simplement à <a href="mailto:contact@airvolt.fr?subject=Photos%20-%20demande%20de%20devis">contact@airvolt.fr</a>.'
        : '';
      show('ok', 'Merci, votre demande de devis a bien été envoyée. AIRVOLT revient vers vous rapidement.' + extra);
    }).catch(function () {
      show('err', "Votre demande n'a pas pu être envoyée. " + fallback);
    }).finally(function () {
      submit.disabled = false;
      submit.innerHTML = submit.dataset.label;
    });
  });
})();
