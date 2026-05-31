import {
  createSlice,
  createAsyncThunk
} from "@reduxjs/toolkit";

import API from "../../api/axios";

const initialState = {
  resume: null,
  atsResult: null,
  loading: false,
  error: null
};

export const uploadResume =
  createAsyncThunk(
    "resume/upload",
    async (formData, thunkAPI) => {
      try {
        const { data } = await API.post(
          "/resume/upload",
          formData,
          {
            headers: {
              "Content-Type":
                "multipart/form-data"
            }
          }
        );

        return data;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response.data.message
        );
      }
    }
  );

export const getMyResume =
  createAsyncThunk(
    "resume/getMyResume",
    async (_, thunkAPI) => {
      try {
        const { data } = await API.get(
          "/resume/my-resume"
        );

        return data;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response.data.message
        );
      }
    }
  );

export const analyzeResume =
  createAsyncThunk(
    "resume/analyze",
    async (jobId, thunkAPI) => {
      try {
        const { data } = await API.get(
          `/resume/analyze/${jobId}`
        );

        return data;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response.data.message
        );
      }
    }
  );

const resumeSlice = createSlice({
  name: "resume",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(
        uploadResume.fulfilled,
        (state, action) => {
          state.resume = action.payload;
        }
      )

      .addCase(
        getMyResume.fulfilled,
        (state, action) => {
          state.resume = action.payload;
        }
      )

      .addCase(
        analyzeResume.fulfilled,
        (state, action) => {
          state.atsResult = action.payload;
        }
      );
  }
});

export default resumeSlice.reducer;