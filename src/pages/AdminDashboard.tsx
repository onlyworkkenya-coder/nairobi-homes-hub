import React from 'react';
import { MOCK_LISTINGS, MOCK_LOCATIONS } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { Users, Building2, TrendingUp, AlertCircle } from 'lucide-react';

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Listings', value: MOCK_LISTINGS.length, icon: Building2, color: 'text-blue-600' },
    { label: 'Active Users', value: 1240, icon: Users, color: 'text-purple-600' },
    { label: 'Revenue (KES)', value: '1,860,000', icon: TrendingUp, color: 'text-green-600' },
    { label: 'Pending Reviews', value: 3, icon: AlertCircle, color: 'text-orange-600' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">System Administration</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-neutral-500 text-sm font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>New Listing Created</TableCell>
                  <TableCell>Karanja Properties</TableCell>
                  <TableCell>2 mins ago</TableCell>
                  <TableCell><Badge>Verified</Badge></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Payment Received</TableCell>
                  <TableCell>M-PESA (254...)</TableCell>
                  <TableCell>15 mins ago</TableCell>
                  <TableCell><Badge variant="secondary">Completed</Badge></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>New User Signup</TableCell>
                  <TableCell>Jane Doe</TableCell>
                  <TableCell>1 hour ago</TableCell>
                  <TableCell><Badge variant="outline">Resident</Badge></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Listings by Location</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_LOCATIONS.slice(0, 5).map(loc => {
                const count = MOCK_LISTINGS.filter(l => l.location === loc).length;
                return (
                  <div key={loc} className="flex items-center justify-between">
                    <span className="text-neutral-600">{loc}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-neutral-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-500" 
                          style={{ width: `${(count / MOCK_LISTINGS.length) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold w-4">{count}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}