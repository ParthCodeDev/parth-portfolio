import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/api";
import { portfolioSeed } from "../../data/portfolioSeed";

export const fetchPortfolio = createAsyncThunk(
  "portfolio/fetchPortfolio",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/portfolio");
      return response.data.data;
    } catch (error) {
      if (error.code === "ERR_NETWORK") {
        return portfolioSeed;
      }

      return rejectWithValue(
        error.response?.data?.message || "Unable to load portfolio content.",
      );
    }
  },
);

const portfolioSlice = createSlice({
  name: "portfolio",
  initialState: {
    data: portfolioSeed,
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPortfolio.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchPortfolio.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchPortfolio.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Unable to load portfolio content.";
      });
  },
});

export default portfolioSlice.reducer;
