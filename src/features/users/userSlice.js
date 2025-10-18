import { createSlice } from '@reduxjs/toolkit';

// Define the initial state for the users slice
const initialState = {
  users: [],
};

// Create the slice using createSlice from Redux Toolkit
export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    // Reducer for adding a new user
    addUser: (state, action) => {
      // The payload (action.payload) is the new user object
      state.users.push(action.payload);
    },
  },
});

// Export the action creator for adding a user
export const { addUser } = usersSlice.actions;

// Export the reducer function
export default usersSlice.reducer;
