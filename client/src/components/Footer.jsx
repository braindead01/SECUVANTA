import { Link } from 'react-router-dom';
import { Logo } from './Logo';

export const Footer = () => (
  <footer className="border-t border-white/10 bg-[#0A0F1F]">
    <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
      <div className="md:col-span-2">
        <div className="flex items-center gap-2.5 text-xl font-bold text-white">
          <Logo />
          <span>SECUVANTA</span>
        </div>
        <p className="mt-4 max-w-md text-sm text-slate-400">
          Build Smarter. Grow Faster. Stay Secure. Engineering scalable, security-first digital
          solutions from India for startups and enterprises worldwide.
        </p>
        <p className="mt-3 text-sm text-slate-400">
          Email:{' '}
          <a href={`mailto:${import.meta.env.VITE_COMPANY_EMAIL || 'hello@secuvanta.shop'}`} className="text-blue-400 hover:underline">
            {import.meta.env.VITE_COMPANY_EMAIL || 'hello@secuvanta.shop'}
          </a>
        </p>
      </div>
      <div>
        <h4 className="mb-3 text-sm font-semibold text-white">Company</h4>
        <ul className="space-y-2 text-sm text-slate-400">
          <li><Link to="/about" className="hover:text-white">About</Link></li>
          <li><Link to="/services" className="hover:text-white">Services</Link></li>
          <li><Link to="/portfolio" className="hover:text-white">Portfolio</Link></li>
          <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="mb-3 text-sm font-semibold text-white">Legal & Admin</h4>
        <ul className="space-y-2 text-sm text-slate-400">
          <li><Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
          <li><Link to="/terms" className="hover:text-white">Terms & Conditions</Link></li>
          <li><Link to="/admin/login" className="hover:text-white">Admin Portal</Link></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">
      © {new Date().getFullYear()} SECUVANTA. All rights reserved. https://secuvanta.shop
    </div>
  </footer>
);
