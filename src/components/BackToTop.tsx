export function BackToTop() {
  return (
    <div className="back-to-top-wrap">
      <a href="#top" className="back-to-top">
        <svg
          className="back-to-top-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="12" y1="19" x2="12" y2="5" />
          <polyline points="5 12 12 5 19 12" />
        </svg>
        <span>back to top</span>
      </a>
    </div>
  );
}
