/** A 20x14 flag beside a language: decorative, the name carries the meaning. */
export function Flag({ code }: { code: string }) {
  if (code !== "en" && code !== "it") return null;
  return (
    <svg aria-hidden="true" width="20" height="14" viewBox="0 0 20 14" className="flex-none rounded-2">
      {code === "it" ? (
        <>
          <rect width="20" height="14" fill="#fff" />
          <rect width="7" height="14" fill="#009246" />
          <rect x="13" width="7" height="14" fill="#CE2B37" />
        </>
      ) : (
        <>
          <rect width="20" height="14" fill="#012169" />
          <path d="M0 0L20 14M20 0L0 14" stroke="#fff" strokeWidth="3" />
          <path d="M0 0L20 14M20 0L0 14" stroke="#C8102E" strokeWidth="1.4" />
          <path d="M10 0V14M0 7H20" stroke="#fff" strokeWidth="4.6" />
          <path d="M10 0V14M0 7H20" stroke="#C8102E" strokeWidth="2.6" />
        </>
      )}
    </svg>
  );
}
