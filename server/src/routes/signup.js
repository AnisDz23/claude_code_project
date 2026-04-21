import { Router } from 'express';
import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';
import { signupSchema } from '../lib/validation.js';

const router = Router();
const prisma = new PrismaClient();

router.post('/', async (req, res) => {
  const parsed = signupSchema.safeParse(req.body);

  if (!parsed.success) {
    const errors = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field) errors[field] = issue.message;
    }
    return res.status(422).json({ success: false, errors });
  }

  const { fullName, email, password, dateOfBirth } = parsed.data;

  try {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(409).json({
        success: false,
        errors: { email: 'An account with this email already exists' },
      });
    }

    const password_hash = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        full_name: fullName,
        email,
        password_hash,
        date_of_birth: new Date(dateOfBirth),
      },
    });

    return res.status(201).json({ success: true, userId: user.id });
  } catch (err) {
    console.error('Signup error:', err);
    return res.status(500).json({
      success: false,
      errors: { _form: 'Something went wrong. Please try again later.' },
    });
  }
});

export default router;
