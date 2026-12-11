const covers = {
  web: {
    src: new URL("./assets/course-covers/web.webp", import.meta.url).href,
    title: "HTML & CSS: Design and Build Websites",
    author: "Jon Duckett",
    subject: "HTML & CSS",
    theme: "web",
    width: 385,
    height: 484,
  },
  design: {
    src: new URL("./assets/course-covers/design.webp", import.meta.url).href,
    title: "Don’t Make Me Think, Revisited",
    author: "Steve Krug",
    subject: "Thiết kế UI/UX",
    theme: "design",
    width: 390,
    height: 500,
  },
  javascript: {
    src: new URL("./assets/course-covers/javascript.webp", import.meta.url)
      .href,
    title: "Eloquent JavaScript",
    author: "Marijn Haverbeke",
    subject: "JavaScript",
    theme: "javascript",
    width: 480,
    height: 635,
  },
  data: {
    src: new URL("./assets/course-covers/data.webp", import.meta.url).href,
    title: "Python Data Science Handbook",
    author: "Jake VanderPlas",
    subject: "Phân tích dữ liệu",
    theme: "data",
    width: 381,
    height: 500,
  },
};
const subjects = [
  ["javascript", /\bjavascript\b|\bjava script\b|\bjs\b/],
  ["data", /du lieu|\bdata\b|\bpython\b|thong ke/],
  ["design", /thiet ke|giao dien|\bdesign\b|\bui\b|\bux\b/],
  ["web", /\bweb\b|\bhtml\b|\bcss\b|lap trinh/],
];
const normalize = (value) =>
  typeof value === "string"
    ? value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase()
    : "";
export function getCourseCover(course) {
  for (const value of [course?.title, course?.category?.name]) {
    const match = subjects.find(([, pattern]) =>
      pattern.test(normalize(value)),
    );
    if (match) return covers[match[0]];
  }
  return {
    title: "Học liệu môn học",
    subject: course?.category?.name || "Khám phá tri thức",
    theme: "general",
  };
}
