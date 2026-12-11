import { Router } from "express";
import rateLimit from "express-rate-limit";
import { auth, requireRole } from "../middleware/auth.js";
import * as a from "../controllers/auth.js";
import * as c from "../controllers/courses.js";
import * as l from "../controllers/learning.js";
import { upload } from "../uploads.js";
const router = Router(),
  admin = requireRole("admin"),
  educator = requireRole("teacher", "admin"),
  student = requireRole("student");
router.get("/health", (req, res) => res.json({ data: { status: "ok" } }));
const authLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { message: "Too many authentication attempts" },
});
router.post("/auth/register", authLimit, a.register);
router.post("/auth/login", authLimit, a.login);
router.use(auth);
router.get("/auth/me", a.me);
router.get("/users", admin, a.users);
router.patch("/users/:id", admin, a.updateUser);
router.get("/categories", c.categories);
router.post("/categories", admin, c.saveCategory);
router.patch("/categories/:id", admin, c.saveCategory);
router.delete("/categories/:id", admin, c.deleteCategory);
router.get("/courses", c.courses);
router.post("/courses", educator, c.saveCourse);
router.get("/courses/:id", c.courseDetail);
router.patch("/courses/:id", educator, c.saveCourse);
router.delete("/courses/:id", educator, c.deleteCourse);
router.post("/courses/:id/enroll", student, c.enroll);
router.patch("/courses/:id/progress", student, c.progress);
router.get("/courses/:id/students", educator, c.students);
router.get("/enrollments/me", student, c.enrollments);
router.post("/courses/:courseId/lessons", educator, upload, l.saveLesson);
router.patch("/lessons/:id", educator, upload, l.saveLesson);
router.delete("/lessons/:id", educator, l.deleteLesson);
router.get("/lessons/:id/file", l.lessonFile);
router.post("/courses/:courseId/assignments", educator, l.saveAssignment);
router.patch("/assignments/:id", educator, l.saveAssignment);
router.delete("/assignments/:id", educator, l.deleteAssignment);
router.get("/assignments/:id", l.assignmentDetail);
router.post("/assignments/:id/submissions", student, upload, l.submit);
router.patch("/submissions/:id/grade", educator, l.grade);
router.get("/submissions/:id/file", l.submissionFile);
export default router;
