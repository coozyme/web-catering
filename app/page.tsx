import Hero from '@/components/Hero';
import SocialProof from '@/components/SocialProof';
import MenuPackages from '@/components/MenuPackages';
import MenuList from '@/components/MenuList';
import WhyUs from '@/components/WhyUs';
import HowItWorks from '@/components/HowItWorks';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
   return (
      <main>
         <Hero />
         <SocialProof />
         <MenuPackages />
         <MenuList />
         <WhyUs />
         <HowItWorks />
         <CTA />
         <Footer />
      </main>
   );
}
