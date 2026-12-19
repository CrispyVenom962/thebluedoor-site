/* The Blue Door - cookie consent. Nothing non-essential loads until the visitor agrees.
   Later: load analytics/ads only inside bdOnConsent(function(c){ if(c.analytics){...} if(c.marketing){...} }). */
(function () {
  var KEY = 'bd-consent-v1';
  var T = {
    en: { t: 'We value your privacy', p: 'We use cookies to see how our site is used and to improve our ads. Essential cookies are always on. You choose the rest.', a: 'Accept all', r: 'Reject all', s: 'Settings', sv: 'Save choices', ess: 'Essential', essd: 'Needed for the site to work. Always on.', an: 'Analytics', and: 'Helps us understand how visitors use the site.', mk: 'Marketing', mkd: 'Lets us measure and improve our ads.', pol: 'Privacy policy', cs: 'Cookie settings' },
    pt: { t: 'A sua privacidade é importante', p: 'Usamos cookies para perceber como o site é utilizado e melhorar a nossa publicidade. Os cookies essenciais estão sempre ativos. O resto é escolha sua.', a: 'Aceitar todos', r: 'Rejeitar todos', s: 'Configurar', sv: 'Guardar escolhas', ess: 'Essenciais', essd: 'Necessários para o site funcionar. Sempre ativos.', an: 'Análise', and: 'Ajudam-nos a perceber como os visitantes usam o site.', mk: 'Marketing', mkd: 'Permitem medir e melhorar a nossa publicidade.', pol: 'Política de privacidade', cs: 'Definições de cookies' },
    fr: { t: 'Votre vie privée compte', p: 'Nous utilisons des cookies pour comprendre l’utilisation du site et améliorer nos publicités. Les cookies essentiels sont toujours actifs. Le reste, c’est vous qui choisissez.', a: 'Tout accepter', r: 'Tout refuser', s: 'Paramètres', sv: 'Enregistrer', ess: 'Essentiels', essd: 'Nécessaires au fonctionnement du site. Toujours actifs.', an: 'Mesure d’audience', and: 'Nous aide à comprendre comment le site est utilisé.', mk: 'Marketing', mkd: 'Nous permet de mesurer et d’améliorer nos publicités.', pol: 'Politique de confidentialité', cs: 'Paramètres des cookies' },
    de: { t: 'Ihre Privatsphäre ist uns wichtig', p: 'Wir verwenden Cookies, um die Nutzung der Website zu verstehen und unsere Werbung zu verbessern. Notwendige Cookies sind immer aktiv. Den Rest entscheiden Sie.', a: 'Alle akzeptieren', r: 'Alle ablehnen', s: 'Einstellungen', sv: 'Auswahl speichern', ess: 'Notwendig', essd: 'Für die Funktion der Website erforderlich. Immer aktiv.', an: 'Statistik', and: 'Hilft uns zu verstehen, wie die Website genutzt wird.', mk: 'Marketing', mkd: 'Hilft uns, unsere Werbung zu messen und zu verbessern.', pol: 'Datenschutz', cs: 'Cookie-Einstellungen' },
    zh: { t: '我们重视您的隐私', p: '我们使用 Cookie 了解网站的使用情况并改进广告。必要 Cookie 始终开启，其余由您选择。', a: '全部接受', r: '全部拒绝', s: '设置', sv: '保存选择', ess: '必要', essd: '网站正常运行所必需，始终开启。', an: '分析', and: '帮助我们了解访客如何使用网站。', mk: '营销', mkd: '帮助我们衡量和改进广告。', pol: '隐私政策', cs: 'Cookie 设置' },
    he: { t: 'הפרטיות שלך חשובה לנו', p: 'אנחנו משתמשים בעוגיות כדי להבין איך משתמשים באתר ולשפר את הפרסום שלנו. עוגיות חיוניות פעילות תמיד. את השאר את/ה בוחר/ת.', a: 'אישור הכל', r: 'דחיית הכל', s: 'הגדרות', sv: 'שמירת הבחירה', ess: 'חיוניות', essd: 'נדרשות לפעולת האתר. פעילות תמיד.', an: 'ניתוח', and: 'עוזרות לנו להבין איך מבקרים משתמשים באתר.', mk: 'שיווק', mkd: 'מאפשרות לנו למדוד ולשפר את הפרסום.', pol: 'מדיניות פרטיות', cs: 'הגדרות עוגיות' }
  };
  var lang = (document.documentElement.lang || 'en').slice(0, 2);
  var L = T[lang] || T.en;
  var subdir = /\/(pt|fr|de|zh|he)\//.test(location.pathname);
  var legal = 'legal.html';
  var listeners = [];

  function read() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function write(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} }
  function fire(c) { window.bdConsent = c; listeners.forEach(function (f) { try { f(c); } catch (e) {} }); try { document.dispatchEvent(new CustomEvent('bd-consent', { detail: c })); } catch (e) {} }
  window.bdOnConsent = function (f) { listeners.push(f); if (window.bdConsent) { try { f(window.bdConsent); } catch (e) {} } };

  function decide(an, mk) { var c = { analytics: !!an, marketing: !!mk, date: new Date().toISOString() }; write(c); close(); fire(c); }

  var box;
  function close() { if (box) { box.remove(); box = null; } }
  function open(showSettings) {
    close();
    var cur = read() || { analytics: false, marketing: false };
    box = document.createElement('div');
    box.className = 'bdc';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-live', 'polite');
    box.setAttribute('aria-label', L.t);
    box.innerHTML =
      '<p class="bdc-t"></p><p class="bdc-p"><span></span> <a class="bdc-l" href="' + legal + '"></a></p>' +
      '<div class="bdc-set" hidden>' +
        '<label class="bdc-row"><input type="checkbox" checked disabled><span><b></b><small></small></span></label>' +
        '<label class="bdc-row"><input type="checkbox" class="bdc-an"><span><b></b><small></small></span></label>' +
        '<label class="bdc-row"><input type="checkbox" class="bdc-mk"><span><b></b><small></small></span></label>' +
      '</div>' +
      '<div class="bdc-b"><button type="button" class="bdc-r"></button><button type="button" class="bdc-a"></button><button type="button" class="bdc-s"></button></div>';
    box.querySelector('.bdc-t').textContent = L.t;
    box.querySelector('.bdc-p span').textContent = L.p;
    box.querySelector('.bdc-l').textContent = L.pol;
    var rows = box.querySelectorAll('.bdc-row');
    rows[0].querySelector('b').textContent = L.ess; rows[0].querySelector('small').textContent = L.essd;
    rows[1].querySelector('b').textContent = L.an; rows[1].querySelector('small').textContent = L.and;
    rows[2].querySelector('b').textContent = L.mk; rows[2].querySelector('small').textContent = L.mkd;
    box.querySelector('.bdc-an').checked = !!cur.analytics;
    box.querySelector('.bdc-mk').checked = !!cur.marketing;
    var bR = box.querySelector('.bdc-r'), bA = box.querySelector('.bdc-a'), bS = box.querySelector('.bdc-s'), set = box.querySelector('.bdc-set');
    bR.textContent = L.r; bA.textContent = L.a; bS.textContent = L.s;
    function showSet() { set.hidden = false; bS.textContent = L.sv; bS.dataset.mode = 'save'; }
    bR.onclick = function () { decide(false, false); };
    bA.onclick = function () { decide(true, true); };
    bS.onclick = function () {
      if (bS.dataset.mode === 'save') decide(box.querySelector('.bdc-an').checked, box.querySelector('.bdc-mk').checked);
      else showSet();
    };
    if (showSettings) showSet();
    document.body.appendChild(box);
  }

  function footerLink() {
    var fp = document.querySelector('.fineprint') || document.querySelector('.site-footer');
    if (!fp || fp.querySelector('.bdc-open')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'bdc-open'; b.textContent = L.cs;
    b.onclick = function () { open(true); };
    fp.appendChild(b);
  }

  function start() {
    footerLink();
    var c = read();
    if (c) fire(c); else open(false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.bdCookieSettings = function () { open(true); };
})();
