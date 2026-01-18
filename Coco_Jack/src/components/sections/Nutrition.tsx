'use client';

import { PRODUCT } from '@/data/product';

export default function Nutrition() {
    const nutrition = PRODUCT.nutritionFacts.perServing;

    return (
        <section id="nutrition" className="section-padding bg-white">
            <div className="container-custom">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-4">
                        Nutrition Facts
                    </span>
                    <h2 className="heading-2 mb-4">
                        Complete <span className="gradient-text">Nutritional</span> Information
                    </h2>
                    <p className="text-chocolate-600 text-lg">
                        Detailed nutritional breakdown per 100g of Coco Jack powder
                    </p>
                </div>

                {/* Nutrition Table */}
                <div className="max-w-5xl mx-auto">
                    <div className="bg-surface-50 rounded-3xl shadow-soft overflow-hidden">
                        {/* Table Header */}
                        <div className="bg-gradient-to-r from-chocolate-700 to-primary-600 text-white p-6">
                            <h3 className="text-2xl font-display font-bold text-center">
                                Nutritional Value (100 grams) - Cocoa Jack
                            </h3>
                        </div>

                        {/* Nutrition Grid */}
                        <div className="p-6 md:p-8">
                            <div className="grid md:grid-cols-2 gap-8">
                                {/* Macronutrients */}
                                <div>
                                    <h4 className="text-lg font-semibold text-chocolate-800 mb-4 pb-2 border-b-2 border-jackfruit-400">
                                        Macronutrients
                                    </h4>
                                    <div className="space-y-3">
                                        <NutritionRow label="Moisture" value={nutrition.moisture} />
                                        <NutritionRow label="Protein" value={nutrition.protein} highlight />
                                        <NutritionRow label="Fat" value={nutrition.fat} />
                                        <NutritionRow label="Carbohydrates" value={nutrition.carbohydrates} highlight />
                                        <NutritionRow label="Cholesterol" value={nutrition.cholesterol} />
                                        <NutritionRow label="Sugar" value={nutrition.sugar} />
                                        <NutritionRow label="Fiber" value={nutrition.fiber} highlight />
                                        <NutritionRow label="Energy" value={nutrition.energy} highlight />
                                    </div>
                                </div>

                                {/* Vitamins */}
                                <div>
                                    <h4 className="text-lg font-semibold text-chocolate-800 mb-4 pb-2 border-b-2 border-jackfruit-400">
                                        Vitamins
                                    </h4>
                                    <div className="space-y-3">
                                        <NutritionRow label="Vitamin B1" value={nutrition.vitaminB1} />
                                        <NutritionRow label="Vitamin B2" value={nutrition.vitaminB2} />
                                        <NutritionRow label="Vitamin B3" value={nutrition.vitaminB3} />
                                        <NutritionRow label="Vitamin C" value={nutrition.vitaminC} highlight />
                                    </div>

                                    <h4 className="text-lg font-semibold text-chocolate-800 mb-4 pb-2 border-b-2 border-jackfruit-400 mt-6">
                                        Minerals
                                    </h4>
                                    <div className="space-y-3">
                                        <NutritionRow label="Calcium" value={nutrition.calcium} highlight />
                                        <NutritionRow label="Phosphorus" value={nutrition.phosphorus} highlight />
                                        <NutritionRow label="Iron" value={nutrition.iron} highlight />
                                        <NutritionRow label="Sodium" value={nutrition.sodium} />
                                        <NutritionRow label="Potassium" value={nutrition.potassium} highlight />
                                    </div>
                                </div>
                            </div>

                            {/* Bioactive Compounds */}
                            <div className="mt-8 pt-8 border-t-2 border-surface-200">
                                <h4 className="text-lg font-semibold text-chocolate-800 mb-4 pb-2 border-b-2 border-jackfruit-400">
                                    Bioactive Compounds
                                </h4>
                                <div className="grid md:grid-cols-3 gap-4">
                                    <NutritionRow label="Flavonols" value={nutrition.flavonols} highlight />
                                    <NutritionRow label="Polyphenols" value={nutrition.polyphenols} highlight />
                                    <NutritionRow label="Epicatechin" value={nutrition.epicatechin} />
                                    <NutritionRow label="Theobromine" value={nutrition.theobromine} highlight />
                                    <NutritionRow label="Caffeine" value={nutrition.caffeine} />
                                </div>
                            </div>

                            {/* Note */}
                            <div className="mt-6 p-4 bg-jackfruit-50 rounded-xl border border-jackfruit-200">
                                <p className="text-sm text-chocolate-700 text-center">
                                    <span className="font-semibold">Note:</span> Values are per 100g of Coco Jack powder.
                                    Rich in fiber, antioxidants, and essential minerals for optimal health.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// Nutrition Row Component
function NutritionRow({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
    return (
        <div className={`flex justify-between items-center py-2 px-4 rounded-lg transition-colors ${highlight ? 'bg-jackfruit-50 font-medium' : 'hover:bg-surface-100'
            }`}>
            <span className="text-chocolate-700">{label}</span>
            <span className={`font-semibold ${highlight ? 'text-chocolate-900' : 'text-chocolate-800'}`}>
                {value}
            </span>
        </div>
    );
}
