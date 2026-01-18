import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartSidebar from '@/components/cart/CartSidebar';
import Hero from '@/components/sections/Hero';
import Benefits from '@/components/sections/Benefits';
import Products from '@/components/sections/Products';
import Nutrition from '@/components/sections/Nutrition';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import FAQ from '@/components/sections/FAQ';
import Contact from '@/components/sections/Contact';

export default function Home() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <Benefits />
                <Products />
                <Nutrition />
                <WhyChooseUs />
                <FAQ />
                <Contact />
            </main>
            <Footer />
            <CartSidebar />
        </>
    );
}
