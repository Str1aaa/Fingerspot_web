import Hero from '../components/home/Hero';
import Stats from '../components/home/Stats';
import FeaturedProducts from '../components/home/FeaturedProducts';
import ServicesPreview from '../components/home/ServicesPreview';
import Testimonials from '../components/home/Testimonials';
import Newsletter from '../components/home/Newsletter';

const Home = () => {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedProducts />
      <ServicesPreview />
      <Testimonials />
      <Newsletter />
    </>
  );
};

export default Home;
