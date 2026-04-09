import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_LOCATIONS, AMENITIES } from '../types';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';
import { CreditCard, Loader2, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

export default function CreateListing() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    bedrooms: '',
    bathrooms: '',
    amenities: [] as string[],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2); // Move to payment
  };

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate payment API call
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3); // Payment success
      toast.success('Listing created successfully!');
    }, 2000);
  };

  const toggleAmenity = (id: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(id) 
        ? prev.amenities.filter(a => a !== id) 
        : [...prev.amenities, id]
    }));
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="mb-10 text-center">
        <div className="flex justify-center items-center space-x-4 mb-4">
          {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-colors ${
                step === s ? 'bg-indigo-600 border-indigo-600 text-white' : 
                step > s ? 'bg-indigo-100 border-indigo-600 text-indigo-600' : 'border-neutral-200 text-neutral-400'
              }`}
            >
              {step > s ? <CheckCircle className="w-6 h-6" /> : s}
            </div>
          ))}
        </div>
        <h1 className="text-3xl font-bold">
          {step === 1 ? 'Property Details' : step === 2 ? 'Payment Required' : 'All Done!'}
        </h1>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <form onSubmit={handleSubmit}>
              <Card>
                <CardContent className="p-8 space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Property Title</Label>
                    <Input 
                      id="title" 
                      placeholder="e.g. Modern 2BR with City View" 
                      required 
                      value={formData.title}
                      onChange={e => setFormData({...formData, title: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea 
                      id="description" 
                      placeholder="Tell residents about your property..." 
                      className="h-32"
                      required
                      value={formData.description}
                      onChange={e => setFormData({...formData, description: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="location">Location (Municipality)</Label>
                      <Select 
                        required 
                        onValueChange={v => setFormData({...formData, location: v})}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select Municipality" />
                        </SelectTrigger>
                        <SelectContent>
                          {MOCK_LOCATIONS.map(loc => (
                            <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="price">Monthly Rent (KES)</Label>
                      <Input 
                        id="price" 
                        type="number" 
                        placeholder="50000" 
                        required 
                        value={formData.price}
                        onChange={e => setFormData({...formData, price: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="bedrooms">Bedrooms</Label>
                      <Input 
                        id="bedrooms" 
                        type="number" 
                        placeholder="2" 
                        required 
                        value={formData.bedrooms}
                        onChange={e => setFormData({...formData, bedrooms: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bathrooms">Bathrooms</Label>
                      <Input 
                        id="bathrooms" 
                        type="number" 
                        placeholder="1" 
                        required 
                        value={formData.bathrooms}
                        onChange={e => setFormData({...formData, bathrooms: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label>Amenities Included</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {AMENITIES.map(amenity => (
                        <div key={amenity.id} className="flex items-center space-x-2">
                          <Checkbox 
                            id={`create-${amenity.id}`}
                            checked={formData.amenities.includes(amenity.id)}
                            onCheckedChange={() => toggleAmenity(amenity.id)}
                          />
                          <label htmlFor={`create-${amenity.id}`} className="text-sm">{amenity.label}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-8 bg-neutral-50 rounded-b-lg border-t">
                  <Button className="w-full h-12 text-lg" type="submit">Next: Payment</Button>
                </CardFooter>
              </Card>
            </form>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <Card className="border-indigo-200">
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-2xl">Listing Fee</CardTitle>
                <p className="text-neutral-500">Securely list your property on Space</p>
              </CardHeader>
              <CardContent className="p-8">
                <div className="bg-indigo-50 p-6 rounded-lg text-center mb-8">
                  <p className="text-neutral-600 text-sm uppercase tracking-widest font-semibold">Amount Due</p>
                  <p className="text-4xl font-bold text-indigo-900">KES 1,500</p>
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg flex items-center justify-between cursor-pointer border-indigo-600 bg-indigo-50/50">
                    <div className="flex items-center gap-3">
                      <CreditCard className="text-indigo-600" />
                      <div>
                        <p className="font-bold">M-PESA / Credit Card</p>
                        <p className="text-xs text-neutral-500">Instant activation of listing</p>
                      </div>
                    </div>
                    <div className="w-4 h-4 rounded-full border-4 border-indigo-600"></div>
                  </div>

                  <div className="space-y-2 mt-6">
                    <Label>Phone Number (M-PESA)</Label>
                    <Input placeholder="0700 000 000" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-3 p-8">
                <Button 
                  className="w-full h-12 text-lg" 
                  onClick={handlePayment}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Processing...
                    </>
                  ) : 'Pay and Post Listing'}
                </Button>
                <Button variant="ghost" onClick={() => setStep(1)} disabled={isProcessing}>Back to details</Button>
              </CardFooter>
            </Card>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <Card className="p-12">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
              </div>
              <h2 className="text-3xl font-bold mb-2">Listing Live!</h2>
              <p className="text-neutral-500 mb-8 max-w-sm mx-auto">
                Your property in {formData.location} is now visible to all residents on Space.
              </p>
              <div className="flex flex-col gap-4">
                <Button onClick={() => navigate('/proprietor')} className="w-full h-12">Go to Dashboard</Button>
                <Button variant="outline" onClick={() => setStep(1)} className="w-full h-12">Post Another Listing</Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}