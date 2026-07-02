import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import FeaturedProperties from "../Components/FeaturredProperties";
import WhyChooseUs from "../Components/WhyChoose";
import PropertyCategories from "../Components/PropertyCategories";
import Testimonials from "../Components/Testimonials";
import CallToAction from "../Components/CallToAction";
import Footer from "../Components/Footer";


function Home() {
  return (
    <>
      <Navbar />
      <Hero />
     
      <FeaturedProperties/>
      <WhyChooseUs/>
      <PropertyCategories/>
      <Testimonials/>

      <CallToAction/>
      <Footer/>
      
    </>
  );
}

export default Home;
