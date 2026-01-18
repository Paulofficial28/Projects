'use client';

import Link from 'next/link';
import { PRODUCT, COMPANY_INFO } from '@/data/product';

export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-hero-pattern" />

            {/* Decorative Elements */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-jackfruit-400/20 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl" />

            {/* Content */}
            <div className="relative z-10 container-custom py-32 md:py-40">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div className="text-center lg:text-left animate-fade-in">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                            <span className="text-jackfruit-400 font-medium text-sm">
                                ✨ 100% Natural • No Refined Sugar
                            </span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-white leading-tight mb-6">
                            {PRODUCT.name}
                            <span className="block text-jackfruit-400 mt-2">
                                {PRODUCT.tagline}
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="text-lg md:text-xl text-white/80 mb-8 max-w-xl mx-auto lg:mx-0">
                            {PRODUCT.shortDescription}
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Link
                                href="#products"
                                className="btn-primary text-lg px-8 py-4"
                            >
                                Shop Now
                                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                            <Link
                                href="#benefits"
                                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300"
                            >
                                Learn More
                            </Link>
                        </div>

                        {/* Trust Badges */}
                        <div className="flex flex-wrap gap-4 justify-center lg:justify-start mt-10">
                            {PRODUCT.certifications.slice(0, 3).map((cert, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-2 rounded-lg"
                                >
                                    <svg className="w-4 h-4 text-jackfruit-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span className="text-white/90 text-sm">{cert}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Product Image */}
                    <div className="relative flex justify-center lg:justify-end animate-slide-up">
                        {/* Glow Effect */}
                        <div className="absolute inset-0 bg-gradient-to-b from-jackfruit-400/30 to-transparent rounded-full blur-3xl scale-75" />

                        {/* Product Image */}
                        <div className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px]">
                            <img
                                src="/images/hero-product.png"
                                alt="Coco Jack - Chocolate Jackfruit Powder"
                                className="w-full h-full object-cover rounded-3xl shadow-2xl"
                            />

                            {/* Price Tag */}
                            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-lg p-4 animate-bounce">
                                <p className="text-sm text-chocolate-600 font-medium">Starting at</p>
                                <p className="text-2xl font-bold text-chocolate-900">
                                    ₹{PRODUCT.variants[0].discountPrice}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                <Link href="#benefits" className="text-white/60 hover:text-white transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </Link>
            </div>
        </section>
    );
}
