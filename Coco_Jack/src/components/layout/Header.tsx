'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { NAV_LINKS, COMPANY_INFO } from '@/data/product';
import { useCartStore } from '@/store/cart';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { items, toggleCart } = useCartStore();

    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? 'bg-white/95 backdrop-blur-md shadow-soft py-3'
                : 'bg-transparent py-5'
                }`}
        >
            <div className="container-custom flex items-center justify-between">
                {/* Logo */}
                <Link href="#home" className="flex items-center">
                    <img
                        src="/images/logo.png"
                        alt="CocoJack - Chocolate & Jackfruit"
                        className={`h-14 md:h-16 w-auto transition-all ${isScrolled ? 'rounded-lg' : ''
                            }`}
                    />
                    <span
                        className={`ml-2 text-xl font-bold tracking-tight transition-colors ${isScrolled ? 'text-chocolate-900' : 'text-white'
                            }`}
                    >
                        {COMPANY_INFO.name}
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`text-sm font-medium transition-colors hover:text-primary-600 ${isScrolled ? 'text-chocolate-700' : 'text-white/90 hover:text-white'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Cart Button */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleCart}
                        className={`relative p-2 rounded-full transition-colors ${isScrolled
                            ? 'hover:bg-surface-100'
                            : 'hover:bg-white/10'
                            }`}
                        aria-label="Open cart"
                    >
                        <svg
                            className={`w-6 h-6 ${isScrolled ? 'text-chocolate-800' : 'text-white'}`}
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        {totalItems > 0 && (
                            <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                                {totalItems}
                            </span>
                        )}
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className={`md:hidden p-2 rounded-lg ${isScrolled ? 'text-chocolate-800' : 'text-white'
                            }`}
                        aria-label="Toggle menu"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t">
                    <nav className="container-custom py-4 flex flex-col gap-2">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="py-3 px-4 text-chocolate-700 hover:bg-surface-100 rounded-lg font-medium transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
}
