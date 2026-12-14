import { Check, X } from 'lucide-react';
import { PASSWORD_RULES } from '../../utils/authValidation';

interface PasswordRequirementsProps {
  password: string;
}

export function PasswordRequirements({
  password,
}: PasswordRequirementsProps) {
  return (
    <div className="mt-3 space-y-2">
      <p className="text-xs font-medium text-dark-brown/70">
        Your password must contain:
      </p>

      <ul className="space-y-1">
        {PASSWORD_RULES.map((rule) => {
          const isValid = rule.validate(password);

          return (
            <li
              key={rule.label}
              className={`flex items-center gap-2 text-xs ${
                isValid
                  ? 'text-green-700'
                  : 'text-dark-brown/50'
              }`}
            >
              {isValid ? (
                <Check size={14} aria-hidden="true" />
              ) : (
                <X size={14} aria-hidden="true" />
              )}

              <span>{rule.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}