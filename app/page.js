import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import HomeOverview from '@/components/HomeOverview';
import HomeFeaturedWork from '@/components/HomeFeaturedWork';
import HomeCTA from '@/components/HomeCTA';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'NEXORA | Creative Digital Agency',
  description:
    'We Build Digital Experiences That Move Businesses Forward. Creative Digital Agency delivering UI/UX Design, Web Development, Brand Identity, and Digital Strategy.',
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#17243A] selection:bg-[#3478F6]/20 selection:text-[#17243A]">
      <Navbar />

      <main className="relative">
        <Hero />
        <HomeOverview />
        <HomeFeaturedWork />
        <HomeCTA />
      </main>

      <Footer />
    </div>
  );
}
