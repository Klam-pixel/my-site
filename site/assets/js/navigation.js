document.querySelectorAll("nav.content-block-navigation").forEach((navigation) => {
	const openButton = navigation.querySelector(".content-block-navigation__responsive-container-open");
	const panel = navigation.querySelector(".content-block-navigation__responsive-container");
	const closeButton = navigation.querySelector(".content-block-navigation__responsive-container-close");
	if (!openButton || !panel || !closeButton) return;

	const desktop = window.matchMedia("(min-width: 600px)");
	const inertSiblings = [];
	const isOpen = () => panel.classList.contains("is-menu-open");
	const focusable = () => Array.from(panel.querySelectorAll(
		'a[href], button:not([disabled]), [tabindex]:not([tabindex^="-"])'
	)).filter((element) => element.getClientRects().length);

	// Keep the rest of the page out of the focus and accessibility trees
	// while the mobile navigation is presented as a modal.
	const makeBackgroundInert = () => {
		for (let node = panel; node.parentElement; node = node.parentElement) {
			for (const sibling of node.parentElement.children) {
				if (sibling === node || sibling.inert) continue;
				sibling.inert = true;
				inertSiblings.push(sibling);
			}
			if (node.parentElement === document.body) break;
		}
	};
	const restoreBackground = () => {
		for (const sibling of inertSiblings.splice(0)) sibling.inert = false;
	};
	const close = (returnFocus = true) => {
		if (!isOpen()) return;
		const shouldMoveFocus = panel.contains(document.activeElement);
		panel.classList.remove("is-menu-open", "is-menu-closing");
		document.documentElement.classList.remove("has-modal-open");
		openButton.setAttribute("aria-expanded", "false");
		panel.removeAttribute("role");
		panel.removeAttribute("aria-modal");
		panel.removeAttribute("aria-label");
		restoreBackground();

		if (returnFocus && !desktop.matches) openButton.focus();
		else if (shouldMoveFocus && desktop.matches) {
			panel.querySelector("a[href]")?.focus();
		}
	};
	const open = () => {
		if (desktop.matches || isOpen()) return;
		panel.classList.add("is-menu-open");
		document.documentElement.classList.add("has-modal-open");
		openButton.setAttribute("aria-expanded", "true");
		panel.setAttribute("role", "dialog");
		panel.setAttribute("aria-modal", "true");
		panel.setAttribute("aria-label", "Menu");
		closeButton.focus();
		makeBackgroundInert();
	};

	openButton.addEventListener("click", open);
	closeButton.addEventListener("click", () => close());
	panel.addEventListener("click", (event) => {
		if (event.target === panel) close();
	});
	panel.addEventListener("keydown", (event) => {
		if (!isOpen()) return;
		if (event.key === "Escape") {
			event.preventDefault();
			close();
			return;
		}
		if (event.key !== "Tab") return;
		const items = focusable();
		if (!items.length) return;
		const first = items[0], last = items[items.length - 1];
		if (event.shiftKey && document.activeElement === first) {
			event.preventDefault();
			last.focus();
		} else if (!event.shiftKey && document.activeElement === last) {
			event.preventDefault();
			first.focus();
		}
	});
	desktop.addEventListener("change", (event) => {
		if (event.matches) close(false);
	});
	navigation.classList.add("has-responsive-menu");
});
