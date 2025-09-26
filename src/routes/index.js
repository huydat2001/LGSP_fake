const express = require("express");
const routerAuth = require("../auth/auth.route.js");
const routerProject = require("../projects/project.route.js");
const routerTask = require("../tasks/task.route.js");
const routerCmt = require("../comments/comment.route.js");
const routeUser = require("../users/user.route.js");
const routerFakeLgsp = require("../fake-lgsp/fakeLgsp.route.js");
const routerDMFakeLgsp = require("../fake-lgsp/fakeDMLgsp.route.dat.js");
const routerDMFakeLgsp_cuongnd = require("../fake-lgsp/fakeDMLgsp.cuongnd.route.js");
// const routerDMFakeLgsp = require("../fake-lgsp/fakeDMLgsp.route.js");
const routerQuan = require("../fake-lgsp/Quan.route.js"); // Thêm import
const authMiddleware = require("../middlewares/auth.middleware.js");
const basicAuth = require("../middlewares/authBasic.middeware.js");
const router = express.Router();

router.use("/auth", routerAuth);
router.use('/fake-lgsp', basicAuth, routerFakeLgsp);
router.use('/fake-quan', basicAuth, routerQuan);
router.use('/fake-dm-lgsp-cuongnd', basicAuth, routerDMFakeLgsp_cuongnd);
router.use('/fake-dm-lgsp', basicAuth, routerDMFakeLgsp);

const routes = {
    "/projects": routerProject,
    "/tasks": routerTask,
    "/comments": routerCmt,
    "/users": routeUser,
};

Object.entries(routes).forEach(([path, rou]) => {    
    router.use(path, authMiddleware, rou);
});

module.exports = router;