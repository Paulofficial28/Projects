'use client';

import { PRODUCT } from '@/data/product';

export default function WhyChooseUs() {
    return (
        <section id="why-choose-us" className="section-padding bg-gradient-to-b from-chocolate-950 to-chocolate-900 text-white">
            <div className="container-custom">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">
                        The Perfect Fusion
                    </span>
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                        Why Choose <span className="text-primary-400">Coco Jack</span>?
                    </h2>
                    <p className="text-white/70 text-lg">
                        Experience the unique combination of chocolate and jackfruit benefits
                    </p>
                </div>

                {/* Benefits Comparison */}
                <div className="max-w-4xl mx-auto mb-16">
                    <div className="bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/10">
                        {/* Table Header */}
                        <div className="grid grid-cols-3 gap-4 p-6 bg-white/5 border-b border-white/10">
                            <div className="font-semibold text-white/60">Benefit</div>
                            <div className="text-center font-semibold text-primary-400">Coco Jack</div>
                            <div className="text-center font-semibold text-white/60">Regular Chocolate</div>
                        </div>

                        {/* Comparison Rows */}
                        {[
                            { feature: 'Vitamin A & C', cocojack: 'Rich ✓', regular: 'Low ✗' },
                            { feature: 'Dietary Fiber', cocojack: 'High ✓', regular: 'Minimal ✗' },
                            { feature: 'Natural Sweetness', cocojack: 'From Jackfruit ✓', regular: 'Added Sugar ✗' },
                            { feature: 'Antioxidants', cocojack: 'Double Source ✓', regular: 'Cocoa Only' },
                            { feature: 'Preservatives', cocojack: 'None ✓', regular: 'Often Added ✗' },
                            { feature: 'Energy Release', cocojack: 'Sustained ✓', regular: 'Quick Spike ✗' },
                        ].map((row, index) => (
                            <div
                                key={index}
                                className={`grid grid-cols-3 gap-4 p-6 ${index % 2 === 0 ? 'bg-white/[0.02]' : ''
                                    }`}
                            >
                                <div className="text-white/80">{row.feature}</div>
                                <div className="text-center text-green-400">{row.cocojack}</div>
                                <div className="text-center text-red-400">{row.regular}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Usage Ideas */}
                <div>
                    <h3 className="text-2xl font-display font-bold text-center mb-10">
                        Endless Ways to <span className="text-primary-400">Enjoy</span>
                    </h3>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {PRODUCT.usageIdeas.map((idea, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-4 bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 hover:border-primary-400/50 transition-colors"
                            >
                                <span className="text-2xl">
                                    {['🥛', '🥤', '🥣', '🧁', '☕', '🍬'][index]}
                                </span>
                                <p className="text-white/80">{idea}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
