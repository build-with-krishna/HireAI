import {
  createSlice,
  createAsyncThunk
} from "@reduxjs/toolkit";

import API from "../../api/axios";

const initialState = {
  dashboard: null,
  users: [],
  loading: false,
  error: null
};

export const getDashboard =
  createAsyncThunk(
    "admin/dashboard",
    async (_, thunkAPI) => {
      try {
        const { data } = await API.get(
          "/admin/dashboard"
        );

        return data;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response.data.message
        );
      }
    }
  );

export const getUsers =
  createAsyncThunk(
    "admin/users",
    async (_, thunkAPI) => {
      try {
        const { data } = await API.get(
          "/admin/users"
        );

        return data;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response.data.message
        );
      }
    }
  );

export const blockUser =
  createAsyncThunk(
    "admin/block",
    async (id, thunkAPI) => {
      try {
        await API.put(
          `/admin/block/${id}`
        );

        return id;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response.data.message
        );
      }
    }
  );

export const unblockUser =
  createAsyncThunk(
    "admin/unblock",
    async (id, thunkAPI) => {
      try {
        await API.put(
          `/admin/unblock/${id}`
        );

        return id;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response.data.message
        );
      }
    }
  );

export const deleteUser =
  createAsyncThunk(
    "admin/delete",
    async (id, thunkAPI) => {
      try {
        await API.delete(
          `/admin/delete/${id}`
        );

        return id;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response.data.message
        );
      }
    }
  );

const adminSlice = createSlice({
  name: "admin",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(
        getDashboard.fulfilled,
        (state, action) => {
          state.dashboard =
            action.payload;
        }
      )

      .addCase(
        getUsers.fulfilled,
        (state, action) => {
          state.users =
            action.payload;
        }
      )

      .addCase(
        deleteUser.fulfilled,
        (state, action) => {
          state.users =
            state.users.filter(
              (user) =>
                user._id !==
                action.payload
            );
        }
      );
  }
});

export default adminSlice.reducer;