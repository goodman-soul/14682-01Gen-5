import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from '@/components/Layout/Header';
import Footer from '@/components/Layout/Footer';
import PreviewBanner from '@/components/Layout/PreviewBanner';
import Home from '@/pages/Home';
import Models from '@/pages/Models';
import TestDrive from '@/pages/TestDrive';
import Finance from '@/pages/Finance';
import Service from '@/pages/Service';
import Bookings from '@/pages/Bookings';
import { useAppStore } from '@/store/useAppStore';

function AppContent() {
  const enterPreviewMode = useAppStore((s) => s.enterPreviewMode);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('preview') === '1') {
      enterPreviewMode();
    }
  }, [enterPreviewMode]);

  return (
    <div className="min-h-screen flex flex-col bg-brand-black">
      <PreviewBanner />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/models" element={<Models />} />
          <Route path="/test-drive" element={<TestDrive />} />
          <Route path="/finance" element={<Finance />} />
          <Route path="/service" element={<Service />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
