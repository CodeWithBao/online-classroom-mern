import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { getCourseCover } from "../src/course-covers.js";

const courses = [
  ["Lập trình Web từ cơ bản", "web"],
  ["Thiết kế giao diện người dùng", "design"],
  ["JavaScript nâng cao", "javascript"],
  ["Nhập môn phân tích dữ liệu", "data"],
];

test("Mỗi môn học hiện có dùng đúng bìa sách riêng", () => {
  for (const [title, theme] of courses)
    assert.equal(getCourseCover({ title }).theme, theme);
  assert.equal(
    new Set(courses.map(([title]) => getCourseCover({ title }).src)).size,
    4,
  );
});
test("Tên môn học được ưu tiên trước danh mục chung", () => {
  assert.equal(
    getCourseCover({
      title: "JavaScript nâng cao",
      category: { name: "Lập trình" },
    }).theme,
    "javascript",
  );
  assert.equal(
    getCourseCover({
      title: "Phân tích dữ liệu Web",
      category: { name: "Thiết kế" },
    }).theme,
    "data",
  );
});
test("Nhận diện tên có dấu, không dấu và chữ hoa", () => {
  for (const title of [
    "THIẾT KẾ GIAO DIỆN",
    "Thiet ke giao dien",
    "Thiết kế giao diện".normalize("NFD"),
  ])
    assert.equal(getCourseCover({ title }).theme, "design");
  assert.equal(getCourseCover({ title: "PYTHON DATA SCIENCE" }).theme, "data");
});
test("Khóa học mới có thể chọn ảnh theo danh mục", () => {
  assert.equal(
    getCourseCover({
      title: "Bắt đầu hành trình",
      category: { name: "Dữ liệu" },
    }).theme,
    "data",
  );
  assert.equal(
    getCourseCover({
      title: "Bắt đầu hành trình",
      category: { name: "Lập trình" },
    }).theme,
    "web",
  );
});
test("Khóa học không xác định chủ đề dùng bìa mặc định", () => {
  for (const course of [
    null,
    undefined,
    {},
    { title: "Tiếng Anh", category: { name: "Ngoại ngữ" } },
    { title: "Java căn bản", category: "category-id" },
  ]) {
    const cover = getCourseCover(course);
    assert.equal(cover.theme, "general");
    assert.equal(cover.src, undefined);
    assert.ok(cover.subject);
  }
});
test("Thay đổi thứ tự danh sách không làm đổi ảnh của môn học", () => {
  const original = courses.map(([title]) => getCourseCover({ title }));
  const reversed = [...courses]
    .reverse()
    .map(([title]) => getCourseCover({ title }))
    .reverse();
  assert.deepEqual(reversed, original);
});
test("Ảnh bìa là tài nguyên WebP cục bộ có kích thước và mô tả", () => {
  for (const [title] of courses) {
    const cover = getCourseCover({ title });
    const bytes = readFileSync(new URL(cover.src));
    assert.equal(bytes.toString("ascii", 0, 4), "RIFF");
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
    assert.ok(cover.width > 100 && cover.height > 150);
    assert.ok(cover.title && cover.author);
  }
});
