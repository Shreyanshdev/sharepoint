// Allow side-effect CSS imports (e.g. `import '../../shared/styles/tailwind.css'`) in TS.
declare module '*.css';
declare module '*.jpg' {
  const url: string;
  export default url;
}
