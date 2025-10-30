import HeroSection from '@/app/home/hero-section/page';
import Header from '../components/Header/page';
import ImageSlider from '@/app/home/image-slider/page';
import DataPowerSection from '@/app/home/data-power/page';
import DifferentSection from '@/app/home/different-section/page';
import LogoSlider from '@/app/home/logo-slider/page';
import TestimonialsSlider from '@/app/home/testimonials/page';
import HeroCloudHR from '@/app/home/hero-cloud/page';
import CallFormSection from '@/components/Contact/page';
import Footer from '@/components/Footer/page';

export default function HomePage() {
  return (
    <>
      <Header />
      <HeroSection />
      <ImageSlider />
      <DataPowerSection />
      <DifferentSection />
      <LogoSlider />
      <TestimonialsSlider />
      <HeroCloudHR />
      <CallFormSection />
      <Footer />
    </>
  );
}
