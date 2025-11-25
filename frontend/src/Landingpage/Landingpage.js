import React from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Initialize AOS
AOS.init();

const App = () => {
  return (
    <div className="bg-background-500 text-white">
      {/* Hero Section with Parallax Effect */}
      <section className="relative w-full h-screen bg-cover bg-center" style={{ backgroundImage: 'url(/path/to/your-image.jpg)' }}>
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-60"></div>
        <div className="relative z-10 flex flex-col justify-center items-center w-full h-full text-center">
          <h1 className="text-5xl font-bold text-primary-500 animate__animated animate__fadeIn">Revolutionizing Hotel Supply Chain Tracking with Blockchain</h1>
          <p className="mt-4 text-lg text-secondary-400 animate__animated animate__fadeIn">Transparent, secure, and real-time inventory management from supplier to hotel.</p>
          <div className="mt-6">
            <button className="bg-primary-500 text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition-all">Get Started</button>
            <button className="ml-4 bg-transparent border-2 border-primary-500 text-primary-500 px-6 py-3 rounded-lg hover:bg-primary-500 hover:text-white transition-all">Dashboard Demo</button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6" id="features">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-primary-500 mb-8">Why Choose NexChain?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-background-600 p-6 rounded-lg backdrop-blur-lg hover:scale-105 transition-all" data-aos="fade-up">
              <div className="text-4xl mb-4 text-primary-500">
                <i className="fas fa-cube"></i> {/* You can replace this with any icon */}
              </div>
              <h3 className="text-xl font-semibold mb-2">Immutable Blockchain Ledger</h3>
              <p>Prevents fraud & tampering with immutable records.</p>
            </div>
            {/* Feature 2 */}
            <div className="bg-background-600 p-6 rounded-lg backdrop-blur-lg hover:scale-105 transition-all" data-aos="fade-up" data-aos-delay="200">
              <div className="text-4xl mb-4 text-primary-500">
                <i className="fas fa-truck"></i> {/* You can replace this with any icon */}
              </div>
              <h3 className="text-xl font-semibold mb-2">Real-time Supply Tracking</h3>
              <p>Track items from supplier → transporter → hotel.</p>
            </div>
            {/* Feature 3 */}
            <div className="bg-background-600 p-6 rounded-lg backdrop-blur-lg hover:scale-105 transition-all" data-aos="fade-up" data-aos-delay="400">
              <div className="text-4xl mb-4 text-primary-500">
                <i className="fas fa-lock"></i> {/* You can replace this with any icon */}
              </div>
              <h3 className="text-xl font-semibold mb-2">Security & Transparency</h3>
              <p>Ensures full transparency and secure management with blockchain.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-background-600" id="how-it-works">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-primary-500 mb-8">How It Works</h2>
          <div className="flex flex-col md:flex-row justify-center items-center">
            <div className="w-full md:w-1/2 p-6 bg-background-600 rounded-lg backdrop-blur-lg">
              <h3 className="text-2xl font-semibold text-primary-500 mb-4">Step 1: Supplier Adds Shipment</h3>
              <p>Shipment details are stored on blockchain to ensure immutability and transparency.</p>
            </div>
            <div className="w-full md:w-1/2 p-6 bg-background-600 rounded-lg backdrop-blur-lg mt-8 md:mt-0">
              <h3 className="text-2xl font-semibold text-primary-500 mb-4">Step 2: Transporter Updates Delivery Status</h3>
              <p>Live updates are provided on the status of the shipment for full visibility.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-background-700 text-white py-6">
        <div className="text-center">
          <p>Stay up to date with NexChain</p>
          <form className="mt-4">
            <input type="email" placeholder="Your email" className="px-4 py-2 rounded-l-lg bg-transparent border-2 border-primary-500 text-white" />
            <button type="submit" className="px-6 py-2 rounded-r-lg bg-primary-500 hover:bg-primary-600 transition-all">Sign Up</button>
          </form>
        </div>
      </footer>
    </div>
  );
};

export default App;