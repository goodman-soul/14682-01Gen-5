import { Link } from 'react-router-dom';
import { Car, Navigation, PiggyBank, Wrench } from 'lucide-react';

const entries = [
  {
    label: '车型中心',
    description: '探索全系车型',
    path: '/models',
    icon: Car,
  },
  {
    label: '预约试驾',
    description: '体验驾驶乐趣',
    path: '/test-drive',
    icon: Navigation,
  },
  {
    label: '金融方案',
    description: '灵活购车计划',
    path: '/finance',
    icon: PiggyBank,
  },
  {
    label: '售后服务',
    description: '专业养护支持',
    path: '/service',
    icon: Wrench,
  },
];

export default function QuickEntry() {
  return (
    <section className="section-padding bg-brand-gray/30">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {entries.map((entry, index) => {
            const Icon = entry.icon;
            return (
              <Link
                key={entry.path}
                to={entry.path}
                className="group block bg-brand-gray border border-brand-lightgray p-6 lg:p-8 rounded-sm card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-sm bg-gradient-to-br from-brand-gold to-brand-gold/60 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-brand-black" />
                </div>
                <h3 className="text-lg font-semibold text-brand-text mb-1 group-hover:text-brand-gold transition-colors">
                  {entry.label}
                </h3>
                <p className="text-sm text-brand-muted">{entry.description}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
