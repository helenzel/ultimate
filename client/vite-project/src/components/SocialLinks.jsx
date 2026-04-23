const DEFAULT_LINKS = [
  { name: "Instagram", href: "https://instagram.com/ultimatebarber" },
  { name: "Facebook", href: "https://facebook.com/ultimatebarber" },
  { name: "TikTok", href: "https://tiktok.com/@ultimatebarber" },
  { name: "YouTube", href: "https://youtube.com/@ultimatebarber" },
];

export default function SocialLinks({ variant = "default", links = DEFAULT_LINKS }) {
  return (
    <div className={`social ${variant}`}>
      {links.map((l) => (
        <a
          key={l.name}
          className="social-link"
          href={l.href}
          target="_blank"
          rel="noreferrer"
        >
          {l.name}
        </a>
      ))}
    </div>
  );
}

