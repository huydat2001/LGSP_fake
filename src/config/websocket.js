// const { Server } = require("socket.io");
// const env = require("./env.js");
// const jwt = require("jsonwebtoken");
// const User = require("../users/user.model.js")


// const configureWebSocket = (server) => {
//     const io = new Server(server, {
//         cors: {
//             origin: "*",
//             methods: ["GET", "POST"],
//             credentials: true,
//             allowedHeaders: ["Authorization", "Content-Type"],
//             exposedHeaders: ["Authorization", "Content-Type"],
//         },
//         transports: ["polling", "websocket"],
//     });

//     io.use(async (socket, next) => {
//         try {
//             const token = socket.handshake.headers["authorization"];
//             if (!token) {
//                 return next(new Error("Không tìm thấy token"));
//             }
//             const decoded = jwt.verify(token.split(" ")[1], env.JWT_SECRET);

//             socket.user = await User.findByIdAndUpdate(decoded.id, {
//                 isOnline: true,
//             }, { new: true });
//             next();
//         } catch (error) {
//             if (error.name === "TokenExpiredError") {
//                 return next({ statusCode: 401, message: "Token hết hạn." });
//             } else if (error.name === "JsonWebTokenError") {
//                 return next({ statusCode: 401, message: "Token không hợp lệ." });
//             } else {
//                 return next({ statusCode: 500, message: "Lỗi xác thực token." });
//             }
//         }
//     });

//     io.on("connection", (socket) => {
//         require("../websocket/eventHandlers")(io, socket);
//     });

// }

// module.exports = configureWebSocket;