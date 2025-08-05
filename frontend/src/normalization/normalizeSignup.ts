interface SignupValue {
  first: string;
  middle: string;
  last: string;
  PhoneNumber: string;
  email: string;
  password: string;
  country: string;
  zip: string;
  city: string;
  street: string;
  houseNumber: string;
  isBusiness: boolean;
}

interface NormalizedSignup {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  password: string;
  address?: {
    country?: string;
    zip?: number;
    city?: string;
    street?: string;
    houseNumber?: string;
  };
  isBusiness: boolean;
}

const normalizeSignup = (signupValue: SignupValue): NormalizedSignup => {
  return {
    firstName: signupValue.first,
    lastName: signupValue.last,
    phone: signupValue.PhoneNumber,
    email: signupValue.email,
    password: signupValue.password,
    address: {
      country: signupValue.country || undefined,
      zip: signupValue.zip ? +signupValue.zip : undefined,
      city: signupValue.city || undefined,
      street: signupValue.street || undefined,
      houseNumber: signupValue.houseNumber || undefined,
    },
    isBusiness: signupValue.isBusiness,
  };
};

export default normalizeSignup;
