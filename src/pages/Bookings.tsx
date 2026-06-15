import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Clock, MapPin, Phone, ChevronDown, ChevronUp, XCircle, CheckCircle2, FileText, CarFront, Wrench, Inbox } from 'lucide-react';
import { useBookingStore } from '@/store/useBookingStore';
import { getStoreById } from '@/data/stores';
import { carModels } from '@/data/carModels';
import { serviceItems } from '@/data/serviceItems';
import { formatDateTime } from '@/utils/validation';
import type { Booking, BookingStatus } from '@/types';

const statusConfig: Record<BookingStatus, { label: string; color: string; bg: string; icon: typeof CheckCircle2 }> = {
  pending: { label: '待确认', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/30', icon: Clock },
  confirmed: { label: '已确认', color: 'text-green-500', bg: 'bg-green-500/10 border-green-500/30', icon: CheckCircle2 },
  cancelled: { label: '已取消', color: 'text-brand-muted', bg: 'bg-brand-lightgray/50 border-brand-lightgray', icon: XCircle },
};

export default function Bookings() {
  const bookings = useBookingStore((s) => s.bookings);
  const cancelBooking = useBookingStore((s) => s.cancelBooking);
  const [filter, setFilter] = useState<'all' | 'test-drive' | 'service'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredBookings = bookings.filter((b) => {
    if (filter === 'all') return true;
    return b.type === filter;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getBookingSummary = (booking: Booking) => {
    if (booking.type === 'test-drive') {
      const car = carModels.find((m) => m.id === booking.carModelId);
      return {
        icon: CarFront,
        title: '试驾预约',
        subtitle: car ? `${car.brand} ${car.name}` : '未知车型',
      };
    } else {
      const item = serviceItems.find((s) => s.id === booking.serviceItemId);
      return {
        icon: Wrench,
        title: '售后服务',
        subtitle: item?.name || '未知服务',
      };
    }
  };

  return (
    <div className="animate-fade-in">
      <section className="relative py-16 lg:py-20 bg-gradient-to-b from-brand-gray to-brand-black overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-gold rounded-full blur-3xl" />
        </div>
        <div className="container relative">
          <div className="text-center max-w-2xl mx-auto animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl font-bold text-brand-text mb-3">我的预约</h1>
            <p className="text-brand-muted">查看所有试驾和售后服务预约记录</p>
          </div>
        </div>
      </section>

      <section className="section-padding pt-10">
        <div className="container">
          <div className="flex flex-wrap gap-2 mb-8 pb-6 border-b border-brand-lightgray">
            {[
              { key: 'all', label: '全部', count: bookings.length },
              { key: 'test-drive', label: '试驾预约', count: bookings.filter((b) => b.type === 'test-drive').length },
              { key: 'service', label: '售后服务', count: bookings.filter((b) => b.type === 'service').length },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setFilter(item.key as typeof filter)}
                className={`px-5 py-2 text-sm font-medium rounded-sm transition-all duration-200 ${
                  filter === item.key
                    ? 'bg-brand-gold text-brand-black'
                    : 'bg-brand-gray text-brand-muted hover:text-brand-text border border-brand-lightgray hover:border-brand-gold/50'
                }`}
              >
                {item.label}
                <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
                  filter === item.key ? 'bg-brand-black/20' : 'bg-brand-lightgray text-brand-muted'
                }`}>
                  {item.count}
                </span>
              </button>
            ))}
          </div>

          {filteredBookings.length === 0 ? (
            <div className="text-center py-24 animate-fade-in">
              <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-brand-gray flex items-center justify-center">
                <Inbox className="w-10 h-10 text-brand-muted" />
              </div>
              <h3 className="text-xl font-semibold text-brand-text mb-2">暂无预约记录</h3>
              <p className="text-brand-muted mb-8 max-w-md mx-auto">
                您还没有任何{filter === 'all' ? '' : filter === 'test-drive' ? '试驾' : '售后'}预约记录，立即预约体验专业服务吧
              </p>
              <div className="flex gap-4 justify-center">
                <Link to="/test-drive" className="btn-primary">预约试驾</Link>
                <Link to="/service" className="btn-outline">预约售后</Link>
              </div>
            </div>
          ) : (
            <div className="space-y-4 max-w-4xl mx-auto">
              {filteredBookings.map((booking, index) => {
                const summary = getBookingSummary(booking);
                const Icon = summary.icon;
                const store = getStoreById(booking.storeId);
                const status = statusConfig[booking.status];
                const StatusIcon = status.icon;
                const isExpanded = expandedId === booking.id;

                return (
                  <div
                    key={booking.id}
                    className="bg-brand-gray border border-brand-lightgray rounded-sm overflow-hidden animate-fade-in-up"
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <button
                      onClick={() => toggleExpand(booking.id)}
                      className="w-full flex items-center gap-4 p-5 hover:bg-brand-lightgray/30 transition-colors text-left"
                    >
                      <div className={`w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0 ${
                        booking.status === 'cancelled' ? 'bg-brand-lightgray' : 'bg-brand-gold/10'
                      }`}>
                        <Icon className={`w-6 h-6 ${booking.status === 'cancelled' ? 'text-brand-muted' : 'text-brand-gold'}`} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-3 mb-1">
                          <h3 className="text-base font-semibold text-brand-text">{summary.title}</h3>
                          <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-sm border ${status.bg} ${status.color}`}>
                            <StatusIcon className="w-3 h-3" />
                            {status.label}
                          </span>
                        </div>
                        <p className="text-sm text-brand-muted truncate">{summary.subtitle} · {store?.name}</p>
                      </div>

                      <div className="hidden md:block text-right mr-4">
                        <p className="text-sm text-brand-text font-medium">{formatDateTime(booking.preferredDate)}</p>
                        <p className="text-xs text-brand-muted mt-1">{booking.name} · {booking.phone}</p>
                      </div>

                      <div className={`transition-transform duration-200 flex-shrink-0 ${isExpanded ? 'rotate-180' : ''}`}>
                        <ChevronDown className="w-5 h-5 text-brand-muted" />
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="border-t border-brand-lightgray p-5 bg-brand-black/30 animate-slide-in">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-6">
                          <div className="flex items-start gap-3">
                            <FileText className="w-4 h-4 text-brand-gold mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-xs text-brand-muted mb-0.5">预约编号</p>
                              <p className="text-sm text-brand-text font-mono">{booking.id}</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Clock className="w-4 h-4 text-brand-gold mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-xs text-brand-muted mb-0.5">提交时间</p>
                              <p className="text-sm text-brand-text">{formatDateTime(booking.createdAt)}</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <CalendarDays className="w-4 h-4 text-brand-gold mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-xs text-brand-muted mb-0.5">到店时间</p>
                              <p className="text-sm text-brand-text">{formatDateTime(booking.preferredDate)}</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <MapPin className="w-4 h-4 text-brand-gold mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-xs text-brand-muted mb-0.5">服务门店</p>
                              <p className="text-sm text-brand-text">{store?.name}</p>
                              <p className="text-xs text-brand-muted">{store?.address}</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Phone className="w-4 h-4 text-brand-gold mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-xs text-brand-muted mb-0.5">门店电话</p>
                              <a href={`tel:${store?.phone}`} className="text-sm text-brand-gold hover:text-yellow-500 transition-colors">
                                {store?.phone}
                              </a>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 pt-4 border-t border-brand-lightgray/50">
                          {booking.status === 'pending' && (
                            <button
                              onClick={() => cancelBooking(booking.id)}
                              className="px-4 py-2 text-sm font-medium text-brand-muted border border-brand-lightgray hover:border-brand-red hover:text-brand-red rounded-sm transition-colors flex items-center gap-2"
                            >
                              <XCircle className="w-4 h-4" />
                              取消预约
                            </button>
                          )}
                          {booking.type === 'test-drive' ? (
                            <Link to="/test-drive" className="px-4 py-2 text-sm font-medium text-brand-gold border border-brand-gold/50 hover:bg-brand-gold hover:text-brand-black rounded-sm transition-colors">
                              再次预约试驾
                            </Link>
                          ) : (
                            <Link to="/service" className="px-4 py-2 text-sm font-medium text-brand-gold border border-brand-gold/50 hover:bg-brand-gold hover:text-brand-black rounded-sm transition-colors">
                              再次预约售后
                            </Link>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
