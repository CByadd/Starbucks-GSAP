import Hero from "./Hero";
import Featured from "./Featured";
import About from "./About";
import Gallery from "./Gallery";
import Banner from "./banner";

const Home = () => {
  return (
    <>
      <Hero />
      <Banner/>
      <Featured />
      <About />
      <Gallery />
    </>
  );
};

export default Home;
