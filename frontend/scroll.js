if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      if (!isIntersecting) target.classList.remove("is-scroll-visible");
      else if (intersectionRatio >= 0.12) target.classList.add("is-scroll-visible");
    }
  }, { threshold: [0, 0.12] });

  document.querySelectorAll("[data-scroll-reveal]").forEach((element) => reveal.observe(element));

  const watchCards = new MutationObserver((changes) => {
    for (const { addedNodes, removedNodes } of changes) {
      for (const node of removedNodes) {
        if (node instanceof Element && !node.isConnected) reveal.unobserve(node);
      }
      for (const node of addedNodes) {
        if (node instanceof Element && node.hasAttribute("data-scroll-reveal")) reveal.observe(node);
      }
    }
  });
  document.querySelectorAll("#pots, #harvest-pots").forEach((list) => watchCards.observe(list, { childList: true }));
}

const page = document.documentElement;
const sections = [...document.querySelectorAll(".scroll-section")];
const heading = document.querySelector(".scroll-heading");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let lastWheel = 0;
let lastDirection = 0;
let handledGesture = false;
let frame = 0;
let destination = 0;

function stopScroll() {
  cancelAnimationFrame(frame);
  frame = 0;
  page.classList.remove("is-wheel-scrolling");
}

function scrollToSection(top) {
  stopScroll();
  destination = top;
  page.classList.add("is-wheel-scrolling");
  if (motion.matches) {
    window.scrollTo({ top, behavior: "instant" });
    stopScroll();
    return;
  }

  const start = window.scrollY;
  const startedAt = performance.now();
  const duration = Math.min(560, 290 + Math.abs(top - start) * 0.25);
  function step(time) {
    const progress = Math.min(1, (time - startedAt) / duration);
    const eased = progress * progress * (3 - 2 * progress);
    window.scrollTo({ top: start + (top - start) * eased, behavior: "instant" });
    if (progress < 1) frame = requestAnimationFrame(step);
    else stopScroll();
  }
  frame = requestAnimationFrame(step);
}

function handleSectionWheel(event) {
  const { deltaMode, deltaX, deltaY } = event;
  if (!event.cancelable || event.ctrlKey || Math.abs(deltaY) <= Math.abs(deltaX) ||
      document.activeElement?.matches('input:is([type="text"],[type="number"],:not([type])),textarea')) return;

  const now = performance.now();
  const direction = Math.sign(deltaY);
  const sameDirection = direction === lastDirection;
  if (now - lastWheel > 140 || !sameDirection) handledGesture = false;
  lastWheel = now;
  lastDirection = direction;
  if (handledGesture || (frame && sameDirection)) {
    event.preventDefault();
    return;
  }

  const actualY = window.scrollY;
  const y = frame ? destination : actualY;
  const height = page.clientHeight;
  const scrollPadding = getComputedStyle(page);
  const topInset = parseFloat(scrollPadding.scrollPaddingBlockStart) || 0;
  const bottomInset = parseFloat(scrollPadding.scrollPaddingBlockEnd) || 0;
  const max = page.scrollHeight - height;
  const snapStart = (top) => Math.max(0, Math.min(max, Math.round(actualY + top - topInset)));
  const positions = sections.map((section) => {
    const rect = section.getBoundingClientRect();
    const start = snapStart(rect.top);
    const end = Math.max(start, Math.min(max, Math.round(actualY + rect.bottom - height + bottomInset)));
    return { start, end };
  });
  const current = positions.findLast(({ start }) => start <= y + 2);
  if (!current) return;

  const wheelUnit = deltaMode === 1 ? 16 : deltaMode === 2 ? height : 1;
  const nextY = y + deltaY * wheelUnit;
  const headingStop = heading ? snapStart(heading.getBoundingClientRect().top) : 0;
  const lowerEdge = direction < 0 && headingStop < y - 2
    ? Math.max(current.start, headingStop)
    : current.start;
  let target;
  if (direction > 0 && y < current.end - 2) {
    if (!frame && nextY <= current.end) return;
    target = Math.min(nextY, current.end);
  } else if (direction < 0 && current.end > current.start && y > current.start + 2) {
    if (!frame && nextY >= lowerEdge) return;
    target = Math.max(nextY, lowerEdge);
  } else {
    const next = direction > 0 ? positions.find(({ start }) => start > y + 2)
      : positions.findLast(({ start }) => start < y - 2);
    target = next?.start;
  }

  if (target === undefined) {
    if (frame) event.preventDefault();
    return;
  }
  if (direction < 0 && target < headingStop && headingStop < y - 2) target = headingStop;
  event.preventDefault();
  handledGesture = true;
  scrollToSection(target);
}

if (!page.classList.contains("landing-scroll")) {
  window.addEventListener("pointerdown", stopScroll, { passive: true });
  window.addEventListener("wheel", handleSectionWheel, { passive: false });
}
