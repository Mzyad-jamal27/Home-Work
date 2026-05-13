const express = require("express");
const router = express.Router();

const usersController = require("../controllers/users.controller");
const id = require("../middlewares/id");
const asyncHandler = require("../utils/asyncHandler");
const page = require("../middlewares/page");

router.get("/", [page], asyncHandler(usersController.getAllUsers));

router.get("/:id", [id], asyncHandler(usersController.getUserById));

router.post("/", asyncHandler(usersController.createUser));

router.put("/:id", [id], asyncHandler(usersController.updateUser));

router.delete("/:id", [id], asyncHandler(usersController.removeUser));

module.exports = router;