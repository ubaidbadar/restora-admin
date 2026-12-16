import { z } from 'zod';
import AuthForm from '../../components/auth_form';
import BrandMark from '../../components/brand_mark';
import Input from '../../ui/input';
import PasswordInput from '../../ui/password_input';
import Button from '../../ui/button';
import api from '../../config/api';
import authApi from '../../config/auth_api';
import useAuthStore from '../../store/auth_store';
import type AdminMe from '../../types/admin_me';

const schema = z.object({
  email: z.string().trim().pipe(z.email('Enter a valid email address.')),
  password: z.string().min(1, 'Enter your password.'),
});
export default function LoginPage({ message }: { message?: string }) {
  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <section className="w-full max-w-md rounded-card bg-surface p-6 shadow-card sm:p-8">
        <BrandMark />
        <h1 className="mt-7">Platform admin</h1>
        <p className="mt-2 mb-6 text-sm text-muted">Sign in with your verified Restora staff account.</p>
        {message && (
          <div role="alert" className="mb-4 text-sm text-danger-700">
            {message}{' '}
            <Button variant="primaryLink" onClick={() => location.reload()}>
              Try again
            </Button>
          </div>
        )}
        <AuthForm
          schema={schema}
          submitLabel="Sign in"
          busyLabel="Signing in…"
          fields={({ register, errors }) => (
            <>
              <Input
                label="Work email"
                autoComplete="username"
                type="email"
                required
                {...register('email')}
                error={errors.email?.message?.toString()}
              />
              <PasswordInput
                label="Password"
                autoComplete="current-password"
                required
                {...register('password')}
                error={errors.password?.message?.toString()}
              />
            </>
          )}
          onSubmit={async ({ data, setValue }) => {
            try {
              await authApi.post('/sign-in/email', data);
              const response = await api.get<AdminMe>('/me');
              useAuthStore.getState().setMe(response.data);
            } finally {
              setValue('password', '');
            }
          }}
        />
      </section>
    </main>
  );
}
