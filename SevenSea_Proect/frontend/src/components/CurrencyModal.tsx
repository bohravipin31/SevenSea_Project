import React, { useState } from 'react';
import { CURRENCIES, Currency, useCurrency } from '../context/CurrencyContext';

interface CurrencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CurrencyModal: React.FC<CurrencyModalProps> = ({ isOpen, onClose }) => {
  const { currency, setCurrency } = useCurrency();
  const [search, setSearch] = useState('');

  const filtered = CURRENCIES.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.code.toLowerCase().includes(search.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className="fixed z-50 inset-0 flex items-center justify-center bg-black/40 transition-all duration-300 animate-modal-fadein">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-0 relative border border-black animate-modal-popin">
        {/* Header */}
        <div className="flex items-center justify-between px-8 pt-7 pb-3 border-b border-black">
          <h2 className="text-2xl font-extrabold text-black tracking-tight">Select currency</h2>
          <button
            className="flex items-center justify-center w-10 h-10 rounded-full border border-black bg-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-black shadow-sm hover:bg-gray-50"
            onClick={onClose}
            aria-label="Close"
            tabIndex={0}
          >
            <span className="text-2xl font-extrabold text-black">×</span>
          </button>
        </div>
        {/* Info Text */}
        <p className="px-8 text-xs text-gray-500 mb-3 mt-2">Where applicable, prices will be converted to—and shown in—the currency you select. The currency you pay in may differ based on your reservation, and a service fee may also apply.</p>
        {/* Search Input as ComboBox */}
        <div className="px-8 pt-5 pb-2">
          <div className="relative">
            <input
              className="border border-black bg-white rounded-xl w-full px-4 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-black placeholder-gray-400 text-black transition-all duration-200 shadow-sm pr-10"
              placeholder="Search currencies..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              autoFocus
              aria-label="Search currencies"
            />
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
          </div>
        </div>
        {/* Currency List Modern Selector */}
        <div className="max-h-80 overflow-y-auto px-4 pb-6 flex flex-col gap-3 custom-scrollbar">
          {filtered.length === 0 && (
            <div className="text-center text-gray-400 py-8">No currencies found.</div>
          )}
          {filtered.map(cur => (
            <button
              key={cur.code}
              onClick={() => { setCurrency(cur); onClose(); }}
              className={`group w-full text-left flex items-center gap-4 px-5 py-3 rounded-2xl border border-black bg-white shadow-sm transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-black hover:shadow-xl hover:-translate-y-0.5 active:scale-98 cursor-pointer relative
                ${currency.code === cur.code ? 'border-2 border-black bg-gray-50 shadow-lg font-bold' : ''}
              `}
              tabIndex={0}
            >
              <span className="text-2xl font-extrabold w-10 text-center text-black drop-shadow-sm">{cur.symbol}</span>
              <div className="flex flex-col">
                <span className="font-semibold text-black tracking-tight text-base leading-tight">{cur.name}</span>
                <span className="text-xs text-gray-500 group-hover:text-black font-mono tracking-widest mt-0.5">{cur.code}</span>
              </div>
              {currency.code === cur.code && (
                <span className="ml-auto flex items-center gap-1 px-2 py-1 rounded-lg bg-black text-white text-xs font-semibold shadow transition-all duration-150">
                  <svg className="w-4 h-4 mr-0.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><polyline points="20 6 10 18 4 12" /></svg>
                  Selected
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      <style>{`
        .animate-modal-fadein { animation: modalFadeIn 0.25s cubic-bezier(.36,.07,.19,.97) both; }
        .animate-modal-popin { animation: modalPopIn 0.25s cubic-bezier(.36,.07,.19,.97) both; }
        @keyframes modalFadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes modalPopIn { from { opacity:0; transform:scale(0.95); } to { opacity:1; transform:scale(1); } }
        input:focus, button:focus { box-shadow: 0 0 0 2px black !important; border-color: black !important; }
        input:focus-visible, button:focus-visible { outline: none !important; }
        input:focus, button:focus, input:active, button:active { border-color: black !important; box-shadow: 0 0 0 2px black !important; }
        input, button { box-shadow: none !important; border-color: black !important; }
        /* Modern custom scrollbar */
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e5e5e5; border-radius: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
      `}</style>
    </div>
  );
};

export default CurrencyModal;
