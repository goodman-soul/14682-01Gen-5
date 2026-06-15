import { useState, useRef, useEffect } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import { useAppStore, useCurrentStore, useAllStores } from '@/store/useAppStore';

interface StoreSelectorProps {
  variant?: 'header' | 'preview';
}

export default function StoreSelector({ variant = 'header' }: StoreSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const currentStore = useCurrentStore();
  const allStores = useAllStores();
  const isPreviewMode = useAppStore((s) => s.isPreviewMode);
  const setCurrentStore = useAppStore((s) => s.setCurrentStore);
  const setPreviewStore = useAppStore((s) => s.setPreviewStore);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (storeId: string) => {
    if (isPreviewMode) {
      setPreviewStore(storeId);
    } else {
      setCurrentStore(storeId);
    }
    setIsOpen(false);
  };

  const cities = Array.from(new Set(allStores.map(s => s.city)));

  const baseClasses = variant === 'preview'
    ? 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
    : 'bg-brand-gray text-brand-text border border-brand-lightgray hover:bg-brand-lightgray';

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-4 py-2 rounded-sm transition-all duration-200 ${baseClasses} ${isOpen ? 'ring-2 ring-brand-gold' : ''}`}
      >
        <MapPin className="w-4 h-4 text-brand-gold" />
        <span className="text-sm font-medium">{currentStore.city}</span>
        <span className="text-sm text-brand-muted hidden sm:inline">- {currentStore.name.replace(/^.{2,3}市?/, '').trim()}</span>
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-72 bg-brand-black border border-brand-lightgray rounded-sm shadow-2xl z-50 animate-slide-in overflow-hidden">
          <div className="p-3 border-b border-brand-lightgray">
            <p className="text-xs text-brand-muted mb-2">选择城市门店</p>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {cities.map(city => (
              <div key={city}>
                <div className="px-4 py-2 bg-brand-gray/50 text-xs text-brand-gold font-medium">
                  {city}
                </div>
                {allStores.filter(s => s.city === city).map(store => (
                  <button
                    key={store.id}
                    onClick={() => handleSelect(store.id)}
                    className={`w-full text-left px-5 py-3 transition-colors duration-150 ${
                      currentStore.id === store.id
                        ? 'bg-brand-gold/20 text-brand-gold border-l-2 border-brand-gold'
                        : 'hover:bg-brand-lightgray text-brand-text border-l-2 border-transparent'
                    }`}
                  >
                    <p className="text-sm font-medium">{store.name}</p>
                    <p className="text-xs text-brand-muted mt-0.5">{store.address}</p>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
