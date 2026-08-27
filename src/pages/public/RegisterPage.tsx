import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Mail, Lock, User, Phone, Hash, Building2, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Input, Select } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { departmentApi } from '../../lib/services';
import { useApi } from '../../hooks/useApi';
import { ROLE_HOMES } from '../../lib/nav';
import type { Department } from '../../lib/types';

interface RegisterForm {
  firstName: string; lastName: string; email: string; matricNumber: string;
  password: string; confirmPassword: string; phone: string; departmentId: string;
}

export function RegisterPage() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [showPwd, setShowPwd] = useState(false);
  const { data: departments } = useApi<Department[]>(() => departmentApi.list(), []);
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>();

  const activeDepts = (departments || []).filter((d) => d.status === 'active');

  const onSubmit = async (data: RegisterForm) => {
    if (data.password !== data.confirmPassword) { toast.error('Passwords do not match'); return; }
    try {
      await registerUser({ firstName: data.firstName, lastName: data.lastName, email: data.email, matricNumber: data.matricNumber, password: data.password, phone: data.phone, departmentId: data.departmentId });
      toast.success('Account created successfully!');
      navigate(ROLE_HOMES.student, { replace: true });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Registration failed';
      const axiosErr = err as { response?: { data?: { error?: string } } };
      toast.error(axiosErr.response?.data?.error || msg);
    }
  };

  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-900">Create a student account</h1>
      <p className="mt-2 text-sm text-gray-600">Register to manage your departmental dues and payments.</p>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Input label="First Name" placeholder="John" leftIcon={<User className="h-4 w-4" />} error={errors.firstName?.message} {...register('firstName', { required: 'First name is required' })} />
          <Input label="Last Name" placeholder="Doe" leftIcon={<User className="h-4 w-4" />} error={errors.lastName?.message} {...register('lastName', { required: 'Last name is required' })} />
        </div>
        <Input label="Email Address" type="email" placeholder="you@student.aope.edu.ng" leftIcon={<Mail className="h-4 w-4" />} error={errors.email?.message} {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' } })} />
        <Input label="Matric Number" placeholder="CSC/2021/001" leftIcon={<Hash className="h-4 w-4" />} error={errors.matricNumber?.message} {...register('matricNumber', { required: 'Matric number is required' })} />
        <Input label="Phone Number" placeholder="08012345678" leftIcon={<Phone className="h-4 w-4" />} error={errors.phone?.message} {...register('phone', { required: 'Phone number is required' })} />
        <Select label="Department" error={errors.departmentId?.message} {...register('departmentId', { required: 'Please select a department' })}>
          <option value="">Select your department</option>
          {activeDepts.map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}
        </Select>
        <div className="relative">
          <Input label="Password" type={showPwd ? 'text' : 'password'} placeholder="Min. 8 characters" leftIcon={<Lock className="h-4 w-4" />} error={errors.password?.message} {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Password must be at least 8 characters' } })} />
          <button type="button" onClick={() => setShowPwd((s) => !s)} className="absolute right-3 top-[38px] text-gray-400 hover:text-gray-600">{showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
        </div>
        <Input label="Confirm Password" type={showPwd ? 'text' : 'password'} placeholder="Re-enter password" leftIcon={<Lock className="h-4 w-4" />} error={errors.confirmPassword?.message} {...register('confirmPassword', { required: 'Please confirm your password' })} />
        <Button type="submit" className="w-full" size="lg" leftIcon={<Building2 className="h-4 w-4" />}>Create account</Button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-600">Already have an account?{' '}
        <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-700">Sign in</Link>
      </p>
    </section>
  );
}
