import { useEffect, useState } from "react";

export function useLocaleStorageState(key, initialValue) {
  const [value, setValue] = useState(function () {
    const storedMovie = localStorage.getItem(key);
    return JSON.parse(storedMovie) || initialValue;
  });

  useEffect(
    function () {
      localStorage.setItem(key, JSON.stringify(value));
    },
    [value,key]
  );

  return [value, setValue];
}
