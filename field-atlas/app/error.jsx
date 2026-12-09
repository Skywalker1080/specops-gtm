'use client';
export default function ErrorPage({reset}){
  return <main><h1>Worksites couldn’t load</h1><p>Check your connection and try again.</p><button onClick={reset}>Retry</button></main>;
}
