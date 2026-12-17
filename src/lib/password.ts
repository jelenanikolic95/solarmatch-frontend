/**
 * The same password rules as the backend (app/schemas/auth.py), shown while typing.
 * The backend is what enforces them.
 */
export function passwordRules(password: string) {
  return [
    { label: 'At least 7 characters', ok: [...password].length >= 7 },
    { label: 'An uppercase letter', ok: /\p{Lu}/u.test(password) },
    // A symbol: anything that isn't a letter, a digit or a space
    { label: 'A symbol, e.g. ! ? # @', ok: /[^\p{L}\p{N}\s]/u.test(password) },
  ]
}

export const isStrongPassword = (password: string) => passwordRules(password).every((r) => r.ok)
