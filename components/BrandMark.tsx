export function BrandMark({
  className = "h-10 w-10",
  animated = false,
  compact = false,
}: {
  className?: string;
  animated?: boolean;
  compact?: boolean;
}) {
  const gradId = animated ? "swasthikGoldSplash" : "swasthikGoldNav";

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="38%" stopColor="#F3D06B" />
          <stop offset="76%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9E7416" />
        </linearGradient>
      </defs>

      {/* Outer open crescent arch framing the crest */}
      <path
        d="M27 94 A45 45 0 1 1 93 94"
        pathLength="1"
        stroke={`url(#${gradId})`}
        strokeWidth={animated ? "2.6" : "3"}
        strokeLinecap="round"
        className={animated ? "splash-draw-arch" : undefined}
      />

      {/* Fine inner halo arc */}
      <path
        d="M35 90 A38 38 0 1 1 85 90"
        pathLength="1"
        stroke={`url(#${gradId})`}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.55"
        className={animated ? "splash-draw-inner" : undefined}
      />

      {/* Delicate flanking strokes only when not inside a circular seal */}
      {!compact && (
        <g
          stroke={`url(#${gradId})`}
          strokeLinecap="round"
          className={animated ? "splash-fade-ornament" : undefined}
        >
          <line x1="7" y1="60" x2="18" y2="60" strokeWidth="1.8" />
          <line x1="102" y1="60" x2="113" y2="60" strokeWidth="1.8" />
        </g>
      )}

      {/* Graceful calligraphic Lord Ganesh silhouette */}
      <g
        stroke={`url(#${gradId})`}
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(60 68) scale(0.96) translate(-60 -61)"
      >
        {/* Royal tiered mukut (crown) */}
        <path
          d="M49 41 C52 29, 68 29, 71 41"
          pathLength="1"
          strokeWidth="2.4"
          className={animated ? "splash-draw-detail" : undefined}
        />
        <path
          d="M53.5 33 C56 24.5, 64 24.5, 66.5 33"
          pathLength="1"
          strokeWidth="2"
          className={animated ? "splash-draw-detail" : undefined}
        />
        <circle
          cx="60"
          cy="23"
          r="2.1"
          fill={`url(#${gradId})`}
          stroke="none"
          className={animated ? "splash-fade-ornament" : undefined}
        />

        {/* Broad graceful ears */}
        <path
          d="M48 48 C34 44, 26 56, 31 70 C34 79, 43 81, 48 75"
          pathLength="1"
          strokeWidth="2.6"
          className={animated ? "splash-draw-crest" : undefined}
        />
        <path
          d="M46 54 C38 51.5, 34 59, 36.5 67.5 C38 72.5, 42.5 74, 46 71"
          pathLength="1"
          strokeWidth="1.25"
          opacity="0.72"
          className={animated ? "splash-draw-detail" : undefined}
        />
        <path
          d="M72 48 C86 44, 94 56, 89 70 C86 79, 77 81, 72 75"
          pathLength="1"
          strokeWidth="2.6"
          className={animated ? "splash-draw-crest" : undefined}
        />
        <path
          d="M74 54 C82 51.5, 86 59, 83.5 67.5 C82 72.5, 77.5 74, 74 71"
          pathLength="1"
          strokeWidth="1.25"
          opacity="0.72"
          className={animated ? "splash-draw-detail" : undefined}
        />

        {/* Forehead curve */}
        <path
          d="M48 49 C50 40, 70 40, 72 49"
          pathLength="1"
          strokeWidth="2.4"
          className={animated ? "splash-draw-crest" : undefined}
        />

        {/* Sculpted flowing trunk curving gently right & curling up */}
        <path
          d="M52 57 C50.5 66, 52.5 75, 56 83 C59.5 91, 66 96, 73 93 C78 91, 79 84.5, 74.5 82 C71 80, 67.5 83, 69 86.5"
          pathLength="1"
          strokeWidth="3.2"
          className={animated ? "splash-draw-crest" : undefined}
        />
        <path
          d="M68 57 C69 65, 67 72, 63 78.5 C61 82, 61.5 86, 65 88"
          pathLength="1"
          strokeWidth="1.8"
          className={animated ? "splash-draw-detail" : undefined}
        />

        {/* Serene curved eyes */}
        <path
          d="M50 56 Q53.5 53 57 56"
          pathLength="1"
          strokeWidth="1.6"
          className={animated ? "splash-draw-detail" : undefined}
        />
        <path
          d="M63 56 Q66.5 53 70 56"
          pathLength="1"
          strokeWidth="1.6"
          className={animated ? "splash-draw-detail" : undefined}
        />

        {/* Vibhuti lines */}
        <path
          d="M54 47.5 Q60 50.5 66 47.5"
          pathLength="1"
          strokeWidth="1.2"
          opacity="0.88"
          className={animated ? "splash-draw-detail" : undefined}
        />

        {/* Single curved tusk (Ekadanta) */}
        <path
          d="M52.5 71.5 C48.5 75.5, 44.5 76.5, 42 76 C45.5 79, 50.5 78.5, 54 74.5 Z"
          fill={`url(#${gradId})`}
          stroke="none"
          className={animated ? "splash-fade-ornament" : undefined}
        />

        {/* Vermilion tilak accent */}
        <g className={animated ? "splash-fade-tilak" : undefined}>
          <line
            x1="60"
            y1="41.8"
            x2="60"
            y2="46.4"
            stroke="#E4572E"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <circle cx="60" cy="49.5" r="1.45" fill="#E4572E" stroke="none" />
        </g>
      </g>

      {/* Bottom lotus accent dots */}
      <g
        fill={`url(#${gradId})`}
        className={animated ? "splash-fade-ornament" : undefined}
      >
        <circle cx="60" cy="105" r="1.9" />
        <circle cx="52.5" cy="103.5" r="1.1" opacity="0.7" />
        <circle cx="67.5" cy="103.5" r="1.1" opacity="0.7" />
      </g>
    </svg>
  );
}
