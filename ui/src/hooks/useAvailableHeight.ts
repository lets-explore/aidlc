import { useEffect, useState, type RefObject } from 'react';

function getBottomReserve(element: Element): number {
  const style = window.getComputedStyle(element);
  return (parseFloat(style.paddingBottom) || 0) + (parseFloat(style.borderBottomWidth) || 0);
}

// Measures real available height instead of guessing with fragile vh/rem CSS arithmetic,
// so the element fills exactly what's left below it without causing a page-level scrollbar.
export function useAvailableHeight(ref: RefObject<HTMLElement | null>, bottomOffsetPx = 16): number | undefined {
  const [height, setHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const recalculate = () => {
      const top = element.getBoundingClientRect().top;

      // Prefer the real scroll-boundary ancestor (.dashboard-main) so intermediate paddings
      // are measured exactly rather than approximated, eliminating residual page scroll.
      const scrollContainer = element.closest<HTMLElement>('.dashboard-main');
      if (scrollContainer) {
        const containerRect = scrollContainer.getBoundingClientRect();
        let reserved = getBottomReserve(scrollContainer);

        let ancestor = element.parentElement;
        while (ancestor && ancestor !== scrollContainer) {
          reserved += getBottomReserve(ancestor);
          ancestor = ancestor.parentElement;
        }

        // Small buffer absorbs subpixel rounding between getBoundingClientRect (float) and CSS layout.
        const nextHeight = containerRect.bottom - reserved - top - 1;
        setHeight(nextHeight > 0 ? nextHeight : 0);
        return;
      }

      const nextHeight = window.innerHeight - top - bottomOffsetPx;
      setHeight(nextHeight > 0 ? nextHeight : 0);
    };

    recalculate();

    window.addEventListener('resize', recalculate);
    const resizeObserver = new ResizeObserver(recalculate);
    resizeObserver.observe(document.body);

    return () => {
      window.removeEventListener('resize', recalculate);
      resizeObserver.disconnect();
    };
  }, [ref, bottomOffsetPx]);

  return height;
}
