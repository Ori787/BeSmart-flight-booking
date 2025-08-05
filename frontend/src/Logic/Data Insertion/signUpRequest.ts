import axios from 'axios';
import normalizeSignup from '../../normalization/normalizeSignup';
import ROUTES from '../../Routes/routesModel';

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

const SignupRequest = async (signupValue: SignupValue) => {
  try {
    console.log('Sending signup request...', signupValue);
    const request = normalizeSignup(signupValue);
    const { data } = await axios.post('/api/auth/register', request);
    console.log('Signup successful:', data);

    // Show success message
    alert('Signup successful! Please log in.');

    // Redirect to login page
    window.location.href = ROUTES.LOGIN;
  } catch (err: any) {
    console.error('Signup error:', err);

    // Show user-friendly error message
    const errorMessage =
      err.response?.data?.message ||
      err.message ||
      'Signup failed. Please try again.';
    alert(`Signup failed: ${errorMessage}`);
  }
};

export default SignupRequest;
