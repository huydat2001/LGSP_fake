const basicAuth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Basic ")) {
      return next(new Error("Thiếu header Basic Authorization"));
    }

    // Lấy thông tin username:password từ header
    const base64Credentials = authHeader.split(" ")[1];
    const credentials = Buffer.from(base64Credentials, "base64").toString("ascii");
    const [username, password] = credentials.split(":");

    // Chỉ cần username và password đều là 'admin'
    if (username !== "admin" || password !== "admin") {
      return next(new Error("Sai username hoặc password"));
    }

    req.user = { username: "admin" };
    next();
  } catch (error) {
    return next(error);
  }
};

module.exports = basicAuth;