import React from 'react';
import Layout from '@/components/layout/Layout';
import Hero from '@/components/home/Hero';
import Categories from '@/components/home/Categories';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import DealsSection from '@/components/home/DealsSection';

const Index: React.FC = () => {
  return (
    <Layout>
      <Hero />
      <Categories />
      <DealsSection />
      <FeaturedProducts />
      
      {/* Promo banners */}
      <section className="py-8">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-secondary to-secondary/80 rounded-xl p-8 text-secondary-foreground">
              <h3 className="text-2xl font-bold mb-2">Free Delivery</h3>
              <p className="text-muted mb-4">On orders above ₹499</p>
              <button className="btn-cta">Shop Now</button>
            </div>
            <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-8 text-foreground">
              <h3 className="text-2xl font-bold mb-2">New Arrivals</h3>
              <p className="opacity-80 mb-4">Check out the latest products</p>
              <button className="btn-secondary">Explore</button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="py-12 bg-card">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🚚</span>
              </div>
              <h4 className="font-semibold">Free Shipping</h4>
              <p className="text-sm text-muted-foreground">On orders over ₹499</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔄</span>
              </div>
              <h4 className="font-semibold">Easy Returns</h4>
              <p className="text-sm text-muted-foreground">30-day return policy</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔒</span>
              </div>
              <h4 className="font-semibold">Secure Payment</h4>
              <p className="text-sm text-muted-foreground">100% secure checkout</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💬</span>
              </div>
              <h4 className="font-semibold">24/7 Support</h4>
              <p className="text-sm text-muted-foreground">Dedicated support</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
