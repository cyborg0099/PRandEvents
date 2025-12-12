// Make any 'Clients' navigation items non-interactive across the site
// This replaces anchors that target "clients.html" with inert <span> elements
// so the label remains visible but is not focusable or clickable.
document.addEventListener('DOMContentLoaded', function () {
	try {
		const clientAnchors = document.querySelectorAll('a[href$="clients.html"]');
		clientAnchors.forEach(function (a) {
			// Create a non-interactive span that preserves the original HTML
			const span = document.createElement('span');
			// Preserve classes (so .active can be kept) and add nav-disabled
			const originalClasses = a.getAttribute('class');
			span.className = (originalClasses ? originalClasses + ' ' : '') + 'nav-disabled';
			span.setAttribute('aria-disabled', 'true');
			// If this was the active page, retain semantic hint
			if (a.classList.contains('active')) {
				span.classList.add('active');
				span.setAttribute('aria-current', 'page');
			}
			// Preserve inner content (icons + text)
			span.innerHTML = a.innerHTML;
			// Replace the anchor in the DOM
			a.replaceWith(span);
		});
	} catch (err) {
		// Fail quietly — this script is non-critical
		// eslint-disable-next-line no-console
		console && console.warn && console.warn('Clients-disable script error:', err);
	}
});
