import React, { useState } from 'react';
import { useAuth } from '../store/auth';
import { MOCK_LISTINGS, Listing } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Plus, Edit, CheckCircle2, MoreVertical, LayoutGrid, List } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export default function ProprietorDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [listings, setListings] = useState<Listing[]>(
    MOCK_LISTINGS.filter(l => l.proprietorId === 'prop1') // Mocked for demonstration
  );

  const toggleStatus = (id: string) => {
    setListings(prev => prev.map(l => {
      if (l.id === id) {
        const newStatus = l.status === 'live' ? 'occupied' : 'live';
        toast.info(`Marked as ${newStatus}`);
        return { ...l, status: newStatus };
      }
      return l;
    }));
  };

  const stats = {
    total: listings.length,
    live: listings.filter(l => l.status === 'live').length,
    occupied: listings.filter(l => l.status === 'occupied').length,
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Proprietor Dashboard</h1>
          <p className="text-neutral-500">Manage your property portfolio in Nairobi.</p>
        </div>
        <Button onClick={() => navigate('/proprietor/new')} className="gap-2">
          <Plus className="w-4 h-4" />
          Create New Listing
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <Card className="bg-white border-l-4 border-indigo-600">
          <CardHeader className="pb-2">
            <CardTitle className="text-neutral-500 text-sm font-medium">Total Listings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{stats.total}</p>
          </CardContent>
        </Card>
        <Card className="bg-white border-l-4 border-green-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-neutral-500 text-sm font-medium">Live Listings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{stats.live}</p>
          </CardContent>
        </Card>
        <Card className="bg-white border-l-4 border-orange-400">
          <CardHeader className="pb-2">
            <CardTitle className="text-neutral-500 text-sm font-medium">Occupied</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{stats.occupied}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>My Listings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Property</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Rent (KES)</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {listings.map((listing) => (
                  <TableRow key={listing.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <img src={listing.imageUrl} className="w-10 h-10 rounded object-cover" />
                        <span className="font-medium">{listing.title}</span>
                      </div>
                    </TableCell>
                    <TableCell>{listing.location}</TableCell>
                    <TableCell>{listing.price.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant={listing.status === 'live' ? 'default' : 'secondary'}>
                        {listing.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => toggleStatus(listing.id)}>
                          <CheckCircle2 className="w-4 h-4 mr-1" />
                          {listing.status === 'live' ? 'Mark Occupied' : 'Mark Live'}
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => toast.success('Edit feature coming soon')}>
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}