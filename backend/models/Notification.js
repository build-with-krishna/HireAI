import mongoose from "mongoose";

const notificationSchema =
  new mongoose.Schema(
    {
      sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      },

      receiver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
      },

      title: {
        type: String,
        required: true
      },

      message: {
        type: String,
        required: true
      },

      type: {
        type: String,
        enum: [
          "APPLICATION",
          "JOB",
          "STATUS",
          "SYSTEM"
        ],
        default: "SYSTEM"
      },

      isRead: {
        type: Boolean,
        default: false
      }
    },
    {
      timestamps: true
    }
  );

const Notification = mongoose.model(
  "Notification",
  notificationSchema
);

export default Notification;