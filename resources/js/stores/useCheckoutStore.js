import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCheckoutStore = create(
    persist(
        (set, get) => ({
            // Checkout Data
            property: null,   // { id, name, location, image }
            room: null,       // { id, name, base_price, category_name }
            dates: {
                checkIn: null,
                checkOut: null,
            },
            guests: 1,
            nights: 0,
            
            // Pricing break down
            subtotal: 0,
            guestFee: 0,
            taxes: 0,
            totalPrice: 0,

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
                const guestFee = subtotal * 0.10; // 10% platform fee for example
                const taxes = subtotal * 0.18;    // 18% IGV for example
                const totalPrice = subtotal + guestFee + taxes;

                set({
                    property,
                    room,
                    dates: { checkIn, checkOut },
                    guests,
                    nights,
                    subtotal,
                    guestFee,
                    taxes,
                    totalPrice
                });
            },

            clearCheckout: () => set({
                property: null,
                room: null,
                dates: { checkIn: null, checkOut: null },
                guests: 1,
                nights: 0,
                subtotal: 0,
                guestFee: 0,
                taxes: 0,
                totalPrice: 0,
            })
        }),
        {
            name: 'checkout-store',
        }
    )
);

export default useCheckoutStore;
