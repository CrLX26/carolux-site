import SmoothScroll from "./components/SmoothScroll";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Estimator from "./components/Estimator";
import Services from "./components/Services";
import BeforeAfter from "./components/BeforeAfter";
import Process from "./components/Process";
import WhyUs from "./components/WhyUs";
import Packages from "./components/Packages";
import Owners from "./components/Owners";
import Reviews from "./components/Reviews";
import ServiceArea from "./components/ServiceArea";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { homeSchemaGraph } from "./lib/schema";
import CarryUtm from "./components/CarryUtm";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <CarryUtm />
      <Nav />
      <main id="main">
        <Hero />
        <Stats />
        <Estimator />
        <Services />
        <BeforeAfter />
        <Process />
        <WhyUs />
        <Packages />
        <Owners />
        {/* WI-003: Reviews self-handles REVIEWS_LIVE — shows an honest placeholder until real reviews exist. */}
        <Reviews />
        <ServiceArea />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchemaGraph) }}
      />
    </>
  );
}
