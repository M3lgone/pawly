type PetMascotProps = {
  variant?: "classic" | "builder";
  focus?: "full" | "face";
  title?: string;
  className?: string;
};

const INK = "#20382E";
const FUR = "#F6CD8F";
const BELLY = "#FFF0D6";

export function PetMascot({
  variant = "classic",
  focus = "full",
  title,
  className,
}: PetMascotProps) {
  const isBuilder = variant === "builder";
  const viewBox = focus === "face" ? "86 28 360 360" : "0 0 520 500";

  return (
    <svg
      viewBox={viewBox}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {/* Ground shadow */}
      {focus === "full" ? (
        <ellipse cx="260" cy="452" rx="144" ry="21" fill="#1F382D" opacity="0.12" />
      ) : null}

      {/* Tail */}
      <path
        d="M372 342 C 414 326 455 350 446 389 C 438 420 404 418 403 392 C 402 378 414 371 422 379 C 433 362 414 350 386 360 Z"
        fill={FUR}
        stroke={INK}
        strokeWidth="6.5"
        strokeLinejoin="round"
      />

      {/* Sprout (classic variant) */}
      {!isBuilder ? (
        <g className="mascot-sprout">
          <path
            d="M260 156 C 259 140 259 126 261 112"
            fill="none"
            stroke="#385C49"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <path
            d="M258 124 C 242 90 205 82 174 94 C 180 127 210 143 258 124 Z"
            fill="#8DB096"
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          <path
            d="M264 115 C 278 78 316 62 354 71 C 351 107 319 130 264 115 Z"
            fill="#638B73"
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          <path
            d="M241 116 C 221 106 201 100 188 99"
            fill="none"
            stroke={INK}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M278 108 C 297 92 319 83 338 78"
            fill="none"
            stroke={INK}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.45"
          />
        </g>
      ) : null}

      {/* Body */}
      <path
        d="M260 148 C 312 148 340 188 356 236 C 372 282 392 312 389 356 C 385 411 333 444 260 444 C 187 444 135 411 131 356 C 128 312 148 282 164 236 C 180 188 208 148 260 148 Z"
        fill={FUR}
        stroke={INK}
        strokeWidth="6.5"
        strokeLinejoin="round"
      />

      {/* Soft tummy */}
      <path
        d="M260 287 C 312 287 346 320 346 362 C 346 404 308 428 260 428 C 212 428 174 404 174 362 C 174 320 208 287 260 287 Z"
        fill={BELLY}
      />
      <path
        d="M367 314 C 384 365 352 425 285 438 C 338 419 363 381 363 340 C 363 330 364 322 367 314 Z"
        fill="#E7AE67"
        opacity="0.5"
      />

      {/* Feet */}
      <g>
        <ellipse
          cx="171"
          cy="436"
          rx="50"
          ry="27"
          fill={FUR}
          stroke={INK}
          strokeWidth="6.5"
        />
        <path
          d="M159 448 Q 158 452 157 456 M176 450 Q 176 454 175 458"
          fill="none"
          stroke={INK}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <ellipse
          cx="349"
          cy="436"
          rx="50"
          ry="27"
          fill={FUR}
          stroke={INK}
          strokeWidth="6.5"
        />
        <path
          d="M361 448 Q 362 452 363 456 M344 450 Q 344 454 345 458"
          fill="none"
          stroke={INK}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </g>

      {/* Left arm, resting */}
      <g>
        <path
          d="M149 314 C 124 325 108 343 107 364"
          fill="none"
          stroke={INK}
          strokeWidth="46"
          strokeLinecap="round"
        />
        <path
          d="M149 314 C 124 325 108 343 107 364"
          fill="none"
          stroke={FUR}
          strokeWidth="33"
          strokeLinecap="round"
        />
        <path
          d="M99 363 l-2 8 M112 369 l-1 8"
          fill="none"
          stroke={INK}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </g>

      {/* Right arm, waving hello */}
      <g>
        <path
          d="M371 314 C 394 306 414 286 422 260"
          fill="none"
          stroke={INK}
          strokeWidth="46"
          strokeLinecap="round"
        />
        <path
          d="M371 314 C 394 306 414 286 422 260"
          fill="none"
          stroke={FUR}
          strokeWidth="33"
          strokeLinecap="round"
        />
        <path
          d="M413 253 l-1 8 M426 259 l1 8"
          fill="none"
          stroke={INK}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </g>

      {/* Hard hat (builder variant) */}
      {isBuilder ? (
        <g>
          <path
            d="M171 164 C 171 101 207 67 260 67 C 313 67 349 101 349 164 Z"
            fill="#F1BE53"
            stroke={INK}
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          <path
            d="M196 128 C 204 101 223 86 247 80"
            fill="none"
            stroke="#FBE3A5"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M263 68 C 251 93 248 128 249 150"
            fill="none"
            stroke="#D89E3C"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.85"
          />
          <rect
            x="142"
            y="146"
            width="236"
            height="33"
            rx="16.5"
            fill="#E5A83A"
            stroke={INK}
            strokeWidth="6.5"
          />
          <path
            d="M174 158 H 212"
            fill="none"
            stroke="#FBE3A5"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M260 142 C 244 138 238 124 241 108 C 257 110 266 122 260 142 Z"
            fill="#385C49"
            stroke={INK}
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path
            d="M256 136 C 252 127 248 120 245 115"
            fill="none"
            stroke="#F6CF73"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      ) : null}

      {/* Face */}
      <g>
        <ellipse cx="164" cy="306" rx="20" ry="11" fill="#EB8A6B" opacity="0.55" />
        <ellipse cx="356" cy="306" rx="20" ry="11" fill="#EB8A6B" opacity="0.55" />

        <path
          d="M194 235 Q 208 228 222 233"
          fill="none"
          stroke={INK}
          strokeWidth="4.5"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M298 233 Q 312 228 326 235"
          fill="none"
          stroke={INK}
          strokeWidth="4.5"
          strokeLinecap="round"
          opacity="0.85"
        />

        <g className="mascot-eye">
          <ellipse cx="210" cy="270" rx="15.5" ry="20.5" fill={INK} />
          <circle cx="205" cy="262.5" r="5.2" fill="#FFFDF8" />
          <circle cx="215.5" cy="277" r="2.4" fill="#FFFDF8" opacity="0.85" />
        </g>
        <g className="mascot-eye">
          <ellipse cx="310" cy="270" rx="15.5" ry="20.5" fill={INK} />
          <circle cx="305" cy="262.5" r="5.2" fill="#FFFDF8" />
          <circle cx="315.5" cy="277" r="2.4" fill="#FFFDF8" opacity="0.85" />
        </g>

        {isBuilder ? (
          <g>
            <path
              d="M248 303 Q 260 305 272 303 Q 272 318 260 320 Q 248 318 248 303 Z"
              fill={INK}
              stroke={INK}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M255 314 Q 260 309 265 314 Q 263 320 260 320 Q 257 320 255 314 Z"
              fill="#F2AA92"
            />
          </g>
        ) : (
          <path
            d="M240 303 C 247 314 254 314 260 303 C 266 314 273 314 280 303"
            fill="none"
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </g>
    </svg>
  );
}
