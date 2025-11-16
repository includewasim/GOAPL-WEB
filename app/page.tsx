import Hero from '@/components/Hero';
import About from '@/components/About';
import Offerings from '@/components/Offerings';
import Clients from '@/components/Clients';

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Hero />
      <About />
      <Offerings />
      <Clients />

      {/* Placeholder sections */}
      <section id="testimonials" className="min-h-screen py-20 bg-[#041568]/10 flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Testimonials
          </h2>
          <p className="text-[#eeeeee] mt-4">Coming soon...</p>
        </div>
      </section>

      <section id="contact" className="min-h-screen py-20 bg-[#041568]/10 flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Contact Us
          </h2>
          <p className="text-[#eeeeee] mt-4">Coming soon...</p>
        </div>
      </section>
    </main>
  );
}
