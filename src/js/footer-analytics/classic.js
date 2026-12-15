document.addEventListener('click', function (event) {
    const link = event.target.closest('#footer a');

    if (!link || typeof gtag !== 'function') {
        return;
    }

    let footerSection = 'Other';

    const section = link.closest('.footer-links > div');
    const heading = section?.querySelector('h3');

    if (heading) {
        footerSection = heading.textContent.trim();
    } else if (link.closest('.footer-site-links')) {
        footerSection = 'Footer site links';
    } else if (link.closest('.footer-logo')) {
        footerSection = 'Footer logo';
    }

    const linkText =
        link.textContent.replace(/\s+/g, ' ').trim() ||
        link.querySelector('img')?.alt ||
        '';

    gtag('event', 'footer_link_click', {
        footer_section: footerSection,
        link_text: linkText,
        link_url: link.href
    });
});