import { Link } from 'react-router-dom'
import { Instagram, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import logo from '../../assets/LogoDarkBackground.png'

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/5 bg-gradient-to-b from-onyx to-ink overflow-hidden">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-blush-500/10 blur-[140px] pointer-events-none" />

      <div className="container-wide relative px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <img src={logo} alt="Events Party Supplies" className="h-14 w-auto mb-6" />
            <p className="text-cream/60 text-sm leading-relaxed max-w-xs">
              The party doesn't start until we arrive. Foam cannons, inflatables,
              flavored ice and elevated experiences for Fort Wayne and beyond.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/eve.ntsupplies/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-white/10 text-cream/80 hover:border-blush-400 hover:text-blush-300 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-blush-300 mb-4">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products" className="text-cream/70 hover:text-cream">Services</Link></li>
              <li><Link to="/gallery" className="text-cream/70 hover:text-cream">Past Events</Link></li>
              <li><Link to="/about" className="text-cream/70 hover:text-cream">Our Story</Link></li>
              <li><Link to="/contact" className="text-cream/70 hover:text-cream">Contact</Link></li>
              <li><Link to="/admin" className="text-cream/40 hover:text-cream/70">Staff Login</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-blush-300 mb-4">
              Signature
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products/foam-daddy-cannon" className="text-cream/70 hover:text-cream">Foam Daddy Cannon</Link></li>
              <li><Link to="/products/mega-inflatable-slide" className="text-cream/70 hover:text-cream">Mega Inflatable Slide</Link></li>
              <li><Link to="/products/flavored-ice-bar" className="text-cream/70 hover:text-cream">Flavored Ice Bar</Link></li>
              <li><Link to="/products/360-photo-booth" className="text-cream/70 hover:text-cream">360° Photo Booth</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-blush-300 mb-4">
              Get in touch
            </h4>
            <ul className="space-y-3 text-sm text-cream/70">
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-gold-400" />
                hello@eventspartysupplies.com
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 text-gold-400" />
                (260) 555-0142
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-gold-400" />
                Fort Wayne, IN — serving 60 mi radius
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-xs text-cream/40 tracking-wide">
            © {new Date().getFullYear()} Events Party Supplies. All glitter reserved.
          </p>
          <p className="text-xs text-cream/40 inline-flex items-center gap-2">
            <Sparkles className="h-3 w-3 text-gold-400" />
            Crafted with confetti in Fort Wayne, IN
          </p>
        </div>
      </div>
    </footer>
  )
}
