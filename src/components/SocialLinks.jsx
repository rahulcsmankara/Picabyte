// Social links data — update hrefs to your real profiles
export const SOCIALS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/company/picabyte',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M7 10v7M7 7v.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M11 17v-4a2 2 0 0 1 4 0v4M11 10v7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'twitter',
    label: 'X / Twitter',
    href: 'https://twitter.com/picabyte',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 4l6.5 7.5L4 20h2.5l5-5.5 4 5.5H20l-7-9.5L19.5 4H17l-4.5 5L8.5 4H4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://instagram.com/picabyte',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.6"/>
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
      </svg>
    ),
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://facebook.com/picabyte',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M13 8h2V5.5A4 4 0 0 0 9 9v1H7v3h2v6h3v-6h2.5l.5-3H12V9a1 1 0 0 1 1-1z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/919876543210',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M8 13.5c1 1.5 2.5 2.5 4.5 2.5 2.5 0 4-1.5 4-3.5 0-1.5-1-2.5-2.5-2.5-.5 0-1 .5-1 1v.5c0 .5-.5 1-1 1s-1-.5-1-1c0-1.5 1-3 3-3 2.5 0 4.5 2 4.5 4.5C18.5 15.5 16 18 12.5 18c-2 0-4-1-5.5-3L5 19l1.5-5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

// size: 'sm' | 'md' | 'lg'
// variant: 'icon-only' | 'with-label'
export default function SocialLinks({ size = 'md', variant = 'icon-only', className = '' }) {
  return (
    <div className={`social-links social-links--${size} ${className}`}>
      {SOCIALS.map(s => (
        <a
          key={s.id}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`social-link social-link--${s.id}`}
          aria-label={s.label}
          title={s.label}
        >
          <span className="social-link-icon">{s.icon}</span>
          {variant === 'with-label' && (
            <span className="social-link-label">{s.label}</span>
          )}
        </a>
      ))}
    </div>
  )
}
