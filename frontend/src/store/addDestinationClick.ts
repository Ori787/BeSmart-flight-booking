import { createSlice } from '@reduxjs/toolkit';

interface AddDestinationClickState {
  clicked: boolean;
}

const initialState: AddDestinationClickState = {
  clicked: false,
};

const addDestinationClick = createSlice({
  name: 'addDestinationClicked',
  initialState,
  reducers: {
    didClick(state) {
      state.clicked = true;
    },
    didNotClick(state) {
      state.clicked = false;
    },
  },
});

export const DestinationclickActions = addDestinationClick.actions;

export default addDestinationClick.reducer; 