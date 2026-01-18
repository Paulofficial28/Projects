'use client';

import { PRODUCT } from '@/data/product';
import { useCartStore } from '@/store/cart';

export default function Products() {
    const { addItem } = useCartStore();

    return (
        <section id="products" className="section-padding bg-white">
            <div className="container-custom">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">
                        Our Product
                    </span>
                    <h2 className="heading-2 mb-4">
                        Choose Your <span className="gradient-text">Perfect Pack</span>
                    </h2>
                    <p className="text-chocolate-600 text-lg">
                        Available in three convenient sizes. The more you buy, the more you save!
                    </p>
                </div>

                {/* Product Cards */}
                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {PRODUCT.variants.map((variant, index) => (
                        <div
                            key={variant.id}
                            className={`relative card border-2 transition-all duration-300 hover:-translate-y-2 ${index === 1
                                ? 'border-primary-500 shadow-glow'
                                : 'border-transparent hover:border-primary-200'
                                }`}
                        >
                            {/* Tag Badge */}
                            <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-semibold ${index === 1
                                ? 'bg-primary-600 text-white'
                                : 'bg-jackfruit-100 text-jackfruit-700'
                                }`}>
                                {variant.tag}
                            </div>

                            {/* Product Image */}
                            <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden bg-surface-100">
                                <img
                                    src={`/images/product-${variant.id}.png`}
                                    alt={`Coco Jack ${variant.size}`}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Size */}
                            <h3 className="text-3xl font-bold text-chocolate-900 text-center mb-2">
                                {variant.size}
                            </h3>

                            {/* Pricing */}
                            <div className="text-center mb-6">
                                <div className="flex items-center justify-center gap-3">
                                    <span className="text-2xl font-bold text-primary-600">
                                        ₹{variant.discountPrice}
                                    </span>
                                    <span className="text-lg text-chocolate-400 line-through">
                                        ₹{variant.price}
                                    </span>
                                </div>
                                <p className="text-sm text-green-600 font-medium mt-1">
                                    Save ₹{variant.savings}
                                </p>
                            </div>

                            {/* Features */}
                            <ul className="space-y-3 mb-8">
                                {[
                                    `${parseInt(variant.size) >= 1000 ? (parseInt(variant.size) / 1000).toFixed(0) + ' Kg' : variant.size} Premium Mix`,
                                    'Free Recipe Book',
                                    variant.id === '1kg' ? 'Free Shipping' : `₹${PRODUCT.shipping.charges} Shipping`,
                                ].map((feature, i) => (
                                    <li key={i} className="flex items-center gap-2 text-chocolate-600">
                                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Add to Cart Button */}
                            <button
                                onClick={() => addItem(variant.id)}
                                className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${index === 1
                                    ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg hover:shadow-xl'
                                    : 'bg-chocolate-100 text-chocolate-800 hover:bg-chocolate-200'
                                    }`}
                            >
                                Add to Cart
                            </button>

                            {/* Stock Status */}
                            {variant.inStock ? (
                                <p className="text-center text-sm text-green-600 mt-3 flex items-center justify-center gap-1">
                                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                    In Stock
                                </p>
                            ) : (
                                <p className="text-center text-sm text-red-500 mt-3">Out of Stock</p>
                            )}
                        </div>
                    ))}
                </div>

                {/* Nutrition Info Teaser */}
                <div className="mt-16 text-center">
                    <div className="inline-flex items-center gap-4 bg-surface-100 rounded-2xl p-6">
                        <div className="text-4xl">📊</div>
                        <div className="text-left">
                            <p className="font-semibold text-chocolate-800">Full Nutrition Facts Available</p>
                            <p className="text-chocolate-600 text-sm">Only 55 calories per serving • Rich in Iron & Minerals</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
