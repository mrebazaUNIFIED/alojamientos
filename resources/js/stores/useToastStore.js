import { create } from 'zustand';

const useToastStore = create((set) => ({
    toasts: [],
    
    /**
     * @param {string} title 
     * @param {string} message 
     * @param {'success' | 'error' | 'info' | 'warning'} type 
     * @param {number} duration ms
     */
    addToast: (title, message, type = 'info', duration = 5000) => {
        const id = Math.random().toString(36).substring(2, 9);
        
        set((state) => ({
            toasts: [...state.toasts, { id, title, message, type, duration }]
        }));

        if (duration !== Infinity) {
            setTimeout(() => {
                set((state) => ({
                    toasts: state.toasts.filter((t) => t.id !== id)
                }));
            }, duration);
        }
        
        return id;
    },

    removeToast: (id) => {
        set((state) => ({
            toasts: state.toasts.filter((t) => t.id !== id)
        }));
    }
}));

export default useToastStore;
