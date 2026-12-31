import { useLayoutEffect, useRef } from 'react';
import { mount } from '../maker/maker';

/** Where the scene starts, and the moment shown to people who have turned animations off. */
const START = 1.2;
const STILL = 7.45;

/** Somebody with six busy arms who keeps getting "one last change". Moves only while it can be seen. */
export default function Maker() {
  const ref = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const svg = ref.current!;
    const maker = mount(svg);
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const watch = new IntersectionObserver((seen) => (seen[seen.length - 1].isIntersecting ? maker.play() : maker.stop()));
    const start = () => {
      watch.disconnect();
      maker.stop();
      maker.seek(calm.matches ? STILL : START);
      if (!calm.matches) watch.observe(svg);
    };
    start();
    calm.addEventListener('change', start);
    return () => {
      calm.removeEventListener('change', start);
      watch.disconnect();
      maker.stop();
    };
  }, []);

  return <svg ref={ref} className="scene" viewBox="0 0 760 600" aria-hidden />;
}
