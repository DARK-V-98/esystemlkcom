import css from "./Logo.module.css";

/** The EK mark traced from public/logo.png, with a light E so it shows on dark backgrounds. Use once per page. */
export function Logo() {
  return (
    <svg className={css.logo} viewBox="30 30 1179 572" aria-hidden>
      <defs>
        <linearGradient id="ek-e" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#cfc6ff" />
        </linearGradient>
        <linearGradient id="ek-k" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#00c2ff" />
          <stop offset="1" stopColor="#0066ff" />
        </linearGradient>
      </defs>
      <g fill="url(#ek-e)">
        <path
          className={css.e}
          d="M30 157V130A100 100 0 0 1 130 30H658V40Q658 48 652 54L577 133Q553 157 522 157Z"
        />
        <path
          className={css.e}
          d="M30 379V355A97 97 0 0 1 127 259H490V268Q490 275 485 281L412 357Q391 379 360 379Z"
        />
        <path
          className={css.e}
          d="M30 482H572V494Q572 506 564 515L502 584Q487 602 470 602H130A100 100 0 0 1 30 502Z"
        />
      </g>
      <path
        className={css.tail}
        fill="url(#ek-k)"
        d="M446 320L454 314L638 494Q658 514 658 543A59 59 0 0 1 599 602H470Q487 602 502 584L564 515Q572 506 572 494V480Q568 455 540 422Z"
      />
      <path
        className={css.upper}
        fill="url(#ek-k)"
        d="M880 30H1072L777 318L673 424L614 363Q598 345 598 320Q598 290 617 270L832 50Q852 30 880 30Z"
      />
      <path
        className={css.lower}
        fill="#0b5cf0"
        d="M777 318L1047 602H880Q850 602 830 582L673 424Z"
      />
      <circle className={css.dot} fill="url(#ek-k)" cx="1128" cy="487" r="81" />
    </svg>
  );
}
