import { getPasswordStrength } from '../lib/validation.js';

export default function PasswordStrength({ password }) {
  const { score, label, color } = getPasswordStrength(password);
  const maxScore = 6;

  if (!password) return null;

  return (
    <div className="mt-1" aria-live="polite" aria-label={`Password strength: ${label}`}>
      <div className="flex gap-1 mb-1">
        {Array.from({ length: maxScore }).map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
              i < score ? color : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
      {label && (
        <p className={`text-xs font-medium ${
          label === 'Weak' ? 'text-red-600' :
          label === 'Fair' ? 'text-yellow-600' :
          label === 'Good' ? 'text-blue-600' :
          'text-green-600'
        }`}>
          {label}
        </p>
      )}
    </div>
  );
}
