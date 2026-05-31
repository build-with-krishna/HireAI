import {
  createSlice,
  createAsyncThunk
} from "@reduxjs/toolkit";

import API from "../../api/axios";

const initialState = {
  recruiterAnalytics: null,
  candidateAnalytics: null,
  loading: false,
  error: null
};

export const getRecruiterAnalytics =
  createAsyncThunk(
    "analytics/recruiter",
    async (_, thunkAPI) => {
      try {
        const { data } = await API.get(
          "/analytics/recruiter"
        );

        return data;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response.data.message
        );
      }
    }
  );

export const getCandidateAnalytics =
  createAsyncThunk(
    "analytics/candidate",
    async (_, thunkAPI) => {
      try {
        const { data } = await API.get(
          "/analytics/candidate"
        );

        return data;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response.data.message
        );
      }
    }
  );

const analyticsSlice = createSlice({
  name: "analytics",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(
        getRecruiterAnalytics.fulfilled,
        (state, action) => {
          state.recruiterAnalytics =
            action.payload;
        }
      )

      .addCase(
        getCandidateAnalytics.fulfilled,
        (state, action) => {
          state.candidateAnalytics =
            action.payload;
        }
      );
  }
});

export default analyticsSlice.reducer;