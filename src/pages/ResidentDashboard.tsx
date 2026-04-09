import React, { useState, useMemo } from 'react';
import { MOCK_LISTINGS, MOCK_LOCATIONS, AMENITIES, Listing } from '../types';
import { Card, CardContent, CardFooter, CardHeader } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { BedDouble, Bath, MapPin, Search, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ResidentDashboard() {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredListings = useMemo(() => {
    return MOCK_LISTINGS.filter(l => l.status === 'live').filter(l => {
      const matchesSearch = l.title.toLowerCase().includes(search.toLowerCase()) || 
                           l.description.toLowerCase().includes(search.toLowerCase());
      const matchesLocation = location === 'all' || l.location === location;
      const matchesPrice = !maxPrice || l.price <= parseInt(maxPrice);
      const matchesAmenities = selectedAmenities.length === 0 || 
                               selectedAmenities.every(a => l.amenities.includes(a));
      return matchesSearch && matchesLocation && matchesPrice && matchesAmenities;
    });
  }, [search, location, maxPrice, selectedAmenities]);

  const toggleAmenity = (id: string) => {
    setSelectedAmenities(prev => 
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
            <Input
              placeholder="Search properties..."
              className="pl-10 h-12"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button 
            variant="outline" 
            className="h-12 gap-2" 
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {selectedAmenities.length > 0 && (
              <Badge className="ml-1 bg-indigo-600">{selectedAmenities.length}</Badge>
            )}
          </Button>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <Card>
                <CardContent className="p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-semibold">Location</label>
                    <Select value={location} onValueChange={setLocation}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Locations" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Nairobi</SelectItem>
                        {MOCK_LOCATIONS.map(loc => (
                          <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-semibold">Max Monthly Rent (KES)</label>
                    <Input 
                      type="number" 
                      placeholder="e.g. 50000" 
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-semibold">Amenities</label>
                    <div className="grid grid-cols-2 gap-2">
                      {AMENITIES.map(amenity => (
                        <div key={amenity.id} className="flex items-center space-x-2">
                          <Checkbox 
                            id={amenity.id} 
                            checked={selectedAmenities.includes(amenity.id)}
                            onCheckedChange={() => toggleAmenity(amenity.id)}
                          />
                          <label htmlFor={amenity.id} className="text-sm cursor-pointer">{amenity.label}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredListings.length > 0 ? (
          filteredListings.map((listing, idx) => (
            <motion.div
              key={listing.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="overflow-hidden h-full flex flex-col hover:shadow-lg transition-shadow duration-300">
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={listing.imageUrl} 
                    alt={listing.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-indigo-600">For Rent</Badge>
                  </div>
                </div>
                <CardHeader className="p-5 pb-2">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold line-clamp-1">{listing.title}</h3>
                    <p className="text-indigo-600 font-bold text-lg">
                      KES {listing.price.toLocaleString()}
                      <span className="text-neutral-400 text-xs font-normal">/mo</span>
                    </p>
                  </div>
                  <div className="flex items-center text-neutral-500 text-sm mb-2">
                    <MapPin className="w-4 h-4 mr-1" />
                    {listing.location}
                  </div>
                </CardHeader>
                <CardContent className="p-5 pt-0 flex-grow">
                  <p className="text-neutral-600 text-sm line-clamp-2 mb-4">
                    {listing.description}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-neutral-500 border-t pt-4">
                    <div className="flex items-center">
                      <BedDouble className="w-4 h-4 mr-1" />
                      {listing.bedrooms} Beds
                    </div>
                    <div className="flex items-center">
                      <Bath className="w-4 h-4 mr-1" />
                      {listing.bathrooms} Baths
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-5 pt-0">
                  <Button className="w-full">View Details</Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <p className="text-neutral-400 text-lg">No listings found matching your criteria.</p>
            <Button variant="link" onClick={() => {
              setSearch('');
              setLocation('all');
              setMaxPrice('');
              setSelectedAmenities([]);
            }}>Clear all filters</Button>
          </div>
        )}
      </div>
    </div>
  );
}