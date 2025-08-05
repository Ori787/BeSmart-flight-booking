import axios from 'axios';
import { useState } from 'react';
import { SigninSchema } from '../../Validation/SigninJoi';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { authActions } from '../../store/authSlice';
import { jwtDecode } from 'jwt-decode';
import ROUTES from '../../Routes/routesModel';
import { storeToken } from '../../services/tokenStorage';
import { useAutoLogin } from '../../hooks/useAutoLogin';
import type { UserData } from '../../store/authSlice';

interface LoginValue {
  email: string;
  password: string;
}

interface LoginResponse {
  success: boolean;
  data: {
    token: string;
    user: {
      id: string;
      email: string;
      name: string;
      isAdmin: boolean;
    };
  };
  message: string;
}

const LoginLogic = () => {
  const autoLogin = useAutoLogin();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loginValue, setLoginValue] = useState<LoginValue>({
    email: '',
    password: '',
  });

  const [rememberMe, setRememberMe] = useState(false);

  const HandleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginValue(currentState => ({
      ...currentState,
      [e.target.id]: e.target.value,
    }));
  };

  const handleRememberMe = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRememberMe(e.target.checked);
  };

  const request = loginValue;

  const HandleLoginClick = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const validation = SigninSchema.validate(loginValue);
      if (validation.error) {
        console.log('Validation Error:', validation.error);
        return;
      }

      const { data } = await axios.post<LoginResponse>(
        '/api/auth/login',
        request
      );

      if (data && data.data && data.data.token) {
        const dataFromToken = jwtDecode(data.data.token) as UserData;
        dispatch(authActions.login(dataFromToken));
        storeToken(data.data.token);
        navigate(ROUTES.HOME);
        if (rememberMe) {
          autoLogin();
        }
      }
    } catch (err: any) {
      console.log('Error', err.response?.data);
      alert('Invalid password or email. Please try again.');
    }
  };

  return {
    loginValue,
    HandleInputChange,
    HandleLoginClick,
    handleRememberMe,
    rememberMe,
  };
};

export default LoginLogic;
