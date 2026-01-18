'use client';

import { useState } from 'react';
import { FAQ_DATA } from '@/data/product';

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="section-padding bg-surface-50">
            <div className="container-custom">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">
                        Got Questions?
                    </span>
                    <h2 className="heading-2 mb-4">
                        Frequently Asked <span className="gradient-text">Questions</span>
                    </h2>
                    <p className="text-chocolate-600 text-lg">
                        Everything you need to know about Coco Jack
                    </p>
                </div>

                {/* FAQ Accordion */}
                <div className="max-w-3xl mx-auto space-y-4">
                    {FAQ_DATA.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-soft overflow-hidden"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left hover:bg-surface-50 transition-colors"
                            >
                                <h3 className="font-semibold text-chocolate-800 text-lg pr-4">
                                    {faq.question}
                                </h3>
                                <svg
                                    className={`w-6 h-6 text-primary-600 flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''
                                        }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96' : 'max-h-0'
                                    }`}
                            >
                                <p className="px-6 pb-6 text-chocolate-600 leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Still Have Questions */}
                <div className="text-center mt-12">
                    <p className="text-chocolate-600 mb-4">Still have questions?</p>
                    <a
                        href="#contact"
                        className="btn-secondary"
                    >
                        Contact Us
                    </a>
                </div>
            </div>
        </section>
    );
}
