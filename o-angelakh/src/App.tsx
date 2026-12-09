// The edition itself is static; this entry point loads its shared vanilla script.
export default function App() {
  const script = document.createElement("script");
  script.src = "./assets/edition.js";
  script.defer = true;
  document.head.appendChild(script);
}