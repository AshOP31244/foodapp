import { CheckCircle, XCircle, Info, X } from 'lucide-react';

interface ToastProps {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
  onRemove: (id: string) => void;
}

const icons = {
  success: <CheckCircle className="w-4 h-4 text-forest-700" />,
  error: <XCircle className="w-4 h-4 text-ember-500" />,
  info: <Info className="w-4 h-4 text-saffron-500" />,
};

const styles = {
  success: 'border-l-4 border-forest-700 bg-green-50',
  error: 'border-l-4 border-ember-500 bg-red-50',
  info: 'border-l-4 border-saffron-500 bg-amber-50',
};

export const Toast = ({ id, message, type, onRemove }: ToastProps) => (
  <div className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg text-sm font-body animate-fade-up ${styles[type]}`}>
    {icons[type]}
    <span className="flex-1 text-charcoal-800">{message}</span>
    <button onClick={() => onRemove(id)} className="text-gray-400 hover:text-gray-600 transition-colors">
      <X className="w-3.5 h-3.5" />
    </button>
  </div>
);

export const ToastContainer = ({ toasts, onRemove }: { toasts: ToastProps[]; onRemove: (id: string) => void }) => (
  <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 min-w-[280px] max-w-sm">
    {toasts.map(t => <Toast key={t.id} {...t} onRemove={onRemove} />)}
  </div>
);
