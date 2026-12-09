export default function AtlasTabs({active}) {
  return <nav className="atlas-tabs" aria-label="Atlas views">
    <a href="/" aria-current={active==='map'?'page':undefined}>Worksite map</a>
    <a href="/progress" aria-current={active==='progress'?'page':undefined}>Lead progress</a>
    <a href="/nearby" aria-current={active==='nearby'?'page':undefined}>Nearby leads</a>
  </nav>;
}
