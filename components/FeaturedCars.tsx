import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react'; // Standard for Next.js projects

const CAR_DATA = [
  { id: 1, year: 2024, name: "Toyota RAV4", trim: "XLE Premium • AWD", price: "US$32,500", km: "12.5K km", fuel: "Gasolina", trans: "Auto", badge: "featured", badgeText: "★ Top", img: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=500&q=80" },
  { id: 2, year: 2023, name: "Honda CR-V", trim: "EX-L • Turbo", price: "US$28,900", km: "28K km", fuel: "Gasolina", trans: "Auto", badge: "used", badgeText: "Usado", img: "https://images.unsplash.com/photo-1606611013016-969c19ba27bc?w=500&q=80" },
  { id: 3, year: 2025, name: "Hyundai Tucson", trim: "Limited • Hybrid", price: "US$38,200", km: "0 km", fuel: "Híbrido", trans: "Auto", badge: "new", badgeText: "Nuevo", img: "https://images.unsplash.com/photo-1633695632011-99e0a0f1c529?w=500&q=80" },
  { id: 4, year: 2022, name: "Kia Sportage", trim: "SX Prestige • AWD", price: "US$24,500", km: "35K km", fuel: "Gasolina", trans: "Auto", badge: "used", badgeText: "Usado", img: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=500&q=80" },
  { id: 5, year: 2024, name: "BMW X3", trim: "xDrive30i • M Sport", price: "US$52,800", km: "0 km", fuel: "Gasolina", trans: "Auto", badge: "new", badgeText: "Nuevo", img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=500&q=80" },
  { id: 6, year: 2021, name: "Toyota Corolla", trim: "SE • CVT", price: "US$18,500", km: "42K km", fuel: "Gasolina", trans: "Auto", badge: "used", badgeText: "Usado", img: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=500&q=80" },
  { id: 7, year: 2022, name: "Mazda CX-5", trim: "Grand Touring", price: "US$27,400", km: "22K km", fuel: "Gasolina", trans: "Auto", badge: "used", badgeText: "Usado", img: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=500&q=80" },
  { id: 8, year: 2025, name: "Nissan Kicks", trim: "SV • e-Power", price: "US$24,900", km: "0 km", fuel: "Híbrido", trans: "Auto", badge: "featured", badgeText: "★ Top", img: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=500&q=80" },
];

export default function FeaturedCars() {
  return (
    <section className="max-w-[1200px] mx-auto py-14 px-6 md:px-12 bg-[#0C0E14] text-white">
      <div className="flex items-end justify-between mb-8">
        <h2 className="font-display text-3xl font-extrabold tracking-tight">
          Carros <span className="text-[#E8192C]">Destacados</span>
        </h2>
        <Link href="/inventario" className="text-[#9399AD] hover:text-white text-sm font-medium transition-colors">
          Ver todos →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CAR_DATA.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </section>
  );
}

function CarCard({ car }: { car: typeof CAR_DATA[0] }) {
  const badgeColors = {
    featured: "bg-[#E8192C]/85",
    new: "bg-[#2ECC71]/85",
    used: "bg-[#0C0E14]/60 border border-white/10"
  };

  return (
    <div className="group bg-[#14161E] border border-white/5 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:border-white/15 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
      {/* Image Container */}
      <div className="relative h-[170px] w-full overflow-hidden bg-gradient-to-br from-[#1E2230] to-[#14161E]">
        <div className={`absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-[5px] text-[10.5px] font-bold backdrop-blur-md ${badgeColors[car.badge as keyof typeof badgeColors]}`}>
          {car.badgeText}
        </div>
        <button className="absolute top-2.5 right-2.5 z-10 w-[30px] h-[30px] rounded-full bg-[#0C0E14]/45 backdrop-blur-md border border-white/5 flex items-center justify-center text-[#9399AD] hover:text-[#E8192C] transition-colors">
          <Heart size={14} />
        </button>
        <Image 
          src={car.img} 
          alt={car.name} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Info Container */}
      <div className="p-4">
        <div className="text-[10px] font-bold text-[#E8192C] uppercase tracking-wider">{car.year}</div>
        <div className="font-display text-[15.5px] font-bold mt-0.5 tracking-tight">{car.name}</div>
        <div className="text-xs text-[#6B7084] mt-0.5">{car.trim}</div>
        
        <div className="flex flex-wrap gap-2 mt-2.5">
          {[car.km, car.fuel, car.trans].map((meta) => (
            <span key={meta} className="bg-white/5 border border-white/5 px-2 py-0.5 rounded text-[11px] text-[#6B7084]">
              {meta}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
          <span className="font-display text-lg font-extrabold tracking-tight">{car.price}</span>
          <span className="text-[11px] text-[#E8192C] font-semibold group-hover:tracking-widest transition-all">Ver →</span>
        </div>
      </div>
    </div>
  );
}