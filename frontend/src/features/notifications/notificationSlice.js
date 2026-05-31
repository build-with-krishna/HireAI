import {
  createSlice,
  createAsyncThunk
} from "@reduxjs/toolkit";

import API from "../../api/axios";

const initialState = {
  notifications: [],
  unreadCount: 0
};

export const getNotifications =
  createAsyncThunk(
    "notifications/get",
    async (_, thunkAPI) => {
      try {
        const { data } = await API.get(
          "/notifications"
        );

        return data;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response.data.message
        );
      }
    }
  );

export const markNotificationRead =
  createAsyncThunk(
    "notifications/read",
    async (id, thunkAPI) => {
      try {
        const { data } = await API.put(
          `/notifications/${id}/read`
        );

        return data;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response.data.message
        );
      }
    }
  );

const notificationSlice = createSlice({
  name: "notifications",
  initialState,

  reducers: {
    addRealtimeNotification: (
      state,
      action
    ) => {
      state.notifications.unshift(
        action.payload
      );

      state.unreadCount += 1;
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(
        getNotifications.fulfilled,
        (state, action) => {
          state.notifications =
            action.payload;

          state.unreadCount =
            action.payload.filter(
              (n) => !n.isRead
            ).length;
        }
      )

      .addCase(
        markNotificationRead.fulfilled,
        (state, action) => {
          const notification =
            state.notifications.find(
              (n) =>
                n._id ===
                action.payload._id
            );

          if (notification) {
            notification.isRead = true;
          }

          state.unreadCount =
            state.notifications.filter(
              (n) => !n.isRead
            ).length;
        }
      );
  }
});

export const {
  addRealtimeNotification
} = notificationSlice.actions;

export default notificationSlice.reducer;