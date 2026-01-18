'use client';

import { PRODUCT } from '@/data/product';

export default function Benefits() {
    return (
        <section id="benefits" className="section-padding bg-surface-50">
            <div className="container-custom">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">
                        Why Coco Jack?
                    </span>
                    <h2 className="heading-2 mb-4">
                        The <span className="gradient-text">Healthier</span> Way to Enjoy Chocolate
                    </h2>
                    <p className="text-chocolate-600 text-lg">
                        Made with love and tradition, our chocolate jackfruit mix brings you the best of both worlds -
                        the indulgence of chocolate and the tropical goodness of natural jackfruit.
                    </p>
                </div>

                {/* Benefits Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {PRODUCT.benefits.map((benefit, index) => (
                        <div
                            key={index}
                            className="group card text-center hover:-translate-y-2 transition-all duration-300"
                        >
                            {/* Icon */}
                            <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary-100 to-jackfruit-100 rounded-2xl flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300">
                                {benefit.icon}
                            </div>

                            {/* Content */}
                            <h3 className="heading-3 mb-3">{benefit.title}</h3>
                            <p className="text-chocolate-600 leading-relaxed">
                                {benefit.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Bottom Stats */}
                <div className="mt-20 bg-white rounded-3xl shadow-soft p-8 md:p-12">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <p className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">5000+</p>
                            <p className="text-chocolate-600 font-medium">Happy Customers</p>
                        </div>
                        <div>
                            <p className="text-4xl md:text-5xl font-bold text-jackfruit-600 mb-2">100%</p>
                            <p className="text-chocolate-600 font-medium">Natural Ingredients</p>
                        </div>
                        <div>
                            <p className="text-4xl md:text-5xl font-bold text-chocolate-700 mb-2">0</p>
                            <p className="text-chocolate-600 font-medium">Refined Sugar</p>
                        </div>
                        <div>
                            <p className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">4.9★</p>
                            <p className="text-chocolate-600 font-medium">Customer Rating</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
