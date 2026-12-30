(function () {
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('.work-grid .project-name-top').forEach(function (top) {
        if (top.querySelector('.mk-view')) return;
        var tag = document.createElement('span');
        tag.className = 'mk-view';
        tag.textContent = 'View case study';
        top.appendChild(tag);
    });

    document.querySelectorAll('.mk-copy').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var value = btn.getAttribute('data-copy') || '';
            if (!navigator.clipboard) return;
            navigator.clipboard.writeText(value).then(function () {
                var label = btn.textContent;
                btn.textContent = 'Copied';
                btn.classList.add('is-copied');
                setTimeout(function () { btn.textContent = label; btn.classList.remove('is-copied'); }, 1600);
            });
        });
    });

    if (reduceMotion || !('IntersectionObserver' in window)) return;

    var targets = document.querySelectorAll(
        '.about-heading, .about-text, .mk-domains, .about-button, .section-heading, .section-subheading, .work-grid .project-card, .testimonial-container, .contact-heading, .contact-send-btn, .contact-cards-row, .contact-socials-row'
    );
    targets.forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        el.classList.add('mk-reveal');
    });
    var groups = {};
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            var parent = el.parentElement;
            var key = parent ? (parent.dataset.mkGroup || (parent.dataset.mkGroup = String(Math.random()))) : '';
            var count = groups[key] = (groups[key] || 0) + 1;
            el.style.transitionDelay = Math.min((count - 1) * 0.08, 0.4) + 's';
            el.classList.add('is-in');
            io.unobserve(el);
        });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    document.querySelectorAll('.mk-reveal').forEach(function (el) { io.observe(el); });
})();
