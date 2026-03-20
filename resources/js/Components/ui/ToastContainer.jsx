import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    CheckCircle, 
    XCircle, 
    Info, 
    AlertTriangle, 
    X 
} from 'lucide-react';
import useToastStore from '@/stores/useToastStore';

const TOAST_STYLES = {
    success: {
        bg: 'bg-green-50',
        border: 'border-green-100',
        icon: CheckCircle,
        iconColor: 'text-green-500',
        titleColor: 'text-green-900',
        msgColor: 'text-green-700',
        progress: 'bg-green-500'
    },
    error: {
        bg: 'bg-red-50',
        border: 'border-red-100',
        icon: XCircle,
        iconColor: 'text-red-500',
        titleColor: 'text-red-900',
        msgColor: 'text-red-700',
        progress: 'bg-red-500'
    },
    info: {
        bg: 'bg-blue-50',
        border: 'border-blue-100',
        icon: Info,
        iconColor: 'text-blue-500',
        titleColor: 'text-blue-900',
        msgColor: 'text-blue-700',
        progress: 'bg-blue-500'
    },
    warning: {
        bg: 'bg-amber-50',
        border: 'border-amber-100',
        icon: AlertTriangle,
        iconColor: 'text-amber-500',
        titleColor: 'text-amber-900',
        msgColor: 'text-amber-700',
        progress: 'bg-amber-500'
    }
};

const ToastItem = ({ toast }) => {
    const { removeToast } = useToastStore();
    const style = TOAST_STYLES[toast.type] || TOAST_STYLES.info;
    const Icon = style.icon;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
            className={`pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-2xl border ${style.border} ${style.bg} p-4 shadow-xl shadow-black/5 ring-1 ring-black/[0.05] mb-3`}
        >
            <div className="flex items-start gap-3">
                <div className={`mt-0.5 shrink-0 ${style.iconColor}`}>
                    <Icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className={`text-sm font-black ${style.titleColor} truncate`}>
                        {toast.title}
                    </h3>
                    <p className={`mt-1 text-xs font-medium leading-relaxed ${style.msgColor}`}>
                        {toast.message}
                    </p>
                </div>
                <button
                    onClick={() => removeToast(toast.id)}
                    className="shrink-0 p-1 text-slate-400 hover:text-slate-600 transition-colors"
                >
                    <X size={16} />
                </button>
            </div>

            {/* Progress Bar (Optional) */}
            {toast.duration !== Infinity && (
                <motion.div
                    initial={{ width: '100%' }}
                    animate={{ width: 0 }}
                    transition={{ duration: toast.duration / 1000, ease: 'linear' }}
                    className={`absolute bottom-0 left-0 h-1 ${style.progress} opacity-40`}
                />
            )}
        </motion.div>
    );
};

export default function ToastContainer() {
    const { toasts } = useToastStore();

    return (
        <div 
            className="fixed top-6 right-6 z-[9999] flex flex-col items-end w-full max-w-[400px] pointer-events-none"
        >
            <AnimatePresence mode="popLayout">
                {toasts.map((toast) => (
                    <ToastItem key={toast.id} toast={toast} />
                ))}
            </AnimatePresence>
        </div>
    );
}
