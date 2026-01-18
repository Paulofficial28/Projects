'use client';

import { useCartStore } from '@/store/cart';
import { PRODUCT } from '@/data/product';

export default function CartSidebar() {
    const { items, isOpen, closeCart, updateQuantity, removeItem, getSubtotal, getTotal } = useCartStore();

    const subtotal = getSubtotal();
    const shipping = subtotal >= PRODUCT.shipping.freeAbove ? 0 : PRODUCT.shipping.charges;
    const total = getTotal();

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-50 transition-opacity"
                onClick={closeCart}
            />

            {/* Sidebar */}
            <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl animate-slide-in-right flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                    <h2 className="text-xl font-display font-bold text-chocolate-900">
                        Your Cart
                        {items.length > 0 && (
                            <span className="ml-2 text-sm font-normal text-chocolate-500">
                                ({items.reduce((sum, item) => sum + item.quantity, 0)} items)
                            </span>
                        )}
                    </h2>
                    <button
                        onClick={closeCart}
                        className="p-2 hover:bg-surface-100 rounded-full transition-colors"
                        aria-label="Close cart"
                    >
                        <svg className="w-6 h-6 text-chocolate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6">
                    {items.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">🛒</div>
                            <h3 className="text-lg font-semibold text-chocolate-800 mb-2">Your cart is empty</h3>
                            <p className="text-chocolate-500 mb-6">Add some delicious Coco Jack to get started!</p>
                            <button
                                onClick={closeCart}
                                className="btn-primary"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {items.map((item) => {
                                const variant = PRODUCT.variants.find(v => v.id === item.variantId);
                                if (!variant) return null;

                                return (
                                    <div key={item.variantId} className="flex gap-4 bg-surface-50 rounded-xl p-4">
                                        {/* Product Image */}
                                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                                            <img
                                                src={`/images/product-${item.variantId}.png`}
                                                alt={`Coco Jack ${item.size}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>

                                        {/* Product Details */}
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-semibold text-chocolate-800 truncate">
                                                Coco Jack - {item.size}
                                            </h4>
                                            <p className="text-primary-600 font-medium">₹{item.price}</p>

                                            {/* Quantity Controls */}
                                            <div className="flex items-center gap-2 mt-2">
                                                <button
                                                    onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                                                    className="w-8 h-8 rounded-lg bg-white border border-surface-300 flex items-center justify-center hover:bg-surface-100 transition-colors"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                                    </svg>
                                                </button>
                                                <span className="w-8 text-center font-medium">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                                                    className="w-8 h-8 rounded-lg bg-white border border-surface-300 flex items-center justify-center hover:bg-surface-100 transition-colors"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>

                                        {/* Remove Button */}
                                        <button
                                            onClick={() => removeItem(item.variantId)}
                                            className="p-2 text-chocolate-400 hover:text-red-500 transition-colors self-start"
                                            aria-label="Remove item"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Footer - Price Summary & Checkout */}
                {items.length > 0 && (
                    <div className="border-t p-6 bg-surface-50">
                        {/* Free Shipping Progress */}
                        {subtotal < PRODUCT.shipping.freeAbove && (
                            <div className="mb-4">
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-chocolate-600">
                                        Add ₹{PRODUCT.shipping.freeAbove - subtotal} more for free shipping!
                                    </span>
                                    <span className="text-green-600 font-medium">
                                        {Math.round((subtotal / PRODUCT.shipping.freeAbove) * 100)}%
                                    </span>
                                </div>
                                <div className="h-2 bg-surface-200 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-primary-500 to-jackfruit-500 transition-all duration-300"
                                        style={{ width: `${Math.min((subtotal / PRODUCT.shipping.freeAbove) * 100, 100)}%` }}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Price Breakdown */}
                        <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-chocolate-600">
                                <span>Subtotal</span>
                                <span>₹{subtotal}</span>
                            </div>
                            <div className="flex justify-between text-chocolate-600">
                                <span>Shipping</span>
                                <span className={shipping === 0 ? 'text-green-600' : ''}>
                                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                                </span>
                            </div>
                            <div className="flex justify-between text-lg font-bold text-chocolate-900 pt-2 border-t">
                                <span>Total</span>
                                <span>₹{total}</span>
                            </div>
                        </div>

                        {/* Checkout Button */}
                        <button className="w-full btn-primary py-4 text-lg">
                            Proceed to Checkout
                        </button>

                        {/* Trust Badge */}
                        <p className="text-center text-xs text-chocolate-500 mt-4 flex items-center justify-center gap-2">
                            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Secure checkout powered by Razorpay
                        </p>
                    </div>
                )}
            </div>
        </>
    );
}
