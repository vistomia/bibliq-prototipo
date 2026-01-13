import React, { useState } from 'react';
import { Card } from '../shared/Card';
import { Input } from '../shared/Input';
import { Button } from '../shared/Button';
import { UserPlus } from 'lucide-react';
export function UserRegistration() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    address: '',
    phone: ''
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would make an API call
    alert('User registered successfully!');
    setFormData({
      name: '',
      email: '',
      age: '',
      address: '',
      phone: ''
    });
  };
  return <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Register New User</h2>
        <p className="text-gray-500">Add a new library member to the system.</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Full Name" placeholder="e.g. João Silva" value={formData.name} onChange={e => setFormData({
            ...formData,
            name: e.target.value
          })} required />
            <Input label="Email Address" type="email" placeholder="e.g. joao@email.com" value={formData.email} onChange={e => setFormData({
            ...formData,
            email: e.target.value
          })} required />
            <Input label="Age" type="number" placeholder="e.g. 24" value={formData.age} onChange={e => setFormData({
            ...formData,
            age: e.target.value
          })} required />
            <Input label="Phone Number" placeholder="(88) 99999-9999" value={formData.phone} onChange={e => setFormData({
            ...formData,
            phone: e.target.value
          })} />
            <div className="md:col-span-2">
              <Input label="Address" placeholder="Street, Number, Neighborhood, City - State" value={formData.address} onChange={e => setFormData({
              ...formData,
              address: e.target.value
            })} required />
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t">
            <Button type="button" variant="ghost" className="mr-4">
              Cancel
            </Button>
            <Button type="submit" leftIcon={<UserPlus className="w-4 h-4" />}>
              Register User
            </Button>
          </div>
        </form>
      </Card>
    </div>;
}