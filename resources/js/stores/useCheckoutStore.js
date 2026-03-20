import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCheckoutStore = create(
    persist(
        (set, get) => ({
            // Checkout Data
            checkoutData: null,

            // Actions
            setCheckoutData: (data) => {
                const { property, room, checkIn, checkOut, guests } = data;
                
                // Calculate nights
                const start = new Date(checkIn);
                const end = new Date(checkOut);
                
                // Reset hours to correctly calculate days regardless of timezone
                start.setHours(0,0,0,0);
                end.setHours(0,0,0,0);
                
                let nights = Math.round((end - start) / (1000 * 60 * 60 * 24));
                if (nights < 1) nights = 1;

                // Calculate Pricing
                const basePrice = Number(room.base_price) || 0;
                const subtotal = basePrice * nights;
                const guestFee = subtotal * 0.10; // 10% platform fee
                const taxes = subtotal * 0.18;    // 18% IGV
                const total = subtotal + guestFee + taxes;
                const checkInStr = start.toISOString().split("T")[0];
                const checkOutStr = end.toISOString().split("T")[0];

                set({
                    checkoutData: {
                        property,
                        room,
                        dates: { 
                            checkIn: checkInStr, 
                            checkOut: checkOutStr 
                        },
                        guests,
                        pricing: {
                            subtotal,
                            guestFee,
                            taxes,
                            total,
                            nights
                        }
                    }
                });
            },

            clearCheckout: () => set({
                checkoutData: null
            })
        }),
        {
            name: 'checkout-store',
        }
    )
);

export default useCheckoutStore;
