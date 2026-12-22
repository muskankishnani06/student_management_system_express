import express from "express";

import studentController from "../controller/student.controller.js";
import studentModel from "../model/student.model.js";

const router = express.Router();

router.post("/register", studentController.registerStudent);
router.post("/add", studentController.add);
router.get("/studentList", studentController.allStudents);
router.delete("/deleteAll", studentController.deleteAll);
router.patch("/manual/:id", studentController.manualUpdate);
router.get("/:id", studentController.getById);
router.delete("/:id", studentController.studentDeleteById);
router.patch("/:id", studentController.updateStudent);

export default router;
