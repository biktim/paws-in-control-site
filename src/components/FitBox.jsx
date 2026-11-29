import React, { useLayoutEffect, useRef } from 'react';

// Fixed-size box: the text fits the same box in every language; only the font size changes.
// The box size comes from CSS (width/height); the largest size between max and min that fits is chosen.
const FitBox = ({ max = 16, min = 8, as: Tag = 'div', className = '', line = false, children, ...rest }) => {
  const box = useRef(null);
  const key = typeof children === 'string' ? children : JSON.stringify(children);
  useLayoutEffect(() => {
    const el = box.current; if (!el) return undefined;
    const inner = el.firstElementChild;
    const run = () => {
      const cs = getComputedStyle(el);
      const aw = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const ah = el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      if (aw <= 0 || ah <= 0) return;
      const ok = (fs) => { inner.style.fontSize = fs + 'px'; return inner.scrollWidth <= aw + 0.5 && inner.offsetHeight <= ah + 0.5; };
      let best = min;
      if (ok(max)) best = max;
      else { let lo = min; let hi = max; for (let i = 0; i < 8; i++) { const mid = (lo + hi) / 2; if (ok(mid)) { best = mid; lo = mid; } else hi = mid; } }
      inner.style.fontSize = best.toFixed(2) + 'px';
    };
    run();
    const ro = new ResizeObserver(run); ro.observe(el);
    return () => ro.disconnect();
  }, [max, min, key]);
  return (
    <Tag ref={box} className={`fbox${line ? ' line' : ''} ${className}`} {...rest}>
      <span className="fit-in">{children}</span>
    </Tag>
  );
};

export default FitBox;
