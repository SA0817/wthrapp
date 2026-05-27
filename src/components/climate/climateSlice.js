import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// API request
export const getClimate = createAsyncThunk(
  "climate/getClimate",

  async (place) => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${place}&appid=YOUR_API_KEY&units=metric`
    );

    const result = await res.json();

    if (!res.ok) {
      throw new Error("City not found");
    }

    return result;
  }
);

const climateSlice = createSlice({
  name: "climate",

  initialState: {
    info: null,
    isLoading: false,
    problem: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(getClimate.pending, (state) => {
        state.isLoading = true;
        state.problem = null;
      })

      .addCase(getClimate.fulfilled, (state, action) => {
        state.isLoading = false;
        state.info = action.payload;
      })

      .addCase(getClimate.rejected, (state, action) => {
        state.isLoading = false;
        state.problem = action.error.message;
      });
  },
});

export default climateSlice.reducer;