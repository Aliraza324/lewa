import logo from '../assets/lewa-logo-white.webp'

export default function Footer() {
  return (
    <footer className="shell-x flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
      <img src={logo} alt="Lewa Salon" width="400" height="218" loading="lazy" className="h-12 w-auto self-start md:self-center" />
      <p className="max-w-[58ch] leading-relaxed text-shell/80">
        <strong className="font-semibold text-shell">This is a concept demo.</strong> It is a design proposal, not the
        official Lewa Salon website. The logo, photos and film belong to Lewa Salon.
      </p>
    </footer>
  )
}
