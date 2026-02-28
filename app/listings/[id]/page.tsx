'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { CarListing } from '@/types';
import { formatPrice, formatMileage, timeAgo } from '@/lib/utils';

export default function ListingDetailPage() {
  const params = useParams();
  const [listing, setListing] = useState<CarListing | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [showPhone, setShowPhone] = useState(false);

  useEffect(() => {
    if (params.id) {
      fetch(`/api/listings?id=${params.id}`)
        .then(r => r.json())
        .then(data => { setListing(data); setLoading(false); })
        .catch(() => setLoading(false));
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-4">
            <div className="aspect-[16/10] skeleton rounded-2xl" />
            <div className="flex gap-2">{[1,2,3,4].map(i => <div key={i} className="w-20 h-16 skeleton rounded-xl" />)}</div>
          </div>
          <div className="lg:col-span-2 space-y-4">
            <div className="h-8 skeleton rounded-lg w-3/4" />
            <div className="h-10 skeleton rounded-lg w-1/2" />
            <div className="h-48 skeleton rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h2 className="font-display font-bold text-2xl text-surface-700 mb-3">Listing not found</h2>
        <p className="text-surface-500 mb-6">This vehicle may have been sold or removed.</p>
        <Link href="/" className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 text-white rounded-xl font-medium hover:bg-brand-700 transition-colors">← Browse Vehicles</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <nav className="flex items-center gap-2 text-sm text-surface-500 mb-6">
        <Link href="/" className="hover:text-brand-600 transition-colors">Home</Link>
        <span>/</span>
        <Link href={`/?make=${listing.make}`} className="hover:text-brand-600 transition-colors">{listing.make}</Link>
        <span>/</span>
        <span className="text-surface-700 font-medium">{listing.model}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Gallery */}
        <div className="lg:col-span-3">
          <div className="relative aspect-[16/10] bg-surface-100 rounded-2xl overflow-hidden mb-3">
            <img
              src={listing.images[activeImage]}
              alt={listing.title}
              className="w-full h-full object-cover"
              key={activeImage}
            />
            {listing.status === 'sold' && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="font-display font-extrabold text-4xl text-white uppercase tracking-wider -rotate-12 border-4 border-white px-8 py-4">Sold</span>
              </div>
            )}
            {/* Image nav arrows */}
            {listing.images.length > 1 && (
              <>
                <button onClick={() => setActiveImage(i => i > 0 ? i - 1 : listing.images.length - 1)} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 hover:bg-black/60 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
                </button>
                <button onClick={() => setActiveImage(i => i < listing.images.length - 1 ? i + 1 : 0)} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 hover:bg-black/60 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                </button>
              </>
            )}
            <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-black/60 backdrop-blur-sm text-white text-xs font-medium rounded-lg">
              {activeImage + 1} / {listing.images.length}
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {listing.images.map((img, idx) => (
              <button key={idx} onClick={() => setActiveImage(idx)}
                className={`flex-shrink-0 w-20 h-16 rounded-xl overflow-hidden border-2 transition-all ${idx === activeImage ? 'border-brand-500 opacity-100' : 'border-transparent opacity-60 hover:opacity-80'}`}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          <div className="mt-8">
            <h2 className="font-display font-bold text-xl text-surface-900 mb-3">About this vehicle</h2>
            <p className="text-surface-600 leading-relaxed">{listing.description}</p>
          </div>

          <div className="mt-8">
            <h2 className="font-display font-bold text-xl text-surface-900 mb-4">Features & Equipment</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {listing.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 px-3 py-2.5 bg-surface-50 rounded-xl text-sm text-surface-700">
                  <svg className="w-4 h-4 text-accent-green flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-2">
          <div className="sticky top-24 space-y-5">
            <div className="bg-white rounded-2xl border border-surface-200/60 shadow-sm p-5 sm:p-6">
              <h1 className="font-display font-extrabold text-2xl text-surface-900 leading-tight mb-1">{listing.title}</h1>
              <p className="text-sm text-surface-500 mb-4">Listed {timeAgo(listing.createdAt)} • {listing.views} views</p>

              <div className="price-tag inline-block px-5 py-3 rounded-xl text-2xl font-extrabold mb-6">{formatPrice(listing.price)}</div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { label: 'Year', value: String(listing.year) },
                  { label: 'Mileage', value: formatMileage(listing.mileage) },
                  { label: 'Transmission', value: listing.transmission },
                  { label: 'Fuel Type', value: listing.fuelType },
                  { label: 'Body Type', value: listing.bodyType },
                  { label: 'Color', value: listing.color },
                  { label: 'Condition', value: listing.condition },
                  { label: 'Location', value: listing.location },
                ].map((spec) => (
                  <div key={spec.label} className="px-3 py-2.5 bg-surface-50 rounded-xl">
                    <p className="text-[11px] font-semibold text-surface-400 uppercase tracking-wider">{spec.label}</p>
                    <p className="text-sm font-semibold text-surface-800 capitalize mt-0.5">{spec.value}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <button onClick={() => setShowPhone(!showPhone)}
                  className="w-full py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl transition-colors shadow-sm shadow-brand-600/20 flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {showPhone ? (listing.sellerPhone || 'Contact Seller') : 'Show Phone Number'}
                </button>
                <button className="w-full py-3.5 bg-surface-100 hover:bg-surface-200 text-surface-700 font-semibold rounded-xl transition-colors flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Send Message
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-surface-200/60 shadow-sm p-5">
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-surface-400 mb-3">Seller</h3>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold">
                  {listing.sellerName.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-surface-900">{listing.sellerName}</p>
                  <p className="text-xs text-surface-500">Verified Seller</p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 rounded-2xl border border-amber-200/60 p-5">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div>
                  <p className="font-semibold text-amber-800 text-sm mb-1">Safety Tips</p>
                  <p className="text-xs text-amber-700 leading-relaxed">
                    Always meet in a public place. Inspect the car thoroughly before purchasing. Verify documents and VIN. Never wire money before seeing the vehicle.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
