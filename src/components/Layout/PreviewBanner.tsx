import { X, Eye } from 'lucide-react';
import { useAppStore, useCurrentStore } from '@/store/useAppStore';
import StoreSelector from './StoreSelector';

export default function PreviewBanner() {
  const isPreviewMode = useAppStore((s) => s.isPreviewMode);
  const exitPreviewMode = useAppStore((s) => s.exitPreviewMode);
  const currentStore = useCurrentStore();

  if (!isPreviewMode) return null;

  return (
    <div className="bg-yellow-500 text-brand-black px-4 py-2">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Eye className="w-5 h-5" />
          <span className="text-sm font-semibold">
            总部预览模式：当前预览
          </span>
          <span className="text-sm font-bold">{currentStore.name}</span>
        </div>
        <div className="flex items-center gap-3">
          <StoreSelector variant="preview" />
          <button
            onClick={exitPreviewMode}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-black/10 hover:bg-brand-black/20 rounded-sm transition-colors text-sm font-medium"
          >
            <X className="w-4 h-4" />
            <span>退出预览</span>
          </button>
        </div>
      </div>
    </div>
  );
}
