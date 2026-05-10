import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Servises";
import Contact from "./pages/Contact";
import Header from "./Genaral/Header";
import Footer from "./Genaral/Footer";
import CallToAction from "./Genaral/CallToAction";

const App = () => {
  return (
    <div
      className="flex flex-col p-4  w-full h-full"
      style={{
        background:
          "linear-gradient(180deg, #12051f 0%, #1a0a2e 15%, #12051f 40%, #1a0833 70%, #12051f 100%)",
      }}
    >
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>

      {/* <Footer /> */}
      <Footer />
      <CallToAction />
    </div>
  );
};

export default App;
