// TypeScript types for the application

export interface ProductVariant {
    id: string;
    size: string;
    price: number;
    discountPrice: number;
    savings: number;
    tag: string;
    inStock: boolean;
}

export interface CartItem {
    variantId: string;
    size: string;
    quantity: number;
    price: number;
}

export interface Order {
    id: string;
    customerName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    pincode: string;
    items: CartItem[];
    total: number;
    status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
    paymentId?: string;
    createdAt: Date;
}

export interface NutritionFacts {
    servingSize: string;
    servingsPerContainer: string;
    perServing: {
        calories: number;
        totalFat: string;
        saturatedFat: string;
        cholesterol: string;
        sodium: string;
        totalCarbohydrates: string;
        dietaryFiber: string;
        sugars: string;
        protein: string;
        iron: string;
        calcium: string;
        potassium: string;
        magnesium: string;
    }
}

export interface Benefit {
    icon: string;
    title: string;
    description: string;
}

export interface FAQItem {
    question: string;
    answer: string;
}
