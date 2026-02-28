'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { MAKES, MODELS } from '@/lib/data';
import Link from 'next/link';
import { formatPrice } from '@/lib/utils';

const BODY_TYPES = ['sedan', 'suv', 'truck', 'coupe', 'hatchback', 'van', 'convertible', 'wagon'];
const FUEL_TYPES = ['gasoline', 'diesel', 'electric', 'hybrid'];
const COLORS = ['Black', 'White', 'Silver', 'Gray', 'Red', 'Blue', 'Navy', 'Green', 'Brown', 'Beige', 'Pearl White', 'Midnight Blue'];
const FEATURES = [
  'Leather Seats', 'Sunroof', 'Navigation System', 'Backup Camera',
  'Bluetooth', 'Apple CarPlay', 'Android Auto', 'Heated Seats',
  'Cooled Seats', 'Blind Spot Monitor', 'Lane Assist', 'Adaptive Cruise Control',
  'Keyless Entry', 'Push Button Start', 'Premium Sound System', 'LED Headlights',
  'Alloy Wheels', 'Tow Package', 'Third Row Seating', 'Wireless Charging',
  'Head-Up Display', 'Parking Sensors', '360 Camera', 'Remote Start',
];
const sampleImages = [
  'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80',
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
  'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&q=80',
  'https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=800&q=80',
  'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
];
const LISTING_FEE = 29.99;
const FEATURED_FEE = 49.99;
const STEPS = [
  { id: 1, label: 'Contact Info', icon: '\u{1F464}' },
  { id: 2, label: 'Car Details', icon: '\u{1F697}' },
  { id: 3, label: 'Photos', icon: '\u{1F4F7}' },
  { id: 4, label: 'Review', icon: '\u2713' },
  { id: 5, label: 'Payment', icon: '\u{1F4B3}' },
];

export default function CreateListingPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [contact, setContact] = useState({ fullName: user?.name || '', email: user?.email || '', phone: user?.phone || '', businessName: '', city: '', state: '' });
  const [car, setCar] = useState({ make: '', model: '', year: 2024, price: 0, mileage: 0, fuelType: 'gasoline', transmission: 'automatic', bodyType: 'sedan', color: '', condition: 'used', description: '' });
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [listingPlan, setListingPlan] = useState<'standard' | 'featured'>('standard');
  const [cardHolder, setCardHolder] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const availableModels = car.make ? (MODELS[car.make] || []) : [];

  if (!user) return (<div className="max-w-2xl mx-auto px-4 py-20 text-center"><h2 className="font-display font-bold text-2xl text-surface-700 mb-3">Sign in required</h2><p className="text-surface-500 mb-6">You need to be logged in as a seller to create listings.</p><Link href="/auth/login" className="inline-flex px-5 py-2.5 bg-brand-600 text-white rounded-xl font-medium hover:bg-brand-700 transition-colors">Sign In</Link></div>);
  if (user.role !== 'seller') return (<div className="max-w-2xl mx-auto px-4 py-20 text-center"><h2 className="font-display font-bold text-2xl text-surface-700 mb-3">Seller account required</h2><p className="text-surface-500 mb-6">Register as a seller to post vehicle listings.</p><Link href="/auth/register" className="inline-flex px-5 py-2.5 bg-brand-600 text-white rounded-xl font-medium hover:bg-brand-700 transition-colors">Register as Seller</Link></div>);

  const validateStep = (s: number): boolean => {
    const errs: Record<string, string> = {};
    if (s === 1) { if (!contact.fullName.trim()) errs.fullName = 'Required'; if (!contact.email.trim()) errs.email = 'Required'; else if (!/\S+@\S+\.\S+/.test(contact.email)) errs.email = 'Invalid email'; if (!contact.phone.trim()) errs.phone = 'Required'; if (!contact.city.trim()) errs.city = 'Required'; if (!contact.state.trim()) errs.state = 'Required'; }
    if (s === 2) { if (!car.make) errs.make = 'Required'; if (!car.model) errs.model = 'Required'; if (!car.price || car.price <= 0) errs.price = 'Valid price required'; if (!car.color) errs.color = 'Required'; if (!car.description.trim()) errs.description = 'Required'; }
    if (s === 3) { if (imageUrls.length === 0) errs.images = 'At least one photo required'; }
    if (s === 5) { if (!agreedToTerms) errs.terms = 'You must agree to the terms'; }
    setErrors(errs); return Object.keys(errs).length === 0;
  };
  const nextStep = () => { if (validateStep(step)) { setStep(s => Math.min(s + 1, 5)); window.scrollTo({ top: 0, behavior: 'smooth' }); } };
  const prevStep = () => { setStep(s => Math.max(s - 1, 1)); setErrors({}); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const updateContact = (f: string, v: string) => { setContact(p => ({ ...p, [f]: v })); if (errors[f]) setErrors(p => { const n = { ...p }; delete n[f]; return n; }); };
  const updateCar = (f: string, v: any) => { setCar(p => f === 'make' ? { ...p, [f]: v, model: '' } : { ...p, [f]: v }); if (errors[f]) setErrors(p => { const n = { ...p }; delete n[f]; return n; }); };
  const toggleFeature = (f: string) => setSelectedFeatures(p => p.includes(f) ? p.filter(x => x !== f) : [...p, f]);
  const addImageUrl = () => { if (newImageUrl && imageUrls.length < 10) { setImageUrls(p => [...p, newImageUrl]); setNewImageUrl(''); if (errors.images) setErrors(p => { const n = { ...p }; delete n.images; return n; }); } };
  const removeImage = (i: number) => setImageUrls(p => p.filter((_, j) => j !== i));

  const handlePayAndPublish = async () => {
    if (!validateStep(5)) return;
    setPaymentProcessing(true);
    // STRIPE INTEGRATION: Replace with Stripe Checkout Session redirect
    // POST /api/create-checkout-session → stripe.redirectToCheckout({ sessionId })
    // On webhook success → create listing in DB
    await new Promise(r => setTimeout(r, 2000));
    const listing = { ...car, title: `${car.year} ${car.make} ${car.model}`, location: `${contact.city}, ${contact.state}`, sellerId: user.id, sellerName: contact.businessName || contact.fullName, sellerPhone: contact.phone, features: selectedFeatures, images: imageUrls };
    try { const res = await fetch('/api/listings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(listing) }); const data = await res.json(); router.push(`/listings/${data.id}`); } catch (err) { console.error(err); setPaymentProcessing(false); }
  };

  const ic = "w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl text-sm hover:border-surface-300 transition-colors";
  const lc = "block text-sm font-semibold text-surface-700 mb-1.5";
  const ec = "text-xs text-accent-red mt-1";
  const totalFee = listingPlan === 'featured' ? FEATURED_FEE : LISTING_FEE;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="font-display font-extrabold text-3xl text-surface-900 mb-2">List Your Vehicle</h1>
        <p className="text-surface-500">Complete all steps to publish your ad on AutoMarket.</p>
      </div>

      {/* Progress */}
      <div className="mb-10"><div className="flex items-center justify-between relative">
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-surface-200 z-0" />
        <div className="absolute top-5 left-0 h-0.5 bg-brand-500 z-0 transition-all duration-500" style={{ width: `${((step - 1) / 4) * 100}%` }} />
        {STEPS.map(s => (<div key={s.id} className="relative z-10 flex flex-col items-center">
          <button onClick={() => { if (s.id < step) { setStep(s.id); setErrors({}); } }} disabled={s.id > step}
            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${s.id < step ? 'bg-brand-500 text-white shadow-md cursor-pointer hover:bg-brand-600' : s.id === step ? 'bg-brand-600 text-white shadow-lg ring-4 ring-brand-100 scale-110' : 'bg-surface-200 text-surface-400 cursor-not-allowed'}`}>
            {s.id < step ? <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg> : <span>{s.icon}</span>}
          </button>
          <span className={`mt-2 text-xs font-medium whitespace-nowrap ${s.id <= step ? 'text-brand-700' : 'text-surface-400'}`}>{s.label}</span>
        </div>))}
      </div></div>

      {/* STEP 1: CONTACT */}
      {step === 1 && (<div className="animate-fade-in"><div className="bg-white rounded-2xl border border-surface-200/60 shadow-sm p-5 sm:p-7">
        <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-lg">{STEPS[0].icon}</div><div><h2 className="font-display font-bold text-lg text-surface-900">Contact Information</h2><p className="text-sm text-surface-500">How buyers will reach you</p></div></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label className={lc}>Full Name *</label><input type="text" value={contact.fullName} onChange={e => updateContact('fullName', e.target.value)} placeholder="John Smith" className={`${ic} ${errors.fullName ? 'border-accent-red' : ''}`} />{errors.fullName && <p className={ec}>{errors.fullName}</p>}</div>
          <div><label className={lc}>Business Name</label><input type="text" value={contact.businessName} onChange={e => updateContact('businessName', e.target.value)} placeholder="Optional" className={ic} /></div>
          <div><label className={lc}>Email *</label><input type="email" value={contact.email} onChange={e => updateContact('email', e.target.value)} placeholder="you@example.com" className={`${ic} ${errors.email ? 'border-accent-red' : ''}`} />{errors.email && <p className={ec}>{errors.email}</p>}</div>
          <div><label className={lc}>Phone *</label><input type="tel" value={contact.phone} onChange={e => updateContact('phone', e.target.value)} placeholder="(555) 123-4567" className={`${ic} ${errors.phone ? 'border-accent-red' : ''}`} />{errors.phone && <p className={ec}>{errors.phone}</p>}</div>
          <div><label className={lc}>City *</label><input type="text" value={contact.city} onChange={e => updateContact('city', e.target.value)} placeholder="Los Angeles" className={`${ic} ${errors.city ? 'border-accent-red' : ''}`} />{errors.city && <p className={ec}>{errors.city}</p>}</div>
          <div><label className={lc}>State *</label><input type="text" value={contact.state} onChange={e => updateContact('state', e.target.value)} placeholder="CA" className={`${ic} ${errors.state ? 'border-accent-red' : ''}`} />{errors.state && <p className={ec}>{errors.state}</p>}</div>
        </div>
      </div></div>)}

      {/* STEP 2: CAR DETAILS */}
      {step === 2 && (<div className="animate-fade-in space-y-6">
        <div className="bg-white rounded-2xl border border-surface-200/60 shadow-sm p-5 sm:p-7">
          <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-lg">{STEPS[1].icon}</div><div><h2 className="font-display font-bold text-lg text-surface-900">Vehicle Information</h2><p className="text-sm text-surface-500">Tell buyers about the car</p></div></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label className={lc}>Make *</label><select value={car.make} onChange={e => updateCar('make', e.target.value)} className={`${ic} ${errors.make ? 'border-accent-red' : ''}`}><option value="">Select Make</option>{MAKES.map(m => <option key={m} value={m}>{m}</option>)}</select>{errors.make && <p className={ec}>{errors.make}</p>}</div>
            <div><label className={lc}>Model *</label><select value={car.model} onChange={e => updateCar('model', e.target.value)} className={`${ic} ${errors.model ? 'border-accent-red' : ''}`} disabled={!car.make}><option value="">Select Model</option>{availableModels.map(m => <option key={m} value={m}>{m}</option>)}</select>{errors.model && <p className={ec}>{errors.model}</p>}</div>
            <div><label className={lc}>Year</label><select value={car.year} onChange={e => updateCar('year', parseInt(e.target.value))} className={ic}>{Array.from({length:15},(_,i)=>2026-i).map(y=><option key={y} value={y}>{y}</option>)}</select></div>
            <div><label className={lc}>Condition</label><select value={car.condition} onChange={e => updateCar('condition', e.target.value)} className={ic}><option value="new">New</option><option value="used">Used</option><option value="certified">Certified Pre-Owned</option></select></div>
            <div><label className={lc}>Price ($) *</label><input type="number" value={car.price||''} onChange={e => updateCar('price', parseInt(e.target.value)||0)} min={1} placeholder="25000" className={`${ic} ${errors.price ? 'border-accent-red' : ''}`} />{errors.price && <p className={ec}>{errors.price}</p>}</div>
            <div><label className={lc}>Mileage</label><input type="number" value={car.mileage||''} onChange={e => updateCar('mileage', parseInt(e.target.value)||0)} min={0} placeholder="15000" className={ic} /></div>
            <div><label className={lc}>Body Type</label><select value={car.bodyType} onChange={e => updateCar('bodyType', e.target.value)} className={ic}>{BODY_TYPES.map(t=><option key={t} value={t}>{t.charAt(0).toUpperCase()+t.slice(1)}</option>)}</select></div>
            <div><label className={lc}>Transmission</label><select value={car.transmission} onChange={e => updateCar('transmission', e.target.value)} className={ic}><option value="automatic">Automatic</option><option value="manual">Manual</option></select></div>
            <div><label className={lc}>Fuel Type</label><select value={car.fuelType} onChange={e => updateCar('fuelType', e.target.value)} className={ic}>{FUEL_TYPES.map(t=><option key={t} value={t}>{t.charAt(0).toUpperCase()+t.slice(1)}</option>)}</select></div>
            <div><label className={lc}>Color *</label><select value={car.color} onChange={e => updateCar('color', e.target.value)} className={`${ic} ${errors.color ? 'border-accent-red' : ''}`}><option value="">Select</option>{COLORS.map(c=><option key={c} value={c}>{c}</option>)}</select>{errors.color && <p className={ec}>{errors.color}</p>}</div>
          </div>
          <div className="mt-5"><label className={lc}>Description *</label><textarea value={car.description} onChange={e => updateCar('description', e.target.value)} rows={4} placeholder="Describe condition, history, notable details..." className={`${ic} resize-none ${errors.description ? 'border-accent-red' : ''}`} />{errors.description && <p className={ec}>{errors.description}</p>}</div>
        </div>
        <div className="bg-white rounded-2xl border border-surface-200/60 shadow-sm p-5 sm:p-7">
          <h3 className="font-display font-bold text-lg text-surface-900 mb-1">Features & Equipment</h3><p className="text-sm text-surface-500 mb-4">Select all that apply</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">{FEATURES.map(f=>(<button key={f} type="button" onClick={()=>toggleFeature(f)} className={`px-3 py-2.5 rounded-xl text-sm font-medium text-left transition-all ${selectedFeatures.includes(f)?'bg-brand-50 border-2 border-brand-500 text-brand-700':'bg-surface-50 border-2 border-transparent text-surface-600 hover:bg-surface-100'}`}><span className="mr-1.5">{selectedFeatures.includes(f)?'\u2713':'+'}</span>{f}</button>))}</div>
        </div>
      </div>)}

      {/* STEP 3: PHOTOS */}
      {step === 3 && (<div className="animate-fade-in"><div className="bg-white rounded-2xl border border-surface-200/60 shadow-sm p-5 sm:p-7">
        <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-lg">{STEPS[2].icon}</div><div><h2 className="font-display font-bold text-lg text-surface-900">Vehicle Photos</h2><p className="text-sm text-surface-500">Up to 10 photos. More photos = 3x more views.</p></div></div>
        {errors.images && <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">{errors.images}</div>}
        <div className="border-2 border-dashed border-surface-300 rounded-2xl p-8 text-center mb-5 hover:border-brand-400 hover:bg-brand-50/30 transition-colors">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-surface-100 flex items-center justify-center"><svg className="w-8 h-8 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" /></svg></div>
          <p className="text-sm text-surface-600 font-medium mb-1">Drag & drop photos or click to upload</p><p className="text-xs text-surface-400">For demo, add image URLs below</p>
        </div>
        <div className="flex gap-2 mb-3"><input type="url" value={newImageUrl} onChange={e=>setNewImageUrl(e.target.value)} placeholder="https://example.com/photo.jpg" onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();addImageUrl();}}} className={`flex-1 ${ic}`} /><button type="button" onClick={addImageUrl} className="px-5 py-3 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap">Add</button></div>
        <button type="button" onClick={()=>{setImageUrls(sampleImages);if(errors.images)setErrors(p=>{const n={...p};delete n.images;return n;});}} className="text-sm text-brand-600 hover:text-brand-700 font-medium mb-4 inline-block">+ Use sample images for demo</button>
        {imageUrls.length > 0 && (<div><p className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2">{imageUrls.length} photo{imageUrls.length!==1?'s':''}</p><div className="grid grid-cols-3 sm:grid-cols-5 gap-2">{imageUrls.map((url,i)=>(<div key={i} className="relative aspect-[4/3] rounded-xl overflow-hidden bg-surface-100 group"><img src={url} alt="" className="w-full h-full object-cover" />{i===0&&<span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-brand-600 text-white text-[10px] font-bold rounded-md uppercase">Main</span>}<button type="button" onClick={()=>removeImage(i)} className="absolute top-1.5 right-1.5 w-6 h-6 bg-black/60 text-white rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600">&times;</button></div>))}</div></div>)}
      </div></div>)}

      {/* STEP 4: REVIEW */}
      {step === 4 && (<div className="animate-fade-in space-y-5"><div className="bg-white rounded-2xl border border-surface-200/60 shadow-sm p-5 sm:p-7">
        <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-lg font-bold text-green-600">{STEPS[3].icon}</div><div><h2 className="font-display font-bold text-lg text-surface-900">Review Your Listing</h2><p className="text-sm text-surface-500">Make sure everything looks good before payment</p></div></div>
        <div className="border border-surface-200 rounded-2xl overflow-hidden mb-6">
          {imageUrls.length > 0 && <div className="aspect-[16/8] bg-surface-100 overflow-hidden"><img src={imageUrls[0]} alt="Preview" className="w-full h-full object-cover" /></div>}
          <div className="p-5"><h3 className="font-display font-extrabold text-2xl text-surface-900 mb-1">{car.year} {car.make} {car.model}</h3><p className="font-display font-extrabold text-3xl text-brand-700 mb-4">{car.price > 0 ? formatPrice(car.price) : '$0'}</p>
            <div className="flex flex-wrap gap-2 mb-4">{[car.mileage>0?`${car.mileage.toLocaleString()} mi`:null,car.transmission,car.fuelType,car.bodyType,car.color,car.condition].filter(Boolean).map((t,i)=>(<span key={i} className="px-2.5 py-1 bg-surface-100 text-surface-600 text-xs font-medium rounded-lg capitalize">{t}</span>))}</div>
            {car.description && <p className="text-sm text-surface-600 leading-relaxed line-clamp-3">{car.description}</p>}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-surface-50 rounded-xl p-4"><div className="flex items-center justify-between mb-3"><h4 className="font-display font-bold text-sm text-surface-700 uppercase tracking-wider">Contact</h4><button onClick={()=>setStep(1)} className="text-xs font-semibold text-brand-600 hover:text-brand-700">Edit</button></div><div className="space-y-1.5 text-sm text-surface-600"><p><span className="text-surface-400">Name:</span> {contact.fullName}</p>{contact.businessName&&<p><span className="text-surface-400">Business:</span> {contact.businessName}</p>}<p><span className="text-surface-400">Email:</span> {contact.email}</p><p><span className="text-surface-400">Phone:</span> {contact.phone}</p><p><span className="text-surface-400">Location:</span> {contact.city}, {contact.state}</p></div></div>
          <div className="bg-surface-50 rounded-xl p-4"><div className="flex items-center justify-between mb-3"><h4 className="font-display font-bold text-sm text-surface-700 uppercase tracking-wider">Vehicle</h4><button onClick={()=>setStep(2)} className="text-xs font-semibold text-brand-600 hover:text-brand-700">Edit</button></div><div className="space-y-1.5 text-sm text-surface-600"><p><span className="text-surface-400">Vehicle:</span> {car.year} {car.make} {car.model}</p><p><span className="text-surface-400">Price:</span> {formatPrice(car.price)}</p><p><span className="text-surface-400">Mileage:</span> {car.mileage.toLocaleString()} mi</p><p><span className="text-surface-400">Features:</span> {selectedFeatures.length} selected</p></div></div>
        </div>
        <div className="mt-5 bg-surface-50 rounded-xl p-4"><div className="flex items-center justify-between mb-3"><h4 className="font-display font-bold text-sm text-surface-700 uppercase tracking-wider">Photos ({imageUrls.length})</h4><button onClick={()=>setStep(3)} className="text-xs font-semibold text-brand-600 hover:text-brand-700">Edit</button></div><div className="flex gap-2 overflow-x-auto">{imageUrls.map((url,i)=>(<div key={i} className="flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden bg-surface-200"><img src={url} alt="" className="w-full h-full object-cover" /></div>))}</div></div>
      </div></div>)}

      {/* STEP 5: PAYMENT */}
      {step === 5 && (<div className="animate-fade-in space-y-5">
        <div className="bg-white rounded-2xl border border-surface-200/60 shadow-sm p-5 sm:p-7">
          <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-lg">{STEPS[4].icon}</div><div><h2 className="font-display font-bold text-lg text-surface-900">Choose Your Plan</h2><p className="text-sm text-surface-500">Select a listing plan</p></div></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button onClick={()=>setListingPlan('standard')} className={`relative text-left p-5 rounded-2xl border-2 transition-all ${listingPlan==='standard'?'border-brand-500 bg-brand-50/50 shadow-md':'border-surface-200 hover:border-surface-300'}`}>
              {listingPlan==='standard'&&<div className="absolute top-3 right-3 w-6 h-6 bg-brand-500 rounded-full flex items-center justify-center"><svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg></div>}
              <h3 className="font-display font-bold text-surface-900 mb-1">Standard</h3><p className="font-display font-extrabold text-2xl text-brand-700 mb-2">${LISTING_FEE}</p><p className="text-xs text-surface-500">30-day listing, search results, contact visible</p>
            </button>
            <button onClick={()=>setListingPlan('featured')} className={`relative text-left p-5 rounded-2xl border-2 transition-all ${listingPlan==='featured'?'border-amber-500 bg-amber-50/50 shadow-md':'border-surface-200 hover:border-surface-300'}`}>
              <span className="absolute -top-2.5 left-4 px-2.5 py-0.5 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-full">Popular</span>
              {listingPlan==='featured'&&<div className="absolute top-3 right-3 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center"><svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg></div>}
              <h3 className="font-display font-bold text-surface-900 mb-1">Featured</h3><p className="font-display font-extrabold text-2xl text-amber-600 mb-2">${FEATURED_FEE}</p><p className="text-xs text-surface-500">60-day, priority placement, featured badge, 5x visibility</p>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-surface-200/60 shadow-sm p-5 sm:p-7">
          <h3 className="font-display font-bold text-lg text-surface-900 mb-1">Payment Details</h3><p className="text-sm text-surface-500 mb-5">Secure checkout powered by Stripe.</p>
          <div className="space-y-4">
            <div><label className={lc}>Cardholder Name</label><input type="text" value={cardHolder} onChange={e=>setCardHolder(e.target.value)} placeholder="Name on card" className={ic} /></div>
            <div><label className={lc}>Card Details</label>
              <div className="px-4 py-3.5 bg-surface-50 border border-surface-200 rounded-xl flex items-center gap-3">
                <div className="flex gap-1.5"><div className="w-8 h-5 bg-blue-600 rounded text-white text-[8px] font-bold flex items-center justify-center">VISA</div><div className="w-8 h-5 bg-red-500 rounded text-white text-[8px] font-bold flex items-center justify-center">MC</div><div className="w-8 h-5 bg-blue-400 rounded text-white text-[8px] font-bold flex items-center justify-center">AMEX</div></div>
                <span className="text-sm text-surface-400 flex-1">Stripe CardElement renders here</span>
                <svg className="w-5 h-5 text-surface-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
              </div>
              <p className="text-xs text-surface-400 mt-1.5">Replace with <code className="bg-surface-100 px-1 py-0.5 rounded text-xs">&lt;CardElement /&gt;</code> from <code className="bg-surface-100 px-1 py-0.5 rounded text-xs">@stripe/react-stripe-js</code></p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-surface-50 rounded-xl">
            <h4 className="font-display font-bold text-sm text-surface-700 uppercase tracking-wider mb-3">Order Summary</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-surface-600">{car.year} {car.make} {car.model}</span><span className="text-surface-400">Listing</span></div>
              <div className="flex justify-between"><span className="text-surface-600">{listingPlan==='featured'?'Featured':'Standard'} Plan</span><span className="font-semibold text-surface-800">${totalFee.toFixed(2)}</span></div>
              <div className="border-t border-surface-200 pt-2 mt-2 flex justify-between"><span className="font-bold text-surface-900">Total</span><span className="font-display font-extrabold text-lg text-brand-700">${totalFee.toFixed(2)}</span></div>
            </div>
          </div>

          <label className="flex items-start gap-3 mt-5 cursor-pointer"><input type="checkbox" checked={agreedToTerms} onChange={e=>{setAgreedToTerms(e.target.checked);if(errors.terms)setErrors(p=>{const n={...p};delete n.terms;return n;});}} className="mt-1 w-4 h-4 rounded border-surface-300 text-brand-600" /><span className="text-sm text-surface-600">I agree to the <span className="text-brand-600 font-medium">Terms of Service</span> and <span className="text-brand-600 font-medium">Listing Policy</span>.</span></label>
          {errors.terms && <p className={`${ec} mt-1 ml-7`}>{errors.terms}</p>}

          <div className="flex items-center gap-4 mt-5 pt-5 border-t border-surface-100">
            <span className="flex items-center gap-1.5 text-xs text-surface-400"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>SSL Encrypted</span>
            <span className="flex items-center gap-1.5 text-xs text-surface-400"><span className="font-bold text-[10px] bg-surface-200 px-1.5 py-0.5 rounded">stripe</span>Powered by Stripe</span>
          </div>
        </div>
      </div>)}

      {/* NAV BUTTONS */}
      <div className="mt-8 flex items-center justify-between">
        {step > 1 ? (
          <button onClick={prevStep} className="flex items-center gap-2 px-5 py-3 text-surface-600 hover:text-surface-800 font-medium rounded-xl hover:bg-surface-100 transition-colors"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>Back</button>
        ) : (
          <Link href="/" className="flex items-center gap-2 px-5 py-3 text-surface-600 hover:text-surface-800 font-medium rounded-xl hover:bg-surface-100 transition-colors">Cancel</Link>
        )}
        {step < 5 ? (
          <button onClick={nextStep} className="flex items-center gap-2 px-7 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl transition-colors shadow-sm shadow-brand-600/20">{step===4?'Proceed to Payment':'Continue'}<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg></button>
        ) : (
          <button onClick={handlePayAndPublish} disabled={paymentProcessing} className="flex items-center gap-2 px-7 py-3.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-semibold rounded-xl transition-colors shadow-sm shadow-emerald-600/20">
            {paymentProcessing ? (<><svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4} /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Processing...</>) : (<><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>Pay ${totalFee.toFixed(2)} & Publish</>)}
          </button>
        )}
      </div>
    </div>
  );
}
