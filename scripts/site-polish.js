(function () {
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('#work .work-grid .project-name-div').forEach(function (box) {
        if (box.querySelector('.mk-view')) return;
        var tag = document.createElement('span');
        tag.className = 'mk-view';
        tag.textContent = 'View case study';
        box.appendChild(tag);
    });

    var profileToggle = document.querySelector('.mk-profile-toggle');
    var profile = document.getElementById('mk-profile');
    if (profileToggle && profile) {
        profile.removeAttribute('hidden');
        profileToggle.addEventListener('click', function () {
            var open = profile.classList.toggle('is-open');
            profileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            profileToggle.querySelector('.mk-profile-label').textContent = open ? 'Show less' : 'My professional profile';
            if (open) {
                setTimeout(function () {
                    var top = profile.getBoundingClientRect().top;
                    if (top > window.innerHeight * 0.6) profile.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 250);
            }
        });
    }

    document.querySelectorAll('.mk-copy').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var value = btn.getAttribute('data-copy') || '';
            if (!navigator.clipboard) return;
            navigator.clipboard.writeText(value).then(function () {
                btn.classList.add('is-copied');
                setTimeout(function () { btn.classList.remove('is-copied'); }, 1600);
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
