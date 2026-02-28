import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-surface-900 text-surface-400 mt-auto bg-amber-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                  <path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                  <path d="M5 17H3v-4l2-5h9l4 5h1a2 2 0 0 1 2 2v2h-2" />
                  <path d="M9 17h6" />
                </svg>
              </div>
              <span className="font-display font-bold text-lg text-white">
                Auto<span className="text-brand-400">Market</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              The trusted marketplace for buying and selling quality vehicles. Find your perfect car today.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">Browse</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/?bodyType=sedan" className="hover:text-white transition-colors">Sedans</Link></li>
              <li><Link href="/?bodyType=suv" className="hover:text-white transition-colors">SUVs</Link></li>
              <li><Link href="/?bodyType=truck" className="hover:text-white transition-colors">Trucks</Link></li>
              <li><Link href="/?condition=new" className="hover:text-white transition-colors">New Cars</Link></li>
              <li><Link href="/?condition=certified" className="hover:text-white transition-colors">Certified Pre-Owned</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">Popular Makes</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/?make=Toyota" className="hover:text-white transition-colors">Toyota</Link></li>
              <li><Link href="/?make=Honda" className="hover:text-white transition-colors">Honda</Link></li>
              <li><Link href="/?make=Ford" className="hover:text-white transition-colors">Ford</Link></li>
              <li><Link href="/?make=BMW" className="hover:text-white transition-colors">BMW</Link></li>
              <li><Link href="/?make=Tesla" className="hover:text-white transition-colors">Tesla</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">Sell Your Car</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/auth/register" className="hover:text-white transition-colors">Create Seller Account</Link></li>
              <li><Link href="/dashboard/create-listing" className="hover:text-white transition-colors">Post a Listing</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-surface-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-surface-500">© 2026 AutoMarket. All rights reserved.</p>
          <div className="flex items-center gap-6 text-xs text-surface-500">
            <span className="hover:text-surface-300 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-surface-300 cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-surface-300 cursor-pointer transition-colors">Contact</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
