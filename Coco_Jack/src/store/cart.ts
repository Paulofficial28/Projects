import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem } from '@/types';
import { PRODUCT } from '@/data/product';

interface CartState {
    items: CartItem[];
    isOpen: boolean;
    addItem: (variantId: string) => void;
    removeItem: (variantId: string) => void;
    updateQuantity: (variantId: string, quantity: number) => void;
    clearCart: () => void;
    toggleCart: () => void;
    openCart: () => void;
    closeCart: () => void;
    getTotal: () => number;
    getSubtotal: () => number;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            isOpen: false,

            addItem: (variantId: string) => {
                const variant = PRODUCT.variants.find(v => v.id === variantId);
                if (!variant) return;

                set((state) => {
                    const existingItem = state.items.find(item => item.variantId === variantId);

                    if (existingItem) {
                        return {
                            items: state.items.map(item =>
                                item.variantId === variantId
                                    ? { ...item, quantity: item.quantity + 1 }
                                    : item
                            ),
                            isOpen: true,
                        };
                    }

                    return {
                        items: [
                            ...state.items,
                            {
                                variantId,
                                size: variant.size,
                                quantity: 1,
                                price: variant.discountPrice,
                            }
                        ],
                        isOpen: true,
                    };
                });
            },

            removeItem: (variantId: string) => {
                set((state) => ({
                    items: state.items.filter(item => item.variantId !== variantId),
                }));
            },

            updateQuantity: (variantId: string, quantity: number) => {
                if (quantity < 1) {
                    get().removeItem(variantId);
                    return;
                }

                set((state) => ({
                    items: state.items.map(item =>
                        item.variantId === variantId
                            ? { ...item, quantity }
                            : item
                    ),
                }));
            },

            clearCart: () => set({ items: [] }),

            toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
            openCart: () => set({ isOpen: true }),
            closeCart: () => set({ isOpen: false }),

            getSubtotal: () => {
                return get().items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            },

            getTotal: () => {
                const subtotal = get().getSubtotal();
                const shipping = subtotal >= PRODUCT.shipping.freeAbove ? 0 : PRODUCT.shipping.charges;
                return subtotal + shipping;
            },
        }),
        {
            name: 'coco-jack-cart',
            partialize: (state) => ({ items: state.items }),
        }
    )
);
