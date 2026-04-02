'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Link from 'next/link';
import { LogOut, CheckCircle, XCircle, Clock, Users, UserPlus, UserMinus } from 'lucide-react';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { adminRegisterSchema, AdminRegister } from '@/lib/schemas';
import { Input } from '@/components/ui/input';
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface FoodDetails {
  foodType: 'veg' | 'non-veg' | 'mixed';
  items: string[];
  quantity: number;
  quantityUnit: string;
  preparationStatus: 'raw' | 'cooked' | 'packaged';
  expiryDate?: string;
  specialInstructions?: string;
}

interface ClothesDetails {
  clothesType: string[];
  condition: 'new' | 'like-new' | 'good' | 'fair';
  sizes: string[];
  quantity: number;
  seasonal?: string;
  specialInstructions?: string;
}

interface MoneyDetails {
  amount: number;
  paymentMethod: 'credit_card' | 'debit_card' | 'upi' | 'bank_transfer';
  purpose?: string;
  isRecurring: boolean;
  recurringFrequency?: 'monthly' | 'quarterly' | 'yearly';
}

interface Donation {
  _id: string;
  donationType: 'food' | 'clothes' | 'money';
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  donorCity?: string;
  anonymous: boolean;
  foodDetails?: FoodDetails;
  clothesDetails?: ClothesDetails;
  moneyDetails?: MoneyDetails;
  status: 'pending' | 'approved' | 'rejected';
  adminNote?: string;
  reviewedAt?: string;
  reviewedBy?: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [admins, setAdmins] = useState<any[]>([]);
  const [isCreateAdminOpen, setIsCreateAdminOpen] = useState(false);
  const [isLoadingAdmins, setIsLoadingAdmins] = useState(false);

  const {
    register: registerAdmin,
    handleSubmit: handleAdminSubmit,
    formState: { errors: adminErrors },
    reset: resetAdminForm,
  } = useForm<AdminRegister>({
    resolver: zodResolver(adminRegisterSchema),
  });

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const query = new URLSearchParams();
        if (filterType !== 'all') query.append('donationType', filterType);
        query.append('limit', '100');

        const response = await fetch(`/api/donations?${query.toString()}`);
        const data = await response.json();
        setDonations(data.donations);
      } catch (error) {
        console.error('Error fetching donations:', error);
        toast.error('Failed to fetch donations');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDonations();
  }, [filterType]);

  const handleStatusUpdate = async (donationId: string, status: 'approved' | 'rejected', note?: string) => {
    setUpdatingId(donationId);
    try {
      const response = await fetch(`/api/donations/${donationId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, adminNote: note }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update status');
      }

      const result = await response.json();
      setDonations(donations.map(d => d._id === donationId ? result.donation : d));
      toast.success(`Donation ${status === 'approved' ? 'approved' : 'rejected'} successfully. Email sent to donor.`);
    } catch (error: any) {
      console.error('Error updating status:', error);
      toast.error(error.message || 'Failed to update donation status');
    } finally {
      setUpdatingId(null);
    }
  };

  // Admin management functions
  const fetchAdmins = async () => {
    try {
      const response = await fetch('/api/admin/list');
      if (response.ok) {
        const data = await response.json();
        setAdmins(data.admins);
      }
    } catch (error) {
      console.error('Error fetching admins:', error);
    }
  };

  const handleCreateAdmin = async (data: AdminRegister) => {
    setIsLoadingAdmins(true);
    try {
      const response = await fetch('/api/admin/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create admin');
      }

      toast.success('Admin created successfully');
      resetAdminForm();
      setIsCreateAdminOpen(false);
      fetchAdmins();
    } catch (error: any) {
      toast.error(error.message || 'Failed to create admin');
    } finally {
      setIsLoadingAdmins(false);
    }
  };

  const handleDeleteAdmin = async (adminId: string, email: string) => {
    if (!confirm(`Are you sure you want to delete admin: ${email}?`)) return;

    try {
      const response = await fetch(`/api/admin/delete?id=${adminId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to delete admin');
      }

      toast.success('Admin deleted successfully');
      fetchAdmins();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete admin');
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      window.location.href = '/admin';
    } catch (error) {
      console.error('Logout error:', error);
      window.location.href = '/admin';
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  // Calculate statistics
  const filteredDonations = filterStatus === 'all' ? donations : donations.filter(d => d.status === filterStatus);

  const totalMoneyDonated = filteredDonations
    .filter(d => d.donationType === 'money')
    .reduce((sum, d) => sum + (d.moneyDetails?.amount || 0), 0);

  const pendingCount = donations.filter(d => d.status === 'pending').length;
  const approvedCount = donations.filter(d => d.status === 'approved').length;
  const rejectedCount = donations.filter(d => d.status === 'rejected').length;

  const foodDonations = filteredDonations.filter(d => d.donationType === 'food').length;
  const clothesDonations = filteredDonations.filter(d => d.donationType === 'clothes').length;
  const moneyDonations = filteredDonations.filter(d => d.donationType === 'money').length;

  const chartData = [
    { name: 'Food', value: foodDonations, fill: '#ff6b6b' },
    { name: 'Clothes', value: clothesDonations, fill: '#4ecdc4' },
    { name: 'Money', value: moneyDonations, fill: '#95e1d3' },
  ];

  const typeDistribution = [
    { name: 'Food Donations', count: foodDonations },
    { name: 'Clothes Donations', count: clothesDonations },
    { name: 'Money Donations', count: moneyDonations },
  ];

  const getDonationTypeColor = (type: string) => {
    switch (type) {
      case 'food':
        return 'bg-red-100 text-red-700';
      case 'clothes':
        return 'bg-cyan-100 text-cyan-700';
      case 'money':
        return 'bg-emerald-100 text-emerald-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'approved':
        return 'bg-green-100 text-green-700';
      case 'rejected':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'approved':
        return <CheckCircle className="w-4 h-4" />;
      case 'rejected':
        return <XCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const renderDonationDetails = (donation: Donation) => {
    switch (donation.donationType) {
      case 'food':
        return (
          <div className="text-xs text-muted-foreground">
            <p>Type: <span className="capitalize font-semibold">{donation.foodDetails?.foodType}</span></p>
            <p>Items: {donation.foodDetails?.items?.join(', ')}</p>
            <p>Qty: {donation.foodDetails?.quantity} {donation.foodDetails?.quantityUnit}</p>
            <p>Status: <span className="capitalize">{donation.foodDetails?.preparationStatus}</span></p>
          </div>
        );
      case 'clothes':
        return (
          <div className="text-xs text-muted-foreground">
            <p>Types: {donation.clothesDetails?.clothesType?.join(', ')}</p>
            <p>Condition: <span className="capitalize">{donation.clothesDetails?.condition}</span></p>
            <p>Sizes: {donation.clothesDetails?.sizes?.join(', ')}</p>
            <p>Qty: {donation.clothesDetails?.quantity} items</p>
          </div>
        );
      case 'money':
        return (
          <div className="text-xs text-muted-foreground">
            <p>Amount: <span className="font-semibold">₹{donation.moneyDetails?.amount}</span></p>
            <p>Method: <span className="capitalize">{donation.moneyDetails?.paymentMethod?.replace('_', ' ')}</span></p>
            {donation.moneyDetails?.isRecurring && (
              <p>Recurring: <span className="capitalize">{donation.moneyDetails?.recurringFrequency}</span></p>
            )}
            {donation.moneyDetails?.purpose && <p>Purpose: {donation.moneyDetails.purpose}</p>}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-2">Review and manage donations</p>
          </div>
          <div className="flex gap-3">
            <Link href="/">
              <Button variant="outline" size="sm">
                <span className="mr-2">←</span> Home
              </Button>
            </Link>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Admin Management Section */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Admin Management
                </CardTitle>
                <CardDescription>Manage admin accounts</CardDescription>
              </div>
              <Dialog open={isCreateAdminOpen} onOpenChange={setIsCreateAdminOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <UserPlus className="w-4 h-4 mr-2" />
                    Add Admin
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Admin</DialogTitle>
                    <DialogDescription>
                      Add a new admin account to the system.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAdminSubmit(handleCreateAdmin)} className="space-y-4">
                    <FieldGroup>
                      <Field>
                        <FieldLabel>Email</FieldLabel>
                        <Input
                          type="email"
                          placeholder="admin@example.com"
                          {...registerAdmin('email')}
                        />
                        {adminErrors.email && <p className="text-destructive text-sm mt-2">{adminErrors.email.message}</p>}
                      </Field>
                    </FieldGroup>
                    <FieldGroup>
                      <Field>
                        <FieldLabel>Password</FieldLabel>
                        <Input
                          type="password"
                          placeholder="••••••••"
                          {...registerAdmin('password')}
                        />
                        {adminErrors.password && <p className="text-destructive text-sm mt-2">{adminErrors.password.message}</p>}
                      </Field>
                    </FieldGroup>
                    <FieldGroup>
                      <Field>
                        <FieldLabel>Confirm Password</FieldLabel>
                        <Input
                          type="password"
                          placeholder="••••••••"
                          {...registerAdmin('confirmPassword')}
                        />
                        {adminErrors.confirmPassword && <p className="text-destructive text-sm mt-2">{adminErrors.confirmPassword.message}</p>}
                      </Field>
                    </FieldGroup>
                    <div className="flex gap-2 justify-end">
                      <Button type="button" variant="outline" onClick={() => setIsCreateAdminOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit" disabled={isLoadingAdmins}>
                        {isLoadingAdmins ? 'Creating...' : 'Create Admin'}
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {admins.length === 0 ? (
              <p className="text-center py-4 text-muted-foreground">Loading admins...</p>
            ) : (
              <div className="space-y-3">
                {admins.map((admin) => (
                  <div key={admin._id} className="flex justify-between items-center p-3 border border-border rounded-lg">
                    <div>
                      <p className="font-medium">{admin.email}</p>
                      <p className="text-sm text-muted-foreground">
                        Created: {new Date(admin.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDeleteAdmin(admin._id, admin.email)}
                    >
                      <UserMinus className="w-4 h-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Review</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-yellow-600">{pendingCount}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Approved</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-600">{approvedCount}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Rejected</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-red-600">{rejectedCount}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Money</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground">₹{totalMoneyDonated.toLocaleString()}</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Donations by Type</CardTitle>
              <CardDescription>Distribution of donation types</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Donation Count by Type</CardTitle>
              <CardDescription>Number of donations per type</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={typeDistribution}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Donations Table */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center gap-4 flex-wrap">
              <div>
                <CardTitle>Donations</CardTitle>
                <CardDescription>Manage and review all donation requests</CardDescription>
              </div>
              <div className="flex gap-2 flex-wrap">
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="food">Food</SelectItem>
                    <SelectItem value="clothes">Clothes</SelectItem>
                    <SelectItem value="money">Money</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-center py-8 text-muted-foreground">Loading...</p>
            ) : filteredDonations.length === 0 ? (
              <p className="text-center py-8 text-muted-foreground">No donations found</p>
            ) : (
              <div className="space-y-4">
                {filteredDonations.map((donation) => (
                  <div key={donation._id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex justify-between items-start mb-3 flex-wrap gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground">
                          {donation.anonymous ? 'Anonymous Donor' : donation.donorName}
                        </p>
                        {!donation.anonymous && (
                          <p className="text-xs text-muted-foreground">{donation.donorEmail} • {donation.donorPhone}</p>
                        )}
                        {donation.donorCity && (
                          <p className="text-xs text-muted-foreground">{donation.donorCity}</p>
                        )}
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <div className="flex gap-2">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold capitalize ${getDonationTypeColor(donation.donationType)}`}>
                            {donation.donationType}
                          </span>
                          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold capitalize ${getStatusColor(donation.status)}`}>
                            {getStatusIcon(donation.status)}
                            {donation.status}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {new Date(donation.createdAt).toLocaleDateString()} {new Date(donation.createdAt).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                    
                    <div className="bg-muted/50 rounded-lg p-3 mb-3">
                      {renderDonationDetails(donation)}
                    </div>

                    {donation.adminNote && (
                      <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg p-3 mb-3">
                        <p className="text-xs font-semibold text-blue-900 dark:text-blue-200">Admin Note:</p>
                        <p className="text-xs text-blue-800 dark:text-blue-300">{donation.adminNote}</p>
                      </div>
                    )}

                    {donation.status === 'pending' && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700 text-white"
                          onClick={() => handleStatusUpdate(donation._id, 'approved')}
                          disabled={updatingId !== null}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => {
                            const note = prompt('Enter rejection reason (optional):');
                            handleStatusUpdate(donation._id, 'rejected', note || undefined);
                          }}
                          disabled={updatingId !== null}
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Reject
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
