import { z } from 'zod';

const today = () => new Date();

export const signupSchema = z
  .object({
    fullName: z
      .string()
      .min(2, 'Full name must be at least 2 characters')
      .max(100, 'Full name must be at most 100 characters')
      .regex(/^[a-zA-Z\s'-]+$/, 'Full name contains invalid characters'),

    email: z
      .string()
      .email('Please enter a valid email address')
      .max(255, 'Email must be at most 255 characters')
      .toLowerCase(),

    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Password must include at least one uppercase letter')
      .regex(/[a-z]/, 'Password must include at least one lowercase letter')
      .regex(/[0-9]/, 'Password must include at least one number'),

    confirmPassword: z.string(),

    dateOfBirth: z
      .string()
      .refine((val) => !isNaN(Date.parse(val)), 'Please enter a valid date')
      .refine((val) => {
        const dob = new Date(val);
        const age = Math.floor(
          (today() - dob) / (365.25 * 24 * 60 * 60 * 1000)
        );
        return age >= 18;
      }, 'You must be at least 18 years old to sign up'),

    acceptTerms: z
      .boolean()
      .refine((val) => val === true, 'You must accept the terms of service'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });
