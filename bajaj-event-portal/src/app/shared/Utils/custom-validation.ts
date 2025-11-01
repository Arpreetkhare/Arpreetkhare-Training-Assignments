import { AbstractControl, ValidationErrors } from '@angular/forms';

export function NumberValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;

  // Allow empty value — 'required' validator will handle emptiness
  if (!value) return null;

  // ✅ Check only digits
  const isValid = /^[0-9]+$/.test(value);

  return isValid ? null : { invalidPhone: true };
}
