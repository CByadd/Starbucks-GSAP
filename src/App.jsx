import { Route, Routes } from "react-router-dom";
import { useSmoothScroll } from "./Hooks/useSmoothScroll";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Featured from "./components/Featured";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import Banner from "./components/banner";
import Loading from "./components/Loading";
import { useState } from "react";


const App = () => {
  const minHeight = true;
  useSmoothScroll();

  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
    {isLoading ? (
       <Loading onLoadingComplete={handleLoadingComplete}/>
      ) : (
        <div>
          <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="featured" element={<Featured minHeight={minHeight} />} />
        <Route path="about" element={<About minHeight={minHeight} />} />
        <Route path="gallery" element={<Gallery />} />
      </Routes>
      <Footer />
        </div>
      )}
     
    </>
  );
};

export default App;
