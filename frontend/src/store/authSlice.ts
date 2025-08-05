import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UserData {
  id: string;
  email: string;
  name: string;
  isAdmin: boolean;
}

interface AuthState {
  loggedIn: boolean;
  userData: UserData | undefined;
}

const initialState: AuthState = {
  loggedIn: false,
  userData: undefined,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action: PayloadAction<UserData>) {
      state.loggedIn = true;
      state.userData = action.payload;
    },
    logout(state) {
      state.loggedIn = false;
      state.userData = undefined;
    },
  },
});

export const authActions = authSlice.actions;

export default authSlice.reducer;
