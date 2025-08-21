fetch('translations.json')
        .then(res => {
          if (!res.ok) throw new Error('No se pudo cargar translations.json');
          return res.json();
        })
        .then(data => {
          translations = data;
          const defaultLang = document.documentElement.lang || 'en';
          document.getElementById('lang-switcher').value = defaultLang;
          applyTranslations(defaultLang);
        })
        .catch(err => console.error(err));

      // 2) Función para aplicar traducciones
      function applyTranslations(lang) {
        const dict = translations[lang] || {};
        document.documentElement.lang = lang;

        // Texto interior
        document.querySelectorAll('[data-i18n]').forEach(el => {
          const key = el.getAttribute('data-i18n');
          if (dict[key] !== undefined) el.innerHTML = dict[key];
        });

        // Atributos (alt, placeholder…)
        document.querySelectorAll('[data-i18n-alt]').forEach(el => {
          const key = el.getAttribute('data-i18n-alt');
          if (dict[key] !== undefined) el.alt = dict[key];
        });
        document.querySelectorAll('[data-i18n-ph]').forEach(el => {
          const key = el.getAttribute('data-i18n-ph');
          if (dict[key] !== undefined) el.placeholder = dict[key];
        });
      }

      // 3) Cambiar idioma al vuelo
      document
        .getElementById('lang-switcher')
    .addEventListener('change', e => applyTranslations(e.target.value));