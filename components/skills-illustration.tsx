export function SkillsIllustration() {
  return (
    <figure className="mb-4 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-amber-50/60 dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
      <svg viewBox="0 0 960 450" className="hidden h-auto w-full sm:block" aria-hidden="true" focusable="false">
        <defs>
          <pattern id="skills-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 H 0 V 32"
              fill="none"
              className="stroke-slate-200/60 dark:stroke-slate-700/40"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="960" height="450" fill="url(#skills-grid)" />

        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M 215 210 C 215 292, 343 302, 405 326 M 480 210 V 306 M 745 210 C 745 292, 617 302, 555 326"
            className="stroke-violet-400 dark:stroke-violet-400/80"
            strokeWidth="2"
            strokeDasharray="5 7"
          />
          <path
            d="M 215 210 C 215 292, 343 302, 405 326 M 480 210 V 306 M 745 210 C 745 292, 617 302, 555 326"
            className="stroke-violet-200 dark:stroke-violet-900"
            strokeWidth="10"
            opacity=".35"
          />
        </g>

        <g className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="2">
          <rect x="95" y="46" width="240" height="164" rx="22" />
          <rect x="360" y="46" width="240" height="164" rx="22" />
          <rect x="625" y="46" width="240" height="164" rx="22" />
        </g>

        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g transform="translate(155 65)">
            <path
              d="M 8 104 H 112 M 8 80 H 112 M 8 56 H 112 M 8 32 H 112 M 12 20 V 108 M 36 20 V 108 M 60 20 V 108 M 84 20 V 108 M 108 20 V 108"
              className="stroke-emerald-200 dark:stroke-emerald-900"
              strokeWidth="1.5"
            />
            <path
              d="M 60 70 L 24 30 M 60 70 L 96 30"
              className="stroke-emerald-500 dark:stroke-emerald-400"
              strokeWidth="2"
              strokeDasharray="4 5"
            />
            <path
              d="M 46 79 L 50 61 Q 60 55 70 61 L 74 79 Q 60 86 46 79 Z"
              className="fill-emerald-100 stroke-emerald-700 dark:fill-emerald-950 dark:stroke-emerald-300"
              strokeWidth="2.5"
            />
            <path d="M 52 68 H 68" className="stroke-emerald-700 dark:stroke-emerald-300" strokeWidth="2" />
            <circle cx="31" cy="38" r="4" className="fill-emerald-500" />
            <circle cx="90" cy="40" r="4" className="fill-emerald-500" />
          </g>
          <g transform="translate(420 65)" className="stroke-sky-600 dark:stroke-sky-300" strokeWidth="2.5">
            <path d="M 13 95 L 36 73 L 54 80 L 77 48 L 104 31" strokeDasharray="5 5" />
            <path
              d="M 16 28 L 34 21 L 42 39 L 24 46 Z M 78 79 L 99 71 L 107 91 L 86 99 Z"
              className="fill-sky-50 dark:fill-sky-950"
            />
            <circle cx="13" cy="95" r="5" className="fill-white dark:fill-slate-900" />
            <circle cx="54" cy="80" r="5" className="fill-white dark:fill-slate-900" />
            <circle cx="104" cy="31" r="5" className="fill-sky-500 stroke-sky-500" />
            <path d="M 61 24 V 37 M 55 30.5 H 67" />
          </g>
          <g transform="translate(685 65)" className="stroke-amber-700 dark:stroke-amber-300" strokeWidth="2.5">
            <path d="M 12 77 L 60 51 L 108 77 L 60 103 Z" className="fill-amber-50 dark:fill-amber-950" />
            <path
              d="M 32 67 V 32 L 54 20 L 54 55 M 32 32 L 54 44 M 54 20 L 76 32 V 58 M 54 44 L 76 32"
              className="fill-amber-100 dark:fill-amber-950"
            />
            <path
              d="M 70 72 V 52 L 87 43 L 104 52 V 72 M 70 52 L 87 62 L 104 52 M 87 62 V 82"
              className="fill-amber-50 dark:fill-slate-900"
            />
            <path d="M 12 77 L 60 103 L 108 77 M 60 103 V 111" />
          </g>
        </g>

        <g
          className="fill-slate-700 dark:fill-slate-200"
          fontFamily="sans-serif"
          fontSize="16"
          fontWeight="600"
          textAnchor="middle"
        >
          <text x="215" y="190">
            BEV perception
          </text>
          <text x="480" y="190">
            SLAM
          </text>
          <text x="745" y="190">
            3D reconstruction
          </text>
        </g>

        <g className="fill-violet-50 stroke-violet-300 dark:fill-slate-900 dark:stroke-violet-700" strokeWidth="2">
          <rect x="315" y="306" width="330" height="104" rx="22" />
          <circle cx="480" cy="306" r="5" className="fill-violet-500 stroke-none" />
          <circle cx="215" cy="210" r="5" className="fill-violet-500 stroke-none" />
          <circle cx="480" cy="210" r="5" className="fill-violet-500 stroke-none" />
          <circle cx="745" cy="210" r="5" className="fill-violet-500 stroke-none" />
        </g>
        <g
          transform="translate(345 328)"
          fill="none"
          className="stroke-violet-700 dark:stroke-violet-300"
          strokeWidth="2.5"
        >
          <circle cx="29" cy="29" r="20" />
          <circle cx="29" cy="29" r="8" />
          <path d="M 29 1 V 14 M 29 44 V 57 M 1 29 H 14 M 44 29 H 57" strokeLinecap="round" />
        </g>
        <g className="fill-violet-900 dark:fill-violet-200" fontFamily="sans-serif">
          <text x="419" y="350" fontSize="17" fontWeight="700">
            Calibration
          </text>
          <text x="419" y="376" fontSize="14">
            &amp; sensor association
          </text>
        </g>
      </svg>
      <svg viewBox="0 0 320 410" className="block h-auto w-full sm:hidden" aria-hidden="true" focusable="false">
        <path
          d="M 54 62 H 72 M 54 62 V 350 H 72 M 54 154 H 72 M 54 246 H 72"
          fill="none"
          className="stroke-violet-400"
          strokeWidth="2"
          strokeDasharray="4 5"
          strokeLinecap="round"
        />
        <g className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5">
          <rect x="72" y="24" width="220" height="76" rx="15" />
          <rect x="72" y="116" width="220" height="76" rx="15" />
          <rect x="72" y="208" width="220" height="76" rx="15" />
        </g>
        <rect
          x="72"
          y="310"
          width="220"
          height="80"
          rx="15"
          className="fill-violet-50 stroke-violet-300 dark:fill-slate-900 dark:stroke-violet-700"
          strokeWidth="1.5"
        />
        <g className="fill-violet-500">
          <circle cx="54" cy="62" r="3" />
          <circle cx="54" cy="154" r="3" />
          <circle cx="54" cy="246" r="3" />
          <circle cx="54" cy="350" r="3" />
        </g>
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
          <g className="stroke-emerald-600 dark:stroke-emerald-400">
            <path
              d="M 90 44 H 121 M 90 54 H 121 M 90 64 H 121 M 90 74 H 121 M 90 84 H 121 M 95 39 V 85 M 105 39 V 85 M 115 39 V 85"
              opacity=".35"
            />
            <path
              d="M 97 71 L 100 59 Q 106 56 112 59 L 115 71 Q 106 75 97 71 Z"
              className="fill-emerald-100 dark:fill-emerald-950"
            />
          </g>
          <g className="stroke-sky-600 dark:stroke-sky-300">
            <path d="M 90 169 L 101 157 L 110 161 L 123 143" strokeDasharray="3 4" />
            <circle cx="90" cy="169" r="3" />
            <circle cx="123" cy="143" r="3" />
            <path d="M 93 141 L 100 138 L 103 145 L 96 148 Z" />
          </g>
          <g className="stroke-amber-700 dark:stroke-amber-300">
            <path d="M 89 255 L 106 245 L 124 255 L 106 265 Z M 97 250 V 232 L 106 227 L 115 232 V 250 M 97 232 L 106 237 L 115 232 M 106 237 V 247" />
          </g>
          <g className="stroke-violet-700 dark:stroke-violet-300">
            <circle cx="106" cy="350" r="13" />
            <circle cx="106" cy="350" r="5" />
            <path d="M 106 330 V 340 M 106 360 V 370 M 86 350 H 96 M 116 350 H 126" />
          </g>
        </g>
        <g className="fill-slate-700 dark:fill-slate-200" fontFamily="sans-serif" fontSize="16" fontWeight="600">
          <text x="137" y="68">
            BEV perception
          </text>
          <text x="137" y="160">
            SLAM
          </text>
          <text x="137" y="242">
            3D reconstruction
          </text>
          <text x="137" y="262" fontSize="12" fontWeight="400">
            for simulation
          </text>
        </g>
        <g className="fill-violet-900 dark:fill-violet-200" fontFamily="sans-serif">
          <text x="137" y="346" fontSize="16" fontWeight="700">
            Calibration
          </text>
          <text x="137" y="366" fontSize="12">
            &amp; sensor association
          </text>
        </g>
      </svg>
      <figcaption className="border-t border-slate-200 px-4 py-3 text-center text-xs leading-relaxed text-muted-foreground dark:border-slate-800 sm:text-sm">
        Calibration and sensor association connect BEV perception, SLAM, and 3D reconstruction for simulation.
      </figcaption>
    </figure>
  );
}
