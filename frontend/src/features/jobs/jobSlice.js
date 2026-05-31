import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import API from "../../api/axios";

const initialState = {
  jobs: [],
  loading: false,
  error: null
};

export const createJob = createAsyncThunk(
  "jobs/create",
  async (jobData, thunkAPI) => {
    try {
      const { data } = await API.post("/jobs", jobData);

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response.data.message
      );
    }
  }
);

export const getRecruiterJobs = createAsyncThunk(
  "jobs/recruiterJobs",
  async (_, thunkAPI) => {
    try {
      const { data } = await API.get(
        "/jobs/recruiter/my-jobs"
      );

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response.data.message
      );
    }
  }
);

export const getAllJobs = createAsyncThunk(
  "jobs/all",
  async (_, thunkAPI) => {
    try {
      const { data } = await API.get("/jobs");

      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response.data.message
      );
    }
  }
);

export const deleteJob = createAsyncThunk(
  "jobs/delete",
  async (id, thunkAPI) => {
    try {
      await API.delete(`/jobs/${id}`);

      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response.data.message
      );
    }
  }
);

const jobSlice = createSlice({
  name: "jobs",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getAllJobs.pending, (state) => {
        state.loading = true;
      })

      .addCase(getAllJobs.fulfilled, (state, action) => {
        state.loading = false;
        state.jobs = action.payload;
      })

      .addCase(getAllJobs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getRecruiterJobs.fulfilled, (state, action) => {
        state.jobs = action.payload;
      })

      .addCase(createJob.fulfilled, (state, action) => {
        state.jobs.unshift(action.payload);
      })

      .addCase(deleteJob.fulfilled, (state, action) => {
        state.jobs = state.jobs.filter(
          (job) => job._id !== action.payload
        );
      });
  }
});

export default jobSlice.reducer;