import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Mail, ArrowLeft } from 'lucide-react';
import { AuthShell } from '../../components/layouts/AuthShell';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { authApi } from '../../lib/services';

interface ForgotForm { email: string; }

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors } } = useForm<ForgotForm>();

  const onSubmit = async (data: ForgotForm) => {
    setLoading(true);
    try {
      const res = await authApi.forgotPassword(data.email);
      setResult(res.message);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Request failed';
      const axiosErr = err as { response?: { data?: { error?: string } } };
      toast.error(axiosErr.response?.data?.error || msg);
    } finally { setLoading(false); }
  };

  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-900">Forgot password?</h1>
      <p className="mt-2 text-sm text-gray-600">Enter your email and we'll generate a temporary password for this demo.</p>
      {result ? (
        <div className="mt-8 rounded-lg bg-emerald-50 border border-emerald-200 p-4">
          <p className="text-sm text-emerald-800">{result}</p>
          <Button className="mt-4 w-full" onClick={() => navigate('/login')}>Back to sign in</Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
          <Input label="Email Address" type="email" placeholder="you@aope.edu.ng" leftIcon={<Mail className="h-4 w-4" />} error={errors.email?.message}
            {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' } })} />
          <Button type="submit" className="w-full" size="lg" loading={loading}>Reset password</Button>
        </form>
      )}
      <p className="mt-6 text-center"><Link to="/login" className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"><ArrowLeft className="h-4 w-4" /> Back to sign in</Link></p>
    </section>
  );
}
