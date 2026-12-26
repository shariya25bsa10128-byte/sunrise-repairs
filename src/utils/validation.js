
export function validateCustomerDetails({ name, phone }) {
  const errors = {};

  const trimmedName = name.trim();

  if (!trimmedName) {
    errors.name = "Please enter your full name.";
  } else if (trimmedName.length < 2) {
    errors.name = "Name must contain at least 2 characters.";
  } else if (!/^[\p{L}\p{M} .'-]+$/u.test(trimmedName)) {
    errors.name = "Please enter a valid name.";
  }

  if (!phone.trim()) {
    errors.phone = "Please enter your mobile number.";
  } else if (!/^[6-9]\d{9}$/.test(phone)) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }

  return errors;
}
