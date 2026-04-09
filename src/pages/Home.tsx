import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { motion } from 'framer-motion';
import { Building2, Search, Key, ShieldCheck, MapPinned, Coins } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-neutral-900 py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 to-transparent z-10"></div>
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4a7365ea-3f49-453d-ab6e-5f726715c86c/nairobi-penthouse-view-a88fe1dd-1775706489733.webp" 
            className="w-full h-full object-cover"
            alt="Nairobi Skyline"
          />
        </div>

        <div className="container mx-auto px-4 relative z-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl text-white"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              Find Your Perfect <span className="text-indigo-400">Space</span> in Nairobi
            </h1>
            <p className="text-xl text-neutral-300 mb-10 leading-relaxed">
              The most trusted property platform for Nairobi's municipalities. Whether you're a resident looking for a home or a proprietor listing a property.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 text-lg bg-indigo-600 hover:bg-indigo-700" onClick={() => navigate('/resident')}>
                Start Exploring
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg text-white border-white hover:bg-white hover:text-black" onClick={() => navigate('/auth')}>
                List Your Property
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Everything You Need</h2>
            <p className="text-neutral-500 max-w-lg mx-auto">Built specifically for the Nairobi real estate market with tools tailored for both tenants and landlords.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: MapPinned, title: 'Localized Search', desc: 'Find properties specifically in Westlands, Kilimani, Langata and other Nairobi municipalities.' },
              { icon: ShieldCheck, title: 'Verified Listings', desc: 'Every listing on Space is verified by our team to ensure quality and safety for residents.' },
              { icon: Coins, title: 'Secure Payments', desc: 'Simple listing fees for proprietors and clear rent pricing for potential residents.' }
            ].map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mx-auto mb-6">
                  <f.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-neutral-500">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-neutral-50 py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-indigo-600 mb-2">500+</p>
              <p className="text-neutral-500 text-sm">Live Listings</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-indigo-600 mb-2">17</p>
              <p className="text-neutral-500 text-sm">Municipalities</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-indigo-600 mb-2">10k+</p>
              <p className="text-neutral-500 text-sm">Active Residents</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-indigo-600 mb-2">1k+</p>
              <p className="text-neutral-500 text-sm">Proprietors</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="bg-indigo-600 rounded-3xl p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl font-bold mb-6">Ready to find your next space?</h2>
              <p className="text-indigo-100 mb-10 text-xl">Join thousands of Nairobians finding homes on Space.</p>
              <Button size="lg" variant="secondary" className="h-14 px-12 text-lg" onClick={() => navigate('/auth')}>
                Get Started Now
              </Button>
            </div>
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white opacity-5 rounded-full"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-white opacity-5 rounded-full"></div>
          </div>
        </div>
      </section>
    </div>
  );
}