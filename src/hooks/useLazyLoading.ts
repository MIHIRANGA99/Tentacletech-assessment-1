import { useEffect } from "react";

export function useLazyLoading(callback: () => void, isLoading: boolean) {
  useEffect(() => {
    const handleScroll = () => {
      if (
        Math.ceil(window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight &&
        !isLoading
      ) {
        callback();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [callback, isLoading]);
}

export default useLazyLoading;