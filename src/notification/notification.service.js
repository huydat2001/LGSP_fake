const { NOTIFICATION } = require("../constants/index.js");
const Notification = require("./Notification.model.js");

async function sendNotification(io, userId, type, message, data = {}) {
    const notification = new Notification({
        userId,
        type,
        message,
        data,
        status: NOTIFICATION.STATUS.UNREAD,
    });
    await notification.save();

    io.to(userId.toString()).emit("new-notification", notification);
}

module.exports = {
    sendNotification,
};