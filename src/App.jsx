import About from "./components/About";
import Gallery from "./components/Gallery";
import Infor from "./components/Infor";
import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import Footer from "./Footer";

function App() {
  return (
    <>
      <Navbar />

      <main className="main">
        <Intro />
        <Infor />
        <Gallery />
        <About />
      </main>

      <Footer />
    </>
  );
}

export default App;