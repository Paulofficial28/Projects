// Product data - Hardcoded constants
export const PRODUCT = {
    name: "Coco Jack",
    tagline: "Premium Chocolate Jackfruit Powder Mix",
    description: "Experience the perfect blend of rich cocoa and tropical jackfruit. 100% natural, nutrient-rich, and deliciously unique. A healthier way to satisfy your chocolate cravings with the exotic taste of jackfruit.",
    shortDescription: "A delicious and nutritious chocolate powder infused with natural jackfruit - a unique fusion of tropical goodness.",

    ingredients: [
        "Dehydrated Jackfruit Powder (50%)",
        "Premium Cocoa Powder (40%)",
        "Natural Cane Sugar (8%)",
        "Natural Vanilla Extract (2%)",
    ],

    nutritionFacts: {
        servingSize: "100g",
        perServing: {
            // Macronutrients
            moisture: "27.3g",
            protein: "14.5g",
            fat: "9.68g",
            carbohydrates: "43.35g",
            cholesterol: "Nil",
            sugar: "Nil",
            fiber: "26.74g",
            energy: "174.9 Kcal",

            // Vitamins
            vitaminB1: "0.05mg",
            vitaminB2: "0.17mg",
            vitaminB3: "1.58mg",
            vitaminC: "4.2mg",

            // Minerals
            calcium: "98.6mg",
            phosphorus: "545.8mg",
            iron: "10.24mg",
            sodium: "25.2mg",
            potassium: "1162.4mg",

            // Bioactive Compounds
            flavonols: "170mg",
            procyanidins: "",
            polyphenols: "52.4mg",
            epicatechin: "1.854mg",
            theobromine: "2.3%",
            caffeine: "0.2%",
        }
    },

    benefits: [
        {
            icon: "💪",
            title: "Powerful Antioxidants",
            description: "Rich in polyphenols, flavonoids, and vitamin C that fight inflammation and protect cells from damage."
        },
        {
            icon: "❤️",
            title: "Heart Health Support",
            description: "Improves blood flow, regulates blood pressure with potassium, and helps lower cholesterol levels."
        },
        {
            icon: "🩸",
            title: "Blood Sugar Balance",
            description: "High fiber and low glycemic index help manage glucose levels and improve insulin sensitivity."
        },
        {
            icon: "🌿",
            title: "Digestive Wellness",
            description: "High fiber content promotes healthy gut bacteria, aids digestion, and prevents constipation."
        },
        {
            icon: "⚡",
            title: "Sustained Energy",
            description: "Essential minerals like magnesium, iron, potassium, and natural carbohydrates for lasting vitality."
        },
        {
            icon: "🎯",
            title: "Weight Management",
            description: "Promotes fullness and satiety, helping reduce calorie intake and support healthy weight goals."
        },
        {
            icon: "🧠",
            title: "Brain & Mood Boost",
            description: "Enhances cognitive function, boosts serotonin levels, and supports nervous system health."
        },
        {
            icon: "🍃",
            title: "100% Natural",
            description: "No artificial colors, flavors, or preservatives. Just pure cocoa and jackfruit goodness."
        }
    ],

    usageIdeas: [
        "Mix with hot or cold milk for a delicious chocolate jackfruit drink",
        "Add to your morning smoothies or protein shakes",
        "Use as a topping for oatmeal, yogurt, or ice cream",
        "Bake unique brownies, cakes, and cookies",
        "Stir into coffee for a tropical mocha twist",
        "Make exotic desserts with a chocolate-jackfruit touch"
    ],

    variants: [
        {
            id: "250g",
            size: "250g",
            price: 249,
            discountPrice: 199,
            savings: 50,
            tag: "Starter Pack",
            inStock: true,
        },
        {
            id: "500g",
            size: "500g",
            price: 449,
            discountPrice: 349,
            savings: 100,
            tag: "Popular",
            inStock: true,
        },
        {
            id: "1kg",
            size: "1kg",
            price: 799,
            discountPrice: 599,
            savings: 200,
            tag: "Best Value",
            inStock: true,
        }
    ],

    images: {
        hero: "/images/hero-product.png",
        product: "/images/product-main.png",
        gallery: [
            "/images/product-1.png",
            "/images/product-2.png",
            "/images/product-3.png",
        ]
    },

    certifications: [
        "FSSAI Certified",
        "ISO 22000:2018",
        "100% Vegetarian",
        "No Preservatives"
    ],

    shipping: {
        freeAbove: 500,
        charges: 50,
        deliveryDays: "3-5 business days",
    }
};

// FAQ data
export const FAQ_DATA = [
    {
        question: "What is Coco Jack made of?",
        answer: "Coco Jack is made from dehydrated jackfruit powder (50%), premium cocoa powder (40%), natural cane sugar (8%), and natural vanilla extract (2%). All ingredients are 100% natural with no artificial additives."
    },
    {
        question: "What are the benefits of jackfruit?",
        answer: "Jackfruit is rich in vitamins A & C, dietary fiber, potassium, and antioxidants. It supports digestion, boosts immunity, provides sustained energy, and has a lower glycemic impact than many other fruits."
    },
    {
        question: "How should I store Coco Jack?",
        answer: "Store in a cool, dry place away from direct sunlight. Keep the container tightly sealed to maintain freshness. Best consumed within 6 months of opening."
    },
    {
        question: "Is it suitable for children?",
        answer: "Yes! Coco Jack is perfect for children as a nutritious and delicious drink. It provides natural vitamins and minerals with no artificial ingredients."
    },
    {
        question: "Can diabetics consume this product?",
        answer: "Jackfruit has a moderate glycemic index and is high in fiber which helps regulate blood sugar. However, we recommend consulting your healthcare provider before including it in your diet if you have diabetes."
    },
    {
        question: "What is your return policy?",
        answer: "We offer a 7-day return policy for unopened products. If you're not satisfied with your purchase, contact us within 7 days of delivery for a full refund or replacement."
    },
    {
        question: "Do you offer bulk orders?",
        answer: "Yes! We offer special pricing for bulk orders. Contact us at hello@cocojack.in for corporate gifting, events, or wholesale inquiries."
    }
];

// Navigation links
export const NAV_LINKS = [
    { name: "Home", href: "#home" },
    { name: "Products", href: "#products" },
    { name: "Benefits", href: "#benefits" },
    { name: "Nutrition", href: "#nutrition" },
    { name: "Why Choose Us", href: "#why-choose-us" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
];

// Company info
export const COMPANY_INFO = {
    name: "Coco Jack",
    tagline: "Chocolate Meets Jackfruit",
    email: "hello@cocojack.in",
    phone: "+91 98765 43210",
    address: "123 Health Street, Wellness City, India - 400001",
    social: {
        instagram: "https://instagram.com/cocojack",
        facebook: "https://facebook.com/cocojack",
        twitter: "https://twitter.com/cocojack",
    }
};
