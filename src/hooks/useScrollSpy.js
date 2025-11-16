import { useEffect, useState } from 'react';

export default function useScrollSpy(
  ids = [],
  options = { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
) {
  const [activeId, setActiveId] = useState(ids[0] || null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActiveId(e.target.id);
      });
    }, options);

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}
