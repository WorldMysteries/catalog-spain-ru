import { useEffect } from "react";

declare global {
  interface Window {
    initEdition?: () => void;
  }
}

export default function App() {
  useEffect(() => {
    window.initEdition?.();
  }, []);

  return null;
}