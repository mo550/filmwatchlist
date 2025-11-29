import { useEffect } from "react";

export function useKey(key, action) {
    useEffect(() => {
      function calback(e) {
        if (e.key.toLowerCase() === key.toLowerCase()) {
          action();
        }
      }
  
      document.addEventListener("keydown", calback);
      return () => {
        document.removeEventListener("keydown", calback);
      };
    }, [key, action]);
}