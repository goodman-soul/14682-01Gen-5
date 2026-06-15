import { useState, useMemo } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { carModels } from '@/data/carModels';
import { formatPriceRange } from '@/utils/format';

export default function Models() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(carModels.map(m => m.category)));
    return ['全部', ...cats];
  }, []);

  const filteredModels = useMemo(() => {
    return carModels.filter(model => {
      const matchesSearch = model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        model.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === '全部' || model.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="animate-fade-in">
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-brand-gray to-brand-black overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold rounded-full blur-3xl" />
        </div>
        <div className="container relative">
          <div className="text-center max-w-2xl mx-auto animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold text-brand-text mb-4">
              车型中心
            </h1>
            <p className="text-lg text-brand-muted">
              探索星辰汽车全系车型，找到专属于您的座驾
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 bg-brand-black border-y border-brand-lightgray sticky top-16 lg:top-20 z-30">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-sm font-medium rounded-sm whitespace-nowrap transition-all duration-200 ${
                    selectedCategory === cat
                      ? 'bg-brand-gold text-brand-black'
                      : 'bg-brand-gray text-brand-muted hover:text-brand-text hover:bg-brand-lightgray'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted" />
              <input
                type="text"
                placeholder="搜索车型..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-brand-gray border border-brand-lightgray rounded-sm pl-10 pr-4 py-2 text-sm text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-gold transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          {filteredModels.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-brand-muted text-lg">未找到匹配的车型</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredModels.map((model, index) => (
                <Link
                  to="/test-drive"
                  key={model.id}
                  className="group block bg-brand-gray border border-brand-lightgray rounded-sm overflow-hidden card-hover animate-fade-in-up"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-brand-black">
                    <img
                      src={model.imageUrl}
                      alt={model.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 bg-brand-black/70 backdrop-blur-sm text-brand-gold text-xs font-medium rounded-sm">
                        {model.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-brand-muted mb-1">{model.brand}</p>
                    <h3 className="text-xl font-semibold text-brand-text mb-2 group-hover:text-brand-gold transition-colors">
                      {model.name}
                    </h3>
                    <p className="text-lg font-bold text-brand-red mb-4">
                      {formatPriceRange(model.priceMin, model.priceMax)}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {model.features.slice(0, 3).map((f, i) => (
                        <span key={i} className="text-xs px-2 py-0.5 bg-brand-lightgray text-brand-muted rounded-sm">
                          {f}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-brand-lightgray">
                      <span className="text-sm text-brand-gold font-medium">预约试驾</span>
                      <ChevronRight className="w-4 h-4 text-brand-gold group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
