'use strict';
(function () {
  // Mobile nav
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  // Back to top
  var topBtn = document.getElementById('backTop');
  if (topBtn) {
    window.addEventListener('scroll', function () {
      topBtn.classList.toggle('show', window.scrollY > 600);
    });
    topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }
  // Books / papers filter (class chips + search)
  var grid = document.getElementById('filterGrid');
  if (grid) {
    var cards = Array.prototype.slice.call(grid.children);
    var search = document.getElementById('filterSearch');
    var empty = document.getElementById('filterEmpty');
    var activeClass = '0';
    function apply() {
      var q = search ? search.value.trim().toLowerCase() : '';
      var shown = 0;
      cards.forEach(function (card) {
        var okClass = activeClass === '0' || card.getAttribute('data-class') === activeClass;
        var okSearch = !q || (card.getAttribute('data-search') || '').indexOf(q) !== -1;
        var show = okClass && okSearch;
        card.hidden = !show;
        if (show) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    }
    document.querySelectorAll('[data-filter-class]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-filter-class]').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        activeClass = btn.getAttribute('data-filter-class');
        apply();
      });
    });
    if (search) search.addEventListener('input', apply);
    var clear = document.getElementById('filterClear');
    if (clear) clear.addEventListener('click', function () {
      if (search) search.value = '';
      activeClass = '0';
      document.querySelectorAll('[data-filter-class]').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-filter-class') === '0');
      });
      apply();
    });
  }
  // AI Tutor chat
  var form = document.getElementById('tutorForm');
  if (form) {
    var box = document.getElementById('chatBox');
    var input = document.getElementById('tutorInput');
    var send = document.getElementById('tutorSend');
    var cls = document.getElementById('tutorClass');
    function addMsg(text, kind, label) {
      var div = document.createElement('div');
      div.className = 'chat-msg ' + kind;
      if (label) { var b = document.createElement('b'); b.textContent = label; div.appendChild(b); }
      var p = document.createElement('p');
      p.textContent = text;
      div.appendChild(p);
      box.appendChild(div);
      box.scrollTop = box.scrollHeight;
      return div;
    }
    function ask(question) {
      addMsg(question, 'user');
      send.disabled = true;
      var thinking = addMsg('Thinking...', 'ai', 'SCHOLIX Tutor');
      fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: question, class_level: cls && cls.value ? Number(cls.value) : 0 })
      }).then(function (r) { return r.json(); }).then(function (data) {
        thinking.remove();
        if (data.answer) addMsg(data.answer, 'ai', 'SCHOLIX Tutor');
        else addMsg(data.error || 'AI cannot answer right now. Please try again.', 'error', 'SCHOLIX Tutor');
      }).catch(function () {
        thinking.remove();
        addMsg('Network problem. Please check your internet and try again.', 'error', 'SCHOLIX Tutor');
      }).finally(function () { send.disabled = false; input.focus(); });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (!q) return;
      input.value = '';
      ask(q);
    });
    document.querySelectorAll('.tutor-suggest').forEach(function (btn) {
      btn.addEventListener('click', function () { ask(btn.getAttribute('data-q')); });
    });
  }
  // Contact form -> WhatsApp
  var contact = document.getElementById('contactForm');
  if (contact) {
    contact.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('c-name').value.trim();
      var subject = document.getElementById('c-sub').value;
      var msg = document.getElementById('c-msg').value.trim();
      var text = 'Assalam-o-Alaikum, I am ' + name + '.\nSubject: ' + subject + '\n' + msg;
      window.open('https://wa.me/923706391618?text=' + encodeURIComponent(text), '_blank');
    });
  }
})();
