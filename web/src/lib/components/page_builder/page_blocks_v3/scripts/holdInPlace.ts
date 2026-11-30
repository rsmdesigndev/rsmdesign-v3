const stopHolds = new Map<HTMLElement | Window, () => void>();

// pin holds element there until the reader's input; without it, only layout shifts are undone
export function holdInPlace(
	element: Element,
	pin?: number | ((top: number) => number),
	{ scroller = window, onScroll }: { scroller?: HTMLElement | Window; onScroll?: () => void } = {}
): () => void {
	stopHolds.get(scroller)?.();

	const scrolled = () => (scroller instanceof HTMLElement ? scroller.scrollTop : scroller.scrollY);
	const topOf = () => element.getBoundingClientRect().top - (scroller instanceof HTMLElement ? scroller.getBoundingClientRect().top : 0);
	const anchoring = scroller instanceof HTMLElement ? scroller : document.documentElement;
	let contentTop = topOf() + scrolled();
	let end: number | undefined;
	const input = new AbortController();
	let frame: number;

	function step(now: number) {
		if (!element.isConnected) {
			stop();
			return;
		}

		end ??= now + 450; // from the first frame, when transitions start; add buffer for the 0.3–0.4s transitions + margin of error
		const top = topOf();
		const drift = pin === undefined ? top + scrolled() - contentTop : top - (typeof pin === "number" ? pin : pin(top));
		if (Math.abs(drift) >= 0.5) {
			scroller.scrollBy(0, drift);
			contentTop += drift;
			onScroll?.();
		}
		if (now > end) stop(); // after correcting, so the last frame still corrects
		else frame = requestAnimationFrame(step);
	}

	function stop() {
		cancelAnimationFrame(frame);
		input.abort();
		anchoring.style.removeProperty("overflow-anchor");
		if (stopHolds.get(scroller) === stop) stopHolds.delete(scroller);
	}

	if (pin !== undefined) {
		anchoring.style.overflowAnchor = "none"; // scroll anchoring would nudge a pinned element
		for (const type of ["wheel", "pointerdown", "keydown"]) {
			window.addEventListener(type, stop, { passive: true, signal: input.signal });
		}
	}

	stopHolds.set(scroller, stop);
	frame = requestAnimationFrame(step);
	return stop;
}