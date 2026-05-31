import {
  createSlice,
  createAsyncThunk
} from "@reduxjs/toolkit";

import API from "../../api/axios";

const initialState = {
  applications: [],
  savedJobs: [],
  applicants: [],
  loading: false,
  error: null
};

export const applyJob = createAsyncThunk(
  "applications/apply",
  async ({ jobId, formData }, thunkAPI) => {
    try {
      const { data } = await API.post(
        `/applications/apply/${jobId}`,
        formData
      );

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response.data.message
      );
    }
  }
);

export const getCandidateApplications =
  createAsyncThunk(
    "applications/candidate",
    async (_, thunkAPI) => {
      try {
        const { data } = await API.get(
          "/applications/candidate"
        );

        return data;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response.data.message
        );
      }
    }
  );

export const saveJob = createAsyncThunk(
  "applications/saveJob",
  async (jobId, thunkAPI) => {
    try {
      const { data } = await API.post(
        `/applications/save/${jobId}`
      );

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response.data.message
      );
    }
  }
);

export const getSavedJobs = createAsyncThunk(
  "applications/getSavedJobs",
  async (_, thunkAPI) => {
    try {
      const { data } = await API.get(
        "/applications/saved"
      );

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response.data.message
      );
    }
  }
);

export const getApplicants = createAsyncThunk(
  "applications/getApplicants",
  async (jobId, thunkAPI) => {
    try {
      const { data } = await API.get(
        `/applications/applicants/${jobId}`
      );

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response.data.message
      );
    }
  }
);

const applicationSlice = createSlice({
  name: "applications",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(
        getCandidateApplications.fulfilled,
        (state, action) => {
          state.applications = action.payload;
        }
      )

      .addCase(
        getSavedJobs.fulfilled,
        (state, action) => {
          state.savedJobs = action.payload;
        }
      )

      .addCase(
        getApplicants.fulfilled,
        (state, action) => {
          state.applicants = action.payload;
        }
      );
  }
});

export default applicationSlice.reducer;