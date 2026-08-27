import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { ROLE_HOMES } from '../../lib/nav';

interface LoginForm { email: string; password: string; }

export function LoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [showPwd, setShowPwd] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>();

  if (user) { return <Navigate to={ROLE_HOMES[user.role]} replace />; }

  const onSubmit = async (data: LoginForm) => {
    try {
      const u = await login(data.email, data.password);
      toast.success('Welcome back!');
      navigate(ROLE_HOMES[u.role], { replace: true });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Login failed';
      const axiosErr = err as { response?: { data?: { error?: string } } };
      toast.error(axiosErr.response?.data?.error || msg);
    }
  };

  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-900">Sign in to your account</h1>
      <p className="mt-2 text-sm text-gray-600">Enter your credentials to access your dashboard.</p>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <Input label="Email Address" type="email" placeholder="you@aope.edu.ng" leftIcon={<Mail className="h-4 w-4" />} error={errors.email?.message}
          {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' } })} />
        <div className="relative">
          <Input label="Password" type={showPwd ? 'text' : 'password'} placeholder="Enter your password" leftIcon={<Lock className="h-4 w-4" />} error={errors.password?.message}
            {...register('password', { required: 'Password is required' })} />
          <button type="button" onClick={() => setShowPwd((s) => !s)} className="absolute right-3 top-[38px] text-gray-400 hover:text-gray-600">{showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
        </div>
        <div className="flex items-center justify-between"><Link to="/forgot-password" className="text-xs font-medium text-blue-600 hover:text-blue-700">Forgot password?</Link></div>
        <Button type="submit" className="w-full" size="lg">Sign in</Button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-600">Don't have an account? <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-700">Register as a student</Link></p>
      <div className="mt-6 rounded-lg bg-blue-50 border border-blue-100 p-4 text-xs text-blue-800">
        <p className="font-semibold mb-1">Demo credentials</p>
        <p>Super Admin: admin@aope.edu.ng / Admin123@</p>
        <p>Executive: exec.cs@aope.edu.ng / Executive123@</p>
        <p>Student: adebayo.johnson@student.aope.edu.ng / Student123@</p>
      </div>
    </section>
  );
}
