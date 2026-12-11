import bcrypt from "bcryptjs";
import {
  User,
  Category,
  Course,
  Lesson,
  Assignment,
  Enrollment,
} from "./models/index.js";
import { demoCourses, legacyContent } from "./demo-content.js";

async function insertOrUpgrade(Model, filter, values, legacy = {}) {
  const doc = await Model.findOneAndUpdate(
    filter,
    { $setOnInsert: values },
    { upsert: true, returnDocument: "after", runValidators: true },
  );
  for (const [field, previous] of Object.entries(legacy)) {
    if (doc[field] === previous && values[field] !== previous) {
      await Model.updateOne(
        { _id: doc._id, [field]: previous },
        { $set: { [field]: values[field] } },
        { runValidators: true },
      );
    }
  }
  return doc;
}

export async function seed() {
  const password = await bcrypt.hash("Classroom@123", 12);
  const accounts = [
    ["admin", "Quản trị viên"],
    ["teacher", "Nguyễn Minh Anh"],
    ["student", "Phạm Đình Bảo"],
  ];
  const users = {};
  for (const [role, name] of accounts)
    users[role] = await User.findOneAndUpdate(
      { email: `${role}@classroom.local` },
      { $setOnInsert: { name, password, role, isBlocked: false } },
      { upsert: true, returnDocument: "after" },
    );
  const categories = [];
  for (const [name, description] of [
    ["Lập trình", "Kiến thức lập trình và phát triển phần mềm"],
    ["Thiết kế", "Tư duy thiết kế và trải nghiệm người dùng"],
    ["Dữ liệu", "Phân tích và ứng dụng dữ liệu"],
  ])
    categories.push(
      await Category.findOneAndUpdate(
        { name },
        { $setOnInsert: { description } },
        { upsert: true, returnDocument: "after" },
      ),
    );
  for (const definition of demoCourses) {
    const { title, description, category, level } = definition;
    const course = await insertOrUpgrade(
      Course,
      { title, teacher: users.teacher._id },
      {
        description,
        category: categories[category]._id,
        level,
        status: "published",
      },
      { description: definition.legacyDescription },
    );
    const lessons = [];
    for (const data of definition.lessons) {
      const legacy =
        data.title === "Chào mừng đến với khóa học"
          ? { content: legacyContent.welcome }
          : data.title === "Thực hành kiến thức nền tảng"
            ? { content: legacyContent.practice }
            : {};
      lessons.push(
        await insertOrUpgrade(
          Lesson,
          { course: course._id, title: data.title },
          data,
          legacy,
        ),
      );
    }
    for (const { days, ...data } of definition.assignments) {
      const legacy =
        data.title === "Bài tập thực hành đầu tiên"
          ? { description: legacyContent.assignment }
          : {};
      await insertOrUpgrade(
        Assignment,
        { course: course._id, title: data.title },
        { ...data, dueDate: new Date(Date.now() + days * 86400000) },
        legacy,
      );
    }
    if (definition.enroll)
      await Enrollment.findOneAndUpdate(
        { course: course._id, student: users.student._id },
        {
          $setOnInsert: {
            completedLessons: lessons
              .slice(0, definition.completed)
              .map((lesson) => lesson._id),
          },
        },
        { upsert: true, returnDocument: "after" },
      );
  }
  return users;
}
