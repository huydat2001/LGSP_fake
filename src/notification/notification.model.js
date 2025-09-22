const mongoose = require("mongoose");
const { NOTIFICATION } = require("../constants");

const VALID_NOTIFICATION_TYPES = Object.values(NOTIFICATION.TYPE)
    .flatMap((category) => Object.values(category));

const NotificationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    type: {
        type: String,
        enum: VALID_NOTIFICATION_TYPES,
        required: true,
    },
    message: {
        type: String,
        required: true,
    },
    data: {
        type: mongoose.Schema.Types.Mixed,
        default: null,
    },
    status: {
        type: String,
        enum: Object.values(NOTIFICATION.STATUS),
        default: NOTIFICATION.STATUS.UNREAD,
    },

}, { timestamps: true });

module.exports = mongoose.model("Notification", NotificationSchema);