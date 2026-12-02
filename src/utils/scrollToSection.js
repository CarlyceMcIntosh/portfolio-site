export function scrollToSectionById(id, { behavior = 'smooth' } = {}) {
  if (!id) return false;

  const element = document.getElementById(id);
  if (!element) return false;

  const rootStyles = getComputedStyle(document.documentElement);
  const navbarHeightVar = rootStyles.getPropertyValue('--navbar-height').trim() || '4.5rem';
  const rootFontSize = parseFloat(rootStyles.fontSize) || 16;
  const navbarHeight = navbarHeightVar.endsWith('rem')
    ? parseFloat(navbarHeightVar) * rootFontSize
    : parseFloat(navbarHeightVar) || 72;

  const elementPosition = element.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.scrollY - navbarHeight;

  window.scrollTo({
    top: offsetPosition,
    behavior,
  });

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