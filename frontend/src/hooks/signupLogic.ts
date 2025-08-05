import { useState } from 'react';

interface SignupValue {
  first: string;
  middle: string;
  last: string;
  PhoneNumber: string;
  state: string;
  email: string;
  password: string;
  country: string;
  city: string;
  street: string;
  houseNumber: string;
  zip: string;
  isBusiness: boolean;
  isAdmin: boolean;
}

const useSignupLogic = () => {
  const [signupValue, setSignupValue] = useState<SignupValue>({
    first: '',
    middle: '',
    last: '',
    PhoneNumber: '',
    state: '',
    email: '',
    password: '',
    country: '',
    city: '',
    street: '',
    houseNumber: '',
    zip: '',
    isBusiness: false,
    isAdmin: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSignupValue((currentState) => ({
      ...currentState,
      [e.target.id]: e.target.value,
    }));
  };

  return { signupValue, handleInputChange };
};

export default useSignupLogic; 