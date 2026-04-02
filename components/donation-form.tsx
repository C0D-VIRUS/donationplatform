'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { donationSchema, Donation } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field';
import { toast } from 'sonner';
import { useState } from 'react';

export function DonationForm() {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    control,
    reset,
    formState: { errors },
  } = useForm<z.infer<typeof donationSchema>>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      donationType: 'money',
      anonymous: false,
      donorName: '',
      donorEmail: '',
      donorPhone: '',
      donorCity: '',
      donorPincode: '',
      message: '',
      moneyDetails: {
        amount: 0,
        paymentMethod: 'credit_card',
        purpose: '',
        isRecurring: false,
        recurringFrequency: 'monthly',
      },
    },
  });

  const currentDonationType = watch('donationType');
  const anonymous = watch('anonymous');

  const onSubmit = async (data: z.infer<typeof donationSchema>) => {
    console.log('Form submitted with data:', data);
    setIsLoading(true);

    try {
      console.log('Making API request to /api/donations...');
      const response = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      console.log('API response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json();
        console.error('API error response:', errorData);
        throw new Error(errorData.error || 'Failed to create donation');
      }

      const result = await response.json();
      console.log('API success response:', result);

      toast.success('Thank you for your generous donation!');
      reset();
      setTimeout(() => {
        window.location.href = '/success';
      }, 1500);
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to process donation. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submit event triggered');

    handleSubmit(
      onSubmit,
      (errors) => {
        console.log('Validation errors:', JSON.stringify(errors, null, 2));
        toast.error('Please fill all required fields correctly');
      }
    )(e);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Make a Donation</CardTitle>
        <CardDescription>
          Choose what you'd like to donate and fill in the details below.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleFormSubmit} className="space-y-6">
          {/* Donation Type Selection */}
          <FieldGroup>
            <Field>
              <FieldLabel>What would you like to donate?</FieldLabel>
              <Controller
                name="donationType"
                control={control}
                render={({ field }) => (
                  <div className="grid grid-cols-3 gap-3 mt-2">
                    {(['food', 'clothes', 'money'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => field.onChange(type)}
                        className={`p-3 rounded-lg border-2 transition-all capitalize font-medium ${
                          field.value === type
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-input bg-card text-foreground hover:border-primary/50'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                )}
              />
            </Field>
          </FieldGroup>

          {/* Common Donor Fields */}
          <div className="space-y-4">
            <FieldGroup>
              <Field>
                <FieldLabel>Your Name</FieldLabel>
                <Input
                  placeholder="John Doe"
                  {...register('donorName')}
                />
                {errors.donorName && <p className="text-destructive text-sm mt-2">{errors.donorName.message}</p>}
              </Field>
            </FieldGroup>

            <FieldGroup>
              <Field>
                <FieldLabel>Email Address</FieldLabel>
                <Input
                  type="email"
                  placeholder="john@example.com"
                  {...register('donorEmail')}
                />
                {errors.donorEmail && <p className="text-destructive text-sm mt-2">{errors.donorEmail.message}</p>}
              </Field>
            </FieldGroup>

            <FieldGroup>
              <Field>
                <FieldLabel>Phone Number</FieldLabel>
                <Input
                  placeholder="1234567890"
                  {...register('donorPhone')}
                />
                {errors.donorPhone && <p className="text-destructive text-sm mt-2">{errors.donorPhone.message}</p>}
              </Field>
            </FieldGroup>

            <FieldGroup>
              <Field>
                <FieldLabel>City (Optional)</FieldLabel>
                <Input
                  placeholder="New York"
                  {...register('donorCity')}
                />
              </Field>
            </FieldGroup>

            <FieldGroup>
              <Field>
                <FieldLabel>Pincode (Optional)</FieldLabel>
                <Input
                  placeholder="10001"
                  {...register('donorPincode')}
                />
              </Field>
            </FieldGroup>
          </div>

          {/* Food Donation Fields */}
          {currentDonationType === 'food' && (
            <div className="space-y-4 border-t pt-4">
              <h3 className="font-semibold text-lg">Food Details</h3>

              <FieldGroup>
                <Field>
                  <FieldLabel>Food Type</FieldLabel>
                  <Controller
                    name="foodDetails.foodType"
                    control={control}
                    defaultValue="veg"
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value || "veg"}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select food type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="veg">Vegetarian</SelectItem>
                          <SelectItem value="non-veg">Non-Vegetarian</SelectItem>
                          <SelectItem value="mixed">Mixed</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {(errors as any).foodDetails?.foodType && (
                    <p className="text-destructive text-sm mt-2">{(errors as any).foodDetails.foodType.message}</p>
                  )}
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>Food Items (comma-separated)</FieldLabel>
                  <Input
                    placeholder="Rice, Dal, Vegetables"
                    {...register('foodDetails.items', {
                      setValueAs: (value) => typeof value === 'string' && value ? value.split(',').map((item: string) => item.trim()).filter(Boolean) : []
                    })}
                  />
                  {(errors as any).foodDetails?.items && (
                    <p className="text-destructive text-sm mt-2">{(errors as any).foodDetails.items.message}</p>
                  )}
                </Field>
              </FieldGroup>

              <div className="grid grid-cols-2 gap-4">
                <FieldGroup>
                  <Field>
                    <FieldLabel>Quantity</FieldLabel>
                    <Input
                      type="number"
                      placeholder="10"
                      {...register('foodDetails.quantity', { valueAsNumber: true })}
                    />
                    {(errors as any).foodDetails?.quantity && (
                      <p className="text-destructive text-sm mt-2">{(errors as any).foodDetails.quantity.message}</p>
                    )}
                  </Field>
                </FieldGroup>

                <FieldGroup>
                  <Field>
                    <FieldLabel>Unit</FieldLabel>
                    <Input
                      placeholder="kg"
                      {...register('foodDetails.quantityUnit')}
                    />
                    {(errors as any).foodDetails?.quantityUnit && (
                      <p className="text-destructive text-sm mt-2">{(errors as any).foodDetails.quantityUnit.message}</p>
                    )}
                  </Field>
                </FieldGroup>
              </div>

              <FieldGroup>
                <Field>
                  <FieldLabel>Preparation Status</FieldLabel>
                  <Controller
                    name="foodDetails.preparationStatus"
                    control={control}
                    defaultValue="raw"
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value || "raw"}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="raw">Raw</SelectItem>
                          <SelectItem value="cooked">Cooked</SelectItem>
                          <SelectItem value="packaged">Packaged</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {(errors as any).foodDetails?.preparationStatus && (
                    <p className="text-destructive text-sm mt-2">{(errors as any).foodDetails.preparationStatus.message}</p>
                  )}
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>Expiry Date (Optional)</FieldLabel>
                  <Input
                    type="datetime-local"
                    {...register('foodDetails.expiryDate')}
                  />
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>Special Instructions (Optional)</FieldLabel>
                  <Textarea
                    placeholder="Any special handling instructions..."
                    {...register('foodDetails.specialInstructions')}
                    className="resize-none"
                  />
                </Field>
              </FieldGroup>
            </div>
          )}
          {/* Clothes Donation Fields */}
          {currentDonationType === 'clothes' && (
            <div className="space-y-4 border-t pt-4">
              <h3 className="font-semibold text-lg">Clothes Details</h3>

              <FieldGroup>
                <Field>
                  <FieldLabel>Clothing Types (comma-separated)</FieldLabel>
                  <Input
                    placeholder="Shirts, Pants, Dresses"
                    {...register('clothesDetails.clothesType', {
                      setValueAs: (value) => typeof value === 'string' && value ? value.split(',').map((item: string) => item.trim()).filter(Boolean) : []
                    })}
                  />
                  {(errors as any).clothesDetails?.clothesType && (
                    <p className="text-destructive text-sm mt-2">{(errors as any).clothesDetails.clothesType.message}</p>
                  )}
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>Condition</FieldLabel>
                  <Controller
                    name="clothesDetails.condition"
                    control={control}
                    defaultValue="good"
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value || "good"}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select condition" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new">New</SelectItem>
                          <SelectItem value="like-new">Like New</SelectItem>
                          <SelectItem value="good">Good</SelectItem>
                          <SelectItem value="fair">Fair</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {(errors as any).clothesDetails?.condition && (
                    <p className="text-destructive text-sm mt-2">{(errors as any).clothesDetails.condition.message}</p>
                  )}
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>Sizes (comma-separated)</FieldLabel>
                  <Input
                    placeholder="S, M, L, XL"
                    {...register('clothesDetails.sizes', {
                      setValueAs: (value) => value ? value.split(',').map((item: string) => item.trim()).filter(Boolean) : []
                    })}
                  />
                  {(errors as any).clothesDetails?.sizes && (
                    <p className="text-destructive text-sm mt-2">{(errors as any).clothesDetails.sizes.message}</p>
                  )}
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>Total Quantity</FieldLabel>
                  <Input
                    type="number"
                    placeholder="5"
                    {...register('clothesDetails.quantity', { valueAsNumber: true })}
                  />
                  {(errors as any).clothesDetails?.quantity && (
                    <p className="text-destructive text-sm mt-2">{(errors as any).clothesDetails.quantity.message}</p>
                  )}
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>Seasonal (Optional)</FieldLabel>
                  <Input
                    placeholder="Summer, Winter"
                    {...register('clothesDetails.seasonal')}
                  />
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>Special Instructions (Optional)</FieldLabel>
                  <Textarea
                    placeholder="Any special notes about the clothes..."
                    {...register('clothesDetails.specialInstructions')}
                    className="resize-none"
                  />
                </Field>
              </FieldGroup>
            </div>
          )}

          {/* Money Donation Fields */}
          {currentDonationType === 'money' && (
            <div className="space-y-4 border-t pt-4">
              <h3 className="font-semibold text-lg">Donation Amount</h3>

              <FieldGroup>
                <Field>
                  <FieldLabel>Amount ($)</FieldLabel>
                  <Input
                    type="number"
                    placeholder="100"
                    {...register('moneyDetails.amount', { valueAsNumber: true })}
                  />
                  {(errors as any).moneyDetails?.amount && (
                    <p className="text-destructive text-sm mt-2">{(errors as any).moneyDetails.amount.message}</p>
                  )}
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>Payment Method</FieldLabel>
                  <Controller
                    name="moneyDetails.paymentMethod"
                    control={control}
                    defaultValue="credit_card"
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value || "credit_card"}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select payment method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="credit_card">Credit Card</SelectItem>
                          <SelectItem value="debit_card">Debit Card</SelectItem>
                          <SelectItem value="upi">UPI</SelectItem>
                          <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {(errors as any).moneyDetails?.paymentMethod && (
                    <p className="text-destructive text-sm mt-2">{(errors as any).moneyDetails.paymentMethod.message}</p>
                  )}
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>Purpose (Optional)</FieldLabel>
                  <Input
                    placeholder="e.g., Emergency Relief"
                    {...register('moneyDetails.purpose')}
                  />
                </Field>
              </FieldGroup>

              <div className="flex items-center space-x-2">
                <Controller
                  name="moneyDetails.isRecurring"
                  control={control}
                  render={({ field }) => (
                    <Checkbox
                      id="recurring"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  )}
                />
                <label htmlFor="recurring" className="text-sm font-medium">
                  Make this a recurring donation
                </label>
              </div>

              {watch('moneyDetails.isRecurring') && (
                <FieldGroup>
                  <Field>
                    <FieldLabel>Frequency</FieldLabel>
                    <Controller
                      name="moneyDetails.recurringFrequency"
                      control={control}
                      defaultValue="monthly"
                      render={({ field }) => (
                        <Select onValueChange={field.onChange} value={field.value || "monthly"}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select frequency" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="monthly">Monthly</SelectItem>
                            <SelectItem value="quarterly">Quarterly</SelectItem>
                            <SelectItem value="yearly">Yearly</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </Field>
                </FieldGroup>
              )}
            </div>
          )}

          {/* Optional Message & Anonymous */}
          <div className="space-y-4 border-t pt-4">
            <FieldGroup>
              <Field>
                <FieldLabel>Message (Optional)</FieldLabel>
                <Textarea
                  placeholder="Share why this cause is important to you..."
                  {...register('message')}
                  className="resize-none"
                />
              </Field>
            </FieldGroup>

            <div className="flex items-center space-x-2">
              <Controller
                name="anonymous"
                control={control}
                render={({ field }) => (
                  <Checkbox
                    id="anonymous"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                )}
              />
              <label htmlFor="anonymous" className="text-sm font-medium">
                Make this donation anonymous
              </label>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : 'Donate Now'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
