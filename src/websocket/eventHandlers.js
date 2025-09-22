const { NOTIFICATION } = require("../constants");
const Notification = require("../notification/notification.model.js");
const Task = require("../tasks/task.model.js");
const User = require("../users/user.model.js");

module.exports = async (io, socket) => {
    console.log(`User connected: ${socket.user.userName}`);

    socket.on("joinProjectRoom", async (data) => {
        const { projectId } = data;
        socket.join(projectId);
        console.log(`User ${socket.user.userName} tham gia: ${projectId}`);
        io.to(projectId).emit("user-joined", {
            userName: socket.user.userName,
            userId: socket.user._id,
        });
    });

    socket.on("assign-task", async (data, next) => {
        const { userId, taskId } = data;
        if (!userId || !taskId) {
            return next(new Error("Thiếu thông tin người dùng hoặc nhiệm vụ"));
        }

        const task = await Task.findById(taskId);
        if (!task) {
            return next(new Error("Nhiệm vụ không tồn tại"));
        }
        // Kiểm tra xem người dùng đã được giao nhiệm vụ chưa
        if (task.assigneeId.includes(userId)) {
            return next(new Error("Người dùng đã được giao nhiệm vụ này"));
        }

        // Giao nhiệm vụ cho người dùng
        task.assigneeId.push(userId);
        task.assignerId = socket.user._id;
        task.status = NOTIFICATION.STATUS.ASSIGNED;
        try {
            await task.save();
        } catch (error) {
            return next(new Error("Lỗi khi lưu nhiệm vụ: " + error.message));
        }
        // Lưu thông báo cho người dùng

        try {
            const notification = new Notification({
                userId: userId,
                type: NOTIFICATION.TYPE.TASK.ASSIGNED,
                message: "Bạn vừa được giao nhiệm vụ",
                data: { taskId }
            });

            await notification.save();
            io.to(userId).emit("task-assigned", { task });
        } catch (error) {
            next(new Error("Lỗi khi lưu thông báo: " + error.message));
        }
    });

    // debug socket events
    // socket.onAny((eventName, ...args) => {
    //     console.log(`📥 Nhận sự kiện: ${eventName}`, args);
    // });

    socket.on("disconnect", async () => {
        console.log(`🔴 Người dùng đã offline: ${socket.user.userName}`);
        // Cập nhật trạng thái người dùng
        await User.findByIdAndUpdate(socket.user._id, { isOnline: false, lastLogin: new Date() });
        // Cập nhật trạng thái người dùng trong socket
        socket.user.online = false;
        socket.user.lastLogin = new Date();
        socket.user.save();

        // Phát sự kiện cho tất cả người dùng
        io.emit("user-offline", socket.user.userName); // Phát sự kiện cho tất cả người dùng
    });
}
