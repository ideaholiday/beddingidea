export default function Logo({ size = 32, text = true }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="rounded-md bg-brand-600 text-white flex items-center justify-center"
        style={{ width: size, height: size }}
        aria-label="Idea Holiday"
      >
        <svg width={size * 0.7} height={size * 0.7} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 4h3v16H6zM15 4h3v16h-3z" fill="currentColor"/>
        </svg>
      </div>
      {text && <span className="font-semibold">Idea Holiday Pvt Ltd</span>}
    </div>
  );
}


