import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Join from '@/components/Join';
import Events from '@/components/Events';
import Notify from '@/components/Notify';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-night-900 text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Join />
        <Events />
        <Notify />
      </main>
      <Footer />
    </div>
  );
}

export default App;
