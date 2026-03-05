"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import AboutMetric from '@/components/sections/about/AboutMetric';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { ShoppingCart, Users, MapPin, Award, Sparkles, Crown, Mail } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="smallMedium"
      sizing="largeSmallSizeLargeTitles"
      background="none"
      cardStyle="subtle-shadow"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="GeneralStore"
          navItems={[
            { name: "Shop", id: "products" },
            { name: "About", id: "about" },
            { name: "Deals", id: "pricing" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Visit Store", href: "#contact" }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCarouselLogo
          logoText="GENERAL STORE"
          description="Your one-stop shop for everyday essentials and quality products. Discover great deals and friendly service."
          buttons={[
            { text: "Start Shopping", href: "#products" },
            { text: "Learn More", href: "#about" }
          ]}
          slides={[
            { imageSrc: "http://img.b2bpic.net/free-photo/unfocused-background-colorful-products_1203-1578.jpg", imageAlt: "General Store Front" },
            { imageSrc: "http://img.b2bpic.net/free-photo/supermarket-shelves-blurred-store-interior-background-woman-silhouette-near-shelves-with-products-background-with-space-text-ready-idea-postcard-website-design_166373-2962.jpg", imageAlt: "Store Interior" },
            { imageSrc: "http://img.b2bpic.net/free-photo/colorful-paper-bags-placed-table_1150-18774.jpg", imageAlt: "Shopping Experience" }
          ]}
          autoplayDelay={4000}
          showDimOverlay={true}
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Welcome to Your Neighborhood General Store - Where Quality Meets Affordability and Community Comes First"
          metrics={[
            { icon: ShoppingCart, label: "Products Available", value: "5,000+" },
            { icon: Users, label: "Happy Customers", value: "25,000+" },
            { icon: MapPin, label: "Store Locations", value: "12" },
            { icon: Award, label: "Years of Service", value: "30+" }
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardThree
          title="Featured Products"
          description="Discover our most popular items and best sellers"
          products={[
            { id: "1", name: "Premium Grocery Bundle", price: "$24.99", imageSrc: "http://img.b2bpic.net/free-photo/red-cleaning-tools-space-top_23-2147700600.jpg?_wi=1", imageAlt: "Grocery Bundle", initialQuantity: 1 },
            { id: "2", name: "Fresh Produce Selection", price: "$18.99", imageSrc: "http://img.b2bpic.net/free-photo/closeup-fruits-vegetables-shopping-bag-supermarket_169016-19948.jpg", imageAlt: "Fresh Produce", initialQuantity: 1 },
            { id: "3", name: "Household Essentials Pack", price: "$32.99", imageSrc: "http://img.b2bpic.net/free-photo/red-cleaning-tools-space-top_23-2147700600.jpg?_wi=2", imageAlt: "Household Essentials", initialQuantity: 1 }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardFive
          title="Special Offers & Membership Plans"
          description="Choose the perfect plan to maximize your savings"
          plans={[
            {
              id: "basic",              tag: "Basic Shopper",              price: "Free",              period: "Forever",              description: "Perfect for occasional shoppers who want access to regular discounts",              button: { text: "Get Started", href: "#contact" },
              featuresTitle: "What's Included:",              features: ["Weekly deals and promotions", "Access to store app", "Email notifications"]
            },
            {
              id: "premium",              tag: "Premium Member",              tagIcon: Sparkles,
              price: "$9.99",              period: "/month",              description: "Best for frequent shoppers seeking exclusive benefits and early access",              button: { text: "Join Now", href: "#contact" },
              featuresTitle: "What's Included:",              features: ["Exclusive member-only sales", "Free delivery on orders over $50", "Priority customer service", "Birthday bonus rewards"]
            },
            {
              id: "elite",              tag: "Elite VIP",              tagIcon: Crown,
              price: "$19.99",              period: "/month",              description: "Ultimate benefits for our most loyal customers",              button: { text: "Become VIP", href: "#contact" },
              featuresTitle: "What's Included:",              features: ["All Premium benefits", "Free shipping on all orders", "Concierge shopping assistance", "Double rewards points", "Special VIP events access"]
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          title="Our Performance"
          description="Proven success by the numbers"
          metrics={[
            { id: "1", value: "98%", description: "Customer Satisfaction Rate" },
            { id: "2", value: "24/7", description: "Store Hours Available" },
            { id: "3", value: "$2.5M", description: "Annual Community Support" },
            { id: "4", value: "50+", description: "Local Supplier Partners" }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSix
          title="What Our Customers Say"
          description="Real stories from our loyal community members"
          testimonials={[
            { id: "1", name: "Sarah Martinez", handle: "@sarah_loves_shopping", testimonial: "Best general store in town! Quality products at unbeatable prices. The staff is always friendly and helpful. I recommend it to everyone!", imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg", imageAlt: "Sarah Martinez" },
            { id: "2", name: "Michael Johnson", handle: "@mike_everyday_deals", testimonial: "Been shopping here for 5 years. Consistently great selection and the membership rewards program saves me so much money every month.", imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-handsome-male-smiling_181624-41237.jpg?_wi=1", imageAlt: "Michael Johnson" },
            { id: "3", name: "Emily Chen", handle: "@family_shopper_emily", testimonial: "Everything I need in one place! From groceries to household items. The online ordering and delivery service is a lifesaver.", imageSrc: "http://img.b2bpic.net/free-photo/smiling-millennial-man-looking-camera-cafe-headshot-portrait_1163-5163.jpg", imageAlt: "Emily Chen" },
            { id: "4", name: "David Rodriguez", handle: "@local_community_david", testimonial: "Love that they support local farmers and suppliers. The quality is noticeably better than chain stores. Worth every penny!", imageSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg", imageAlt: "David Rodriguez" },
            { id: "5", name: "Jennifer Lee", handle: "@jen_smart_shopping", testimonial: "The app makes shopping so convenient. Great deals, fast checkout, and rewards accumulate quickly. Highly recommended!", imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-handsome-male-smiling_181624-41237.jpg?_wi=2", imageAlt: "Jennifer Lee" },
            { id: "6", name: "Robert Thompson", handle: "@robert_loyal_customer", testimonial: "Customer service is exceptional. They know me by name and always go the extra mile. This is a store that truly values its customers.", imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-man-looking-camera-winking_1262-18708.jpg", imageAlt: "Robert Thompson" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Find answers to common questions about our store and services"
          faqs={[
            { id: "1", title: "What are your store hours?", content: "We're open 24/7 for your convenience! Our physical locations operate from 6 AM to 11 PM daily, and our online ordering is available anytime." },
            { id: "2", title: "Do you offer delivery services?", content: "Yes! We offer free delivery on orders over $50 for Premium members, and discounted delivery for all other orders. Standard delivery takes 2-3 business days." },
            { id: "3", title: "How do the membership rewards work?", content: "Earn 1 point per dollar spent. Basic members get 1% back, Premium members get 2%, and Elite VIP members get 3% back. Points can be redeemed for discounts or exclusive products." },
            { id: "4", title: "What's your return policy?", content: "We accept returns within 30 days of purchase with original receipt. Products must be unused and in original packaging. Full refunds are processed within 5-7 business days." },
            { id: "5", title: "Do you offer online shopping?", content: "Absolutely! Shop our full inventory at our website or mobile app. Order pickup is available within 2 hours, or we can deliver to your doorstep." },
            { id: "6", title: "How can I become a member?", content: "Sign up is free and takes just 2 minutes! Visit our website, fill out your information, and start earning rewards immediately. Premium upgrades are available anytime." },
            { id: "7", title: "Do you stock local products?", content: "Yes! We're proud to feature products from 50+ local suppliers and farmers. Check the 'Local' section in our store or app to discover community-made goods." },
            { id: "8", title: "What payment methods do you accept?", content: "We accept all major credit cards, debit cards, digital wallets (Apple Pay, Google Pay), and our store gift cards. Payment plans are available for purchases over $100." }
          ]}
          faqsAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Get In Touch"
          tagIcon={Mail}
          title="Ready to Start Shopping?"
          description="Join thousands of satisfied customers who trust us for quality products and exceptional service. Visit us today or sign up online to get started with exclusive member benefits."
          buttons={[
            { text: "Shop Online Now", href: "#" },
            { text: "Download App", href: "#" }
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="GeneralStore"
          leftLink={{ text: "Privacy Policy", href: "#" }}
          rightLink={{ text: "Terms of Service", href: "#" }}
        />
      </div>
    </ThemeProvider>
  );
}