import { useEffect, useState } from 'react';

export default function useQueryState(key, initial = '') {
  const get = () => new URLSearchParams(window.location.search).get(key) || initial;
  const [value, setValue] = useState(get);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    if (value) sp.set(key, value);
    else sp.delete(key);
    const newUrl = `${window.location.pathname}?${sp.toString()}${window.location.hash}`;
    window.history.replaceState({}, '', newUrl);
  }, [key, value]);

  return [value, setValue];
}
