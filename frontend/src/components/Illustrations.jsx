const props = {
  width: 96,
  height: 96,
  viewBox: "0 0 96 96",
  fill: "none",
  stroke: "#6b7a90",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "block",
};

export const WalletIllustration = () => (
  <svg {...props}>
    <circle cx="44" cy="14" r="7" fill="#f3f4f6" />
    <circle cx="56" cy="20" r="7" fill="#f3f4f6" />
    <rect x="14" y="32" width="68" height="46" rx="9" fill="#e6ebf2" />
    <path d="M14 44h68" />
    <rect x="60" y="54" width="22" height="14" rx="5" fill="#fff" />
    <circle cx="70" cy="61" r="2" fill="#6b7a90" />
  </svg>
);

export const SearchDocIllustration = () => (
  <svg {...props}>
    <path d="M24 12h32l14 14v50H24z" fill="#e6ebf2" />
    <path d="M56 12v14h14" />
    <path d="M32 40h24M32 50h14" />
    <circle cx="58" cy="58" r="11" fill="#fff" />
    <path d="M66 66l12 12" strokeWidth="3" />
  </svg>
);

export const BoxIllustration = () => (
  <svg {...props} stroke="#a3aebf" width={104} height={104}>
    <path d="M12 36l36-14 36 14-36 14z" />
    <path d="M12 36v32l36 14V50" />
    <path d="M84 36v32L48 82" />
    <path d="M12 36L24 20l24 8M84 36L72 20 48 28" />
    <path d="M45 62a4 4 0 1 1 5 4v3M48 75v.01" />
  </svg>
);