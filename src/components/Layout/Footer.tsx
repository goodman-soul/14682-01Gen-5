import { Link } from 'react-router-dom';
import { Car, Phone, Mail, MapPin } from 'lucide-react';
import { useCurrentStore } from '@/store/useAppStore';

export default function Footer() {
  const currentStore = useCurrentStore();

  return (
    <footer className="bg-brand-black border-t border-brand-lightgray mt-auto">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-sm bg-gradient-to-br from-brand-gold to-brand-gold/60 flex items-center justify-center">
                <Car className="w-5 h-5 text-brand-black" />
              </div>
              <span className="text-xl font-bold tracking-wider text-brand-text">
                星辰汽车
              </span>
            </Link>
            <p className="text-sm text-brand-muted leading-relaxed">
              星辰汽车集团，致力于为客户提供卓越的豪华汽车产品与服务体验。
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-brand-text mb-4">快速导航</h4>
            <ul className="space-y-2.5">
              {[
                { label: '车型中心', path: '/models' },
                { label: '试驾预约', path: '/test-drive' },
                { label: '金融方案', path: '/finance' },
                { label: '售后服务', path: '/service' },
              ].map(item => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-brand-muted hover:text-brand-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-brand-text mb-4">联系我们</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-gold mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-brand-gold font-medium">{currentStore.phone}</p>
                  <p className="text-xs text-brand-muted">{currentStore.businessHours}</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-brand-gold mt-0.5 flex-shrink-0" />
                <p className="text-sm text-brand-muted">service@star-auto.com</p>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-brand-text mb-4">门店地址</h4>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-brand-gold mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-brand-text">{currentStore.name}</p>
                <p className="text-sm text-brand-muted mt-0.5">{currentStore.address}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-brand-lightgray flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-brand-muted">
            © 2026 星辰汽车集团. 保留所有权利.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-brand-muted hover:text-brand-gold transition-colors">隐私政策</a>
            <a href="#" className="text-xs text-brand-muted hover:text-brand-gold transition-colors">使用条款</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
