const express = require("express");
const env = require("./config/env.js");
const cors = require("cors");
const router = require("./routes/index.js");
const cookieParser = require("cookie-parser");
const ErrorMiddleware = require("./middlewares/error.middleware.js");
const http = require("http");
const morgan = require("morgan");
const listEndpoints = require("express-list-endpoints"); // eslint-disable-line
// const initializeConfigs = require("./config/index.js");
const connectDB = require("./config/db.js");
const connectDBMySql =  require("./config/mySqlDB.js");
const swaggerDocs = require("./config/swaggerConfig.js");
const PORT = env.PORT;

const app = express();
// const server = http.createServer(app);
// initializeConfigs(server);
connectDB();
// connectDBMySql();

if (process.env.NODE_ENV === 'development') {
  // Format chi tiết: IP, thời gian, method, url, status, response time, user agent
  app.use(morgan(':remote-addr [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent" - :response-time ms'));
} else {
  app.use(morgan('combined')); // Format đầy đủ cho production
}

// app.use(
//   cors({
//     origin: ["http://localhost:5173", "http://192.168.11.11:5173"],
//     credentials: true,
//   })
// );

app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1", router);

swaggerDocs(app);

//middleware xử lý lỗi
app.use(ErrorMiddleware.notFound); // xử lý lỗi 404
app.use(ErrorMiddleware.errorHandle); // xử lý lỗi chung

// console.log(listEndpoints(app));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server đang chạy tại ${process.env.BASE_URL}`);
});