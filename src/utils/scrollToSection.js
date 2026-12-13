export function scrollToSectionById(id, { behavior = 'smooth' } = {}) {
  if (!id) return false;

  const element = document.getElementById(id);
  if (!element) return false;

  // Honors per-element scroll-margin (e.g. GIS cards use scroll-mt-28).
  element.scrollIntoView({ behavior, block: 'start' });

  return true;
}

export function scrollToLocationHash(hash, options) {
  const id = hash?.replace(/^#/, '');
  if (!id) return false;
  return scrollToSectionById(id, options);
}

/** Retry until the target exists (e.g. featured projects still mounting). */
export function scrollToSectionByIdWhenReady(id, options = {}) {
  const { maxAttempts = 30, behavior = 'smooth' } = options;
  let attempt = 0;

  const tryScroll = () => {
    if (scrollToSectionById(id, { behavior: attempt === 0 ? behavior : 'auto' })) {
      return;
    }
    attempt += 1;
    if (attempt < maxAttempts) {
      requestAnimationFrame(tryScroll);
    }
  };

  tryScroll();
}