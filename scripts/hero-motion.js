(function () {
    var hero = document.querySelector('.mk-hero');
    var title = hero && hero.querySelector('.mk-hero-title');
    if (!hero || !title || typeof gsap === 'undefined') return;

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var main = document.getElementById('hen3');
    var heroRoot = main && main.querySelector('.hero');
    var pills = heroRoot ? heroRoot.querySelectorAll('.hero-pill') : [];
    var auroras = heroRoot ? heroRoot.querySelectorAll('.mk-aurora') : [];

    var text = title.textContent.replace(/\s+/g, ' ').trim();
    title.setAttribute('aria-label', text);
    title.textContent = '';
    text.split(' ').forEach(function (word, index, words) {
        var wrap = document.createElement('span');
        wrap.className = 'mk-word';
        wrap.setAttribute('aria-hidden', 'true');
        Array.prototype.forEach.call(word, function (char) {
            var span = document.createElement('span');
            span.className = 'mk-char';
            span.textContent = char;
            wrap.appendChild(span);
        });
        title.appendChild(wrap);
        if (index < words.length - 1) title.appendChild(document.createTextNode(' '));
    });

    var chars = title.querySelectorAll('.mk-char');
    var greet = hero.querySelector('.mk-hero-greet');
    var copy = hero.querySelector('.mk-hero-text');

    if (heroRoot) heroRoot.classList.add('mk-hero-pending');

    if (reduceMotion) {
        hero.classList.add('mk-ready');
        if (heroRoot) {
            heroRoot.classList.remove('mk-hero-pending');
            heroRoot.classList.add('mk-hero-live');
        }
        return;
    }

    var tl = gsap.timeline({ defaults: { ease: 'power3.out' }, paused: true });
    tl.add(function () { if (heroRoot) heroRoot.classList.add('mk-hero-live'); }, 0);
    tl.to(greet, { opacity: 1, y: 0, duration: 0.8 }, 0.1);
    tl.to(chars, { y: 0, duration: 1.1, stagger: 0.04, ease: 'power4.out' }, 0.3);
    tl.to(copy, { opacity: 1, y: 0, duration: 0.9 }, 0.9);
    tl.to(pills, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, clearProps: 'opacity,transform' }, 1.1);
    tl.add(function () {
        hero.classList.add('mk-ready');
        if (heroRoot) heroRoot.classList.remove('mk-hero-pending');
    });

    var glass = document.getElementById('glass');
    var started = false;
    var startedAt = Date.now();
    function startIntro() {
        if (started) return;
        started = true;
        tl.play(0);
    }
    function glassGone() {
        if (!glass) return true;
        var cs = getComputedStyle(glass);
        return cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.05;
    }
    (function waitForGlass() {
        if (glassGone() || Date.now() - startedAt > 6500) {
            setTimeout(startIntro, 150);
            return;
        }
        setTimeout(waitForGlass, 100);
    })();

    if (!finePointer || !heroRoot || !auroras.length) return;

    var setters = Array.prototype.map.call(auroras, function (el, i) {
        return {
            x: gsap.quickTo(el, 'x', { duration: 1.4, ease: 'power2.out' }),
            y: gsap.quickTo(el, 'y', { duration: 1.4, ease: 'power2.out' }),
            depth: i === 0 ? 40 : 70
        };
    });
    var charSetters = Array.prototype.map.call(chars, function (el) {
        return { el: el, y: gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power2.out' }) };
    });

    heroRoot.addEventListener('pointermove', function (e) {
        var rect = heroRoot.getBoundingClientRect();
        var nx = (e.clientX - rect.left) / rect.width - 0.5;
        var ny = (e.clientY - rect.top) / rect.height - 0.5;
        setters.forEach(function (s) { s.x(nx * s.depth); s.y(ny * s.depth); });
        if (tl.progress() < 1) return;
        charSetters.forEach(function (s) {
            var b = s.el.getBoundingClientRect();
            var d = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2));
            s.y(-Math.max(0, 1 - d / 220) * 10);
        });
    });
    heroRoot.addEventListener('pointerleave', function () {
        setters.forEach(function (s) { s.x(0); s.y(0); });
        charSetters.forEach(function (s) { s.y(0); });
    });
})();
