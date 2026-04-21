import { useActionState, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signupSchema } from '../lib/validation.js';
import FormField from './FormField.jsx';
import PasswordStrength from './PasswordStrength.jsx';

const API_URL = import.meta.env.VITE_API_URL || '';

function inputClass(hasError) {
  return [
    'w-full px-3.5 py-2.5 rounded-xl border text-sm text-gray-900 placeholder-gray-400',
    'outline-none transition-all duration-200',
    'focus:ring-2 focus:ring-offset-0',
    hasError
      ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-200'
      : 'border-gray-300 bg-white focus:border-indigo-500 focus:ring-indigo-200',
  ].join(' ');
}

async function signupAction(_prevState, formData) {
  const raw = {
    fullName: formData.get('fullName'),
    email: formData.get('email'),
    password: formData.get('password'),
    confirmPassword: formData.get('confirmPassword'),
    dateOfBirth: formData.get('dateOfBirth'),
    acceptTerms: formData.get('acceptTerms') === 'on',
  };

  const parsed = signupSchema.safeParse(raw);
  if (!parsed.success) {
    const errors = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field && !errors[field]) errors[field] = issue.message;
    }
    return { errors, values: raw };
  }

  try {
    const res = await fetch(`${API_URL}/api/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsed.data),
    });
    const data = await res.json();

    if (!res.ok || !data.success) {
      return { errors: data.errors ?? { _form: 'Signup failed. Please try again.' }, values: raw };
    }

    return { success: true, userId: data.userId, values: raw };
  } catch {
    return {
      errors: { _form: 'Network error. Please check your connection and try again.' },
      values: raw,
    };
  }
}

export default function SignupForm() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [state, dispatch, isPending] = useActionState(async (prev, formData) => {
    const result = await signupAction(prev, formData);
    if (result.success) {
      navigate('/success', { state: { userId: result.userId } });
    }
    return result;
  }, { errors: {}, values: {} });

  const errors = state?.errors ?? {};
  const values = state?.values ?? {};

  return (
    <form action={dispatch} noValidate className="flex flex-col gap-5">
      {errors._form && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
        >
          <svg className="w-5 h-5 shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
          {errors._form}
        </div>
      )}

      <FormField label="Full name" id="fullName" error={errors.fullName} required>
        <input
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          defaultValue={values.fullName ?? ''}
          className={inputClass(!!errors.fullName)}
          placeholder="Jane Smith"
          aria-describedby={errors.fullName ? 'fullName-error' : undefined}
          aria-invalid={!!errors.fullName}
        />
      </FormField>

      <FormField label="Email address" id="email" error={errors.email} required>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={values.email ?? ''}
          className={inputClass(!!errors.email)}
          placeholder="jane@example.com"
          aria-describedby={errors.email ? 'email-error' : undefined}
          aria-invalid={!!errors.email}
        />
      </FormField>

      <FormField label="Password" id="password" error={errors.password} required>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            defaultValue={values.password ?? ''}
            onChange={(e) => setPassword(e.target.value)}
            className={`${inputClass(!!errors.password)} pr-11`}
            placeholder="At least 8 characters"
            aria-describedby={errors.password ? 'password-error' : undefined}
            aria-invalid={!!errors.password}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
        </div>
        <PasswordStrength password={password} />
      </FormField>

      <FormField label="Confirm password" id="confirmPassword" error={errors.confirmPassword} required>
        <div className="relative">
          <input
            id="confirmPassword"
            name="confirmPassword"
            type={showConfirm ? 'text' : 'password'}
            autoComplete="new-password"
            defaultValue={values.confirmPassword ?? ''}
            className={`${inputClass(!!errors.confirmPassword)} pr-11`}
            placeholder="Re-enter your password"
            aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
            aria-invalid={!!errors.confirmPassword}
          />
          <button
            type="button"
            onClick={() => setShowConfirm((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
            aria-label={showConfirm ? 'Hide password' : 'Show password'}
          >
            {showConfirm ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
        </div>
      </FormField>

      <FormField label="Date of birth" id="dateOfBirth" error={errors.dateOfBirth} required>
        <input
          id="dateOfBirth"
          name="dateOfBirth"
          type="date"
          defaultValue={values.dateOfBirth ?? ''}
          max={new Date(Date.now() - 18 * 365.25 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
          className={inputClass(!!errors.dateOfBirth)}
          aria-describedby={errors.dateOfBirth ? 'dateOfBirth-error' : undefined}
          aria-invalid={!!errors.dateOfBirth}
        />
      </FormField>

      <div className="flex flex-col gap-1">
        <label className="flex items-start gap-2.5 cursor-pointer group">
          <input
            id="acceptTerms"
            name="acceptTerms"
            type="checkbox"
            defaultChecked={values.acceptTerms === true}
            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
            aria-describedby={errors.acceptTerms ? 'acceptTerms-error' : undefined}
            aria-invalid={!!errors.acceptTerms}
          />
          <span className="text-sm text-gray-600 group-hover:text-gray-800 transition-colors">
            I agree to the{' '}
            <a href="#" className="font-medium text-indigo-600 hover:text-indigo-700 underline underline-offset-2">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="font-medium text-indigo-600 hover:text-indigo-700 underline underline-offset-2">
              Privacy Policy
            </a>
          </span>
        </label>
        {errors.acceptTerms && (
          <p id="acceptTerms-error" role="alert" className="flex items-center gap-1 text-sm text-red-600 ml-6">
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
            </svg>
            {errors.acceptTerms}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="relative mt-2 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isPending ? (
          <>
            <svg
              className="h-4 w-4 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Creating account…
          </>
        ) : (
          'Create account'
        )}
      </button>
    </form>
  );
}
