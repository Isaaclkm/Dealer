'use client';

import { useState } from 'react';
import { Search, ChevronDown, Plus } from 'lucide-react';

export default function SearchBar() {
  const [activeTab, setActiveTab] = useState('Todos');

  const tabs = ['Todos', 'Nuevos', 'Usados'];
  const popularSearches = ['Toyota RAV4', 'Honda CR-V', 'Hyundai Tucson', 'Kia Sportage'];

  return (
    <div className="relative z-50 max-w-[1200px] mx-auto -mt-11 px-6 md:px-12">
      <div className="bg-[#14161E] border border-white/10 rounded-[18px] p-6 md:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
        
        {/* Top Section: Label & Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-[18px]">
          <div className="flex items-center gap-2 font-display text-[15px] font-bold text-white">
            <Search className="w-[18px] h-[18px] text-[#E8192C] stroke-[2.5]" />
            Busca tu Carro
          </div>
          
          <div className="flex gap-1 bg-white/5 rounded-lg p-1 w-fit">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-[18px] py-1.5 rounded-md text-[12.5px] font-semibold transition-all duration-200 ${
                  activeTab === tab 
                    ? 'bg-white/10 text-white shadow-sm' 
                    : 'text-[#6B7084] hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Fields Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_1fr_auto] gap-2.5 items-end">
          <SearchField label="Marca" options={['Todas', 'Toyota', 'Honda', 'Hyundai', 'Kia', 'BMW']} />
          <SearchField label="Modelo" options={['Todos']} />
          <SearchField label="Tipo" options={['Todos', 'SUV', 'Sedán', 'Camioneta', 'Coupé']} />
          <SearchField label="Año Desde" options={['2015', '2018', '2020', '2022', '2024']} />
          <SearchField label="Precio Hasta" options={['Sin Límite', 'US$15,000', 'US$25,000', 'US$35,000', 'US$50,000']} />
          
          <button className="bg-[#E8192C] hover:bg-[#C41425] text-white px-7 h-[42px] rounded-linear rounded-[9px] text-sm font-bold flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 whitespace-nowrap">
            <Search className="w-4 h-4 stroke-[2.5]" />
            Buscar
          </button>
        </div>

        {/* Bottom Section: Popular & Advanced */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mt-3.5">
          <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-[#6B7084]">
            Popular:
            {popularSearches.map((item) => (
              <a 
                key={item} 
                href="#" 
                className="bg-white/5 border border-white/5 px-2.5 py-1 rounded-md text-[11px] text-[#9399AD] hover:bg-white/10 hover:text-white transition-all"
              >
                {item}
              </a>
            ))}
          </div>
          <a href="#" className="text-[#9399AD] text-xs flex items-center gap-1 hover:text-white transition-colors">
            <Plus className="w-3 h-3" />
            Búsqueda Avanzada
          </a>
        </div>
      </div>
    </div>
  );
}

function SearchField({ label, options }: { label: string; options: string[] }) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-[10px] font-bold text-[#6B7084] uppercase tracking-wider pl-1">
        {label}
      </label>
      <div className="relative group">
        <select className="w-full bg-[#1A1D27] border border-white/10 rounded-[9px] px-3.5 py-2.5 text-[13px] text-white appearance-none cursor-pointer group-hover:border-white/20 transition-colors focus:outline-none focus:ring-1 focus:ring-[#E8192C]/50">
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#6B7084] pointer-events-none" />
      </div>
    </div>
  );
}