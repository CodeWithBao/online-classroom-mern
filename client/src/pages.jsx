import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Plus,
  ArrowLeft,
  Edit3,
  Trash2,
  BookOpen,
  FileText,
  PlayCircle,
  CheckCircle2,
  Users,
  Clock3,
} from "lucide-react";
import {
  useAuth,
  useResource,
  api,
  idOf,
  dateTime,
  roleName,
  ErrorBox,
  Empty,
  Resource,
  Heading,
  Field,
  Badge,
  Progress,
  CourseCard,
  CourseCover,
  DownloadButton,
  ActionForm,
  SafeVideo,
} from "./core";

export function Learning() {
  const r = useResource("/enrollments/me");
  return (
    <>
      <Heading
        title="Việc học của tôi"
        text="Các khóa học đã ghi danh và tiến độ hoàn thành bài học."
      />
      <Resource resource={r}>
        {(d) => {
          const list = d?.enrollments || d || [];
          return list.length ? (
            <div className="course-grid">
              {list
                .filter((e) => e.course)
                .map((e, i) => (
                  <CourseCard
                    key={e._id}
                    course={e.course}
                    enrollment={e}
                    index={i}
                  />
                ))}
            </div>
          ) : (
            <Empty
              title="Chưa có khóa học đã ghi danh"
              text="Chọn một khóa học đang mở để bắt đầu học."
            >
              <Link to="/catalog" className="button">
                Khám phá khóa học
              </Link>
            </Empty>
          );
        }}
      </Resource>
    </>
  );
}
export function CourseEditor() {
  const { id } = useParams();
  const r = useResource(id ? `/courses/${id}` : "/categories");
  const cats = useResource("/categories");
  const nav = useNavigate();
  return (
    <>
      <Link className="back-link" to={id ? `/courses/${id}` : "/catalog"}>
        <ArrowLeft size={16} />
        Quay lại
      </Link>
      <Heading
        title={id ? "Chỉnh sửa khóa học" : "Tạo khóa học mới"}
        text="Bắt đầu từ nội dung cơ bản. Bạn có thể bổ sung bài học sau khi lưu."
      />
      <Resource resource={r}>
        {(d) => {
          const c = id ? d.course : {};
          return (
            <div className="panel form-panel">
              <ActionForm
                submit={id ? "Lưu thay đổi" : "Tạo khóa học"}
                onSubmit={async (f) => {
                  const data = Object.fromEntries(f);
                  const result = await api(id ? `/courses/${id}` : "/courses", {
                    method: id ? "PATCH" : "POST",
                    body: data,
                  });
                  nav(`/courses/${id || result._id || result.course?._id}`);
                }}
              >
                <Field label="Tên khóa học">
                  <input
                    name="title"
                    required
                    maxLength="200"
                    defaultValue={c.title}
                    placeholder="Ví dụ: Lập trình web căn bản"
                  />
                </Field>
                <Field label="Mô tả khóa học">
                  <textarea
                    name="description"
                    required
                    rows="5"
                    defaultValue={c.description}
                    placeholder="Mô tả kiến thức và kỹ năng sinh viên sẽ đạt được."
                  />
                </Field>
                <div className="form-grid">
                  <Field label="Danh mục">
                    <select
                      required
                      name="category"
                      defaultValue={idOf(c.category) || ""}
                    >
                      <option value="" disabled>
                        Chọn danh mục
                      </option>
                      {(cats.data?.categories || cats.data || []).map((cat) => (
                        <option key={cat._id} value={cat._id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Trình độ">
                    <select name="level" defaultValue={c.level || "Cơ bản"}>
                      {["Cơ bản", "Trung cấp", "Nâng cao"].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </Field>
                </div>
                <Field label="Trạng thái">
                  <select name="status" defaultValue={c.status || "draft"}>
                    <option value="draft">Bản nháp</option>
                    <option value="published">
                      Xuất bản — cho phép ghi danh
                    </option>
                    <option value="closed">Đã đóng</option>
                  </select>
                </Field>
                <ErrorBox message={cats.error} />
              </ActionForm>
            </div>
          );
        }}
      </Resource>
    </>
  );
}
export function CourseDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const r = useResource(`/courses/${id}`);
  const [tab, setTab] = useState("lessons");
  const [editor, setEditor] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();
  async function act(fn) {
    setError("");
    setBusy(true);
    try {
      await fn();
      r.reload();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Resource resource={r}>
      {(d) => {
        const { course, lessons = [], assignments = [], enrollment } = d;
        const manage =
          user.role === "admin" ||
          (user.role === "teacher" && idOf(course.teacher) === user._id);
        const completed = (enrollment?.completedLessons || []).map(idOf);
        return (
          <>
            <Link className="back-link" to="/catalog">
              <ArrowLeft size={16} />
              Danh sách khóa học
            </Link>
            <div className="course-detail-cover">
              <CourseCover course={course} detail />
            </div>
            <div className="course-header">
              <div>
                <div className="row">
                  <span className="category">
                    {course.category?.name || "Khóa học"}
                  </span>
                  <Badge status={course.status} />
                </div>
                <h1>{course.title}</h1>
                <p className="muted prose">{course.description}</p>
                <div className="row course-facts">
                  <span>{course.teacher?.name || "Giảng viên"}</span>
                  <span>{course.level}</span>
                  <span>{lessons.length} bài học</span>
                </div>
              </div>
              <div className="course-header-actions">
                {manage ? (
                  <>
                    <Link
                      className="button secondary"
                      to={`/courses/${id}/edit`}
                    >
                      <Edit3 size={16} />
                      Chỉnh sửa
                    </Link>
                    <button
                      className="button danger"
                      disabled={busy}
                      onClick={() => {
                        if (
                          confirm(
                            "Xóa khóa học này và dữ liệu liên quan? Không thể hoàn tác.",
                          )
                        )
                          act(async () => {
                            await api(`/courses/${id}`, { method: "DELETE" });
                            nav("/catalog");
                          });
                      }}
                    >
                      <Trash2 size={16} />
                      Xóa khóa học
                    </button>
                  </>
                ) : user.role === "student" && !enrollment ? (
                  <button
                    className="button"
                    disabled={busy || course.status !== "published"}
                    onClick={() =>
                      act(() =>
                        api(`/courses/${id}/enroll`, { method: "POST" }),
                      )
                    }
                  >
                    {busy
                      ? "Đang ghi danh…"
                      : course.status === "published"
                        ? "Ghi danh khóa học"
                        : "Khóa học đã đóng"}
                  </button>
                ) : enrollment ? (
                  <span className="enrolled">
                    <CheckCircle2 size={18} />
                    Đã ghi danh
                  </span>
                ) : null}
              </div>
            </div>
            <ErrorBox message={error} />
            {enrollment && (
              <div className="panel progress-panel">
                <Progress
                  value={
                    lessons.length
                      ? (completed.length / lessons.length) * 100
                      : 0
                  }
                />
                <span className="muted">
                  {completed.length}/{lessons.length} bài học hoàn thành
                </span>
              </div>
            )}
            <div className="tabs" role="tablist" aria-label="Nội dung khóa học">
              {[
                ["lessons", "Tài liệu học tập", BookOpen],
                ["assignments", "Bài tập", FileText],
                ...(manage ? [["students", "Sinh viên", Users]] : []),
              ].map(([key, label, Icon]) => (
                <button
                  key={key}
                  role="tab"
                  aria-selected={tab === key}
                  className={tab === key ? "active" : ""}
                  onClick={() => {
                    setTab(key);
                    setEditor(null);
                  }}
                >
                  <Icon size={17} />
                  {label}
                </button>
              ))}
            </div>
            {editor && (
              <div className="panel editor-panel">
                <h2>
                  {editor._id ? "Chỉnh sửa" : "Thêm"}{" "}
                  {tab === "lessons" ? "bài học" : "bài tập"}
                </h2>
                {tab === "lessons" ? (
                  <LessonForm
                    key={editor._id || "new"}
                    lesson={editor}
                    courseId={id}
                    onDone={() => {
                      setEditor(null);
                      r.reload();
                    }}
                    onCancel={() => setEditor(null)}
                  />
                ) : (
                  <AssignmentForm
                    key={editor._id || "new"}
                    assignment={editor}
                    courseId={id}
                    onDone={() => {
                      setEditor(null);
                      r.reload();
                    }}
                    onCancel={() => setEditor(null)}
                  />
                )}
              </div>
            )}
            {tab === "lessons" && (
              <>
                <div className="section-head">
                  <h2>
                    Nội dung khóa học{" "}
                    <span className="count">{lessons.length}</span>
                  </h2>
                  {manage && !editor && (
                    <button
                      className="button small"
                      onClick={() => setEditor({})}
                    >
                      <Plus size={16} />
                      Thêm bài học
                    </button>
                  )}
                </div>
                {!manage && !enrollment ? (
                  <Empty
                    title="Ghi danh để xem bài học"
                    text="Sau khi ghi danh, bạn có thể xem học liệu, nộp bài và theo dõi tiến độ."
                  />
                ) : lessons.length ? (
                  <div className="lesson-list">
                    {lessons.map((lesson, i) => (
                      <details className="lesson panel" key={lesson._id}>
                        <summary>
                          <span className="lesson-number">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="lesson-title">
                            {lesson.title}
                            <small>
                              {lesson.type === "pdf"
                                ? "Tài liệu PDF"
                                : lesson.type === "video"
                                  ? "Bài học video"
                                  : "Bài đọc"}
                            </small>
                          </span>
                          {completed.includes(lesson._id) && (
                            <CheckCircle2 className="teal" size={20} />
                          )}
                        </summary>
                        <div className="lesson-content">
                          {lesson.content && (
                            <div className="prose">{lesson.content}</div>
                          )}
                          {lesson.type === "video" && (
                            <SafeVideo url={lesson.videoUrl} />
                          )}{" "}
                          {lesson.type === "pdf" && (
                            <DownloadButton
                              path={`/lessons/${lesson._id}/file`}
                              name={`${lesson.title}.pdf`}
                            />
                          )}
                          <div className="row lesson-controls">
                            {enrollment && user.role === "student" && (
                              <button
                                className={
                                  completed.includes(lesson._id)
                                    ? "button secondary"
                                    : "button"
                                }
                                disabled={busy}
                                onClick={() =>
                                  act(() =>
                                    api(`/courses/${id}/progress`, {
                                      method: "PATCH",
                                      body: {
                                        lessonId: lesson._id,
                                        completed: !completed.includes(
                                          lesson._id,
                                        ),
                                      },
                                    }),
                                  )
                                }
                              >
                                <CheckCircle2 size={17} />
                                {completed.includes(lesson._id)
                                  ? "Bỏ đánh dấu hoàn thành"
                                  : "Đánh dấu đã học"}
                              </button>
                            )}
                            {manage && (
                              <>
                                <button
                                  className="button secondary small"
                                  onClick={() => {
                                    setEditor(lesson);
                                    window.scrollTo({
                                      top: 0,
                                      behavior: "smooth",
                                    });
                                  }}
                                >
                                  Chỉnh sửa
                                </button>
                                <button
                                  className="button danger small"
                                  disabled={busy}
                                  onClick={() => {
                                    if (
                                      confirm(`Xóa bài học “${lesson.title}”?`)
                                    )
                                      act(() =>
                                        api(`/lessons/${lesson._id}`, {
                                          method: "DELETE",
                                        }),
                                      );
                                  }}
                                >
                                  Xóa bài học
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </details>
                    ))}
                  </div>
                ) : (
                  <Empty
                    title="Chưa có bài học"
                    text="Giảng viên đang chuẩn bị tài liệu cho khóa học này."
                  />
                )}
              </>
            )}
            {tab === "assignments" && (
              <>
                <div className="section-head">
                  <h2>
                    Bài tập <span className="count">{assignments.length}</span>
                  </h2>
                  {manage && !editor && (
                    <button
                      className="button small"
                      onClick={() => setEditor({})}
                    >
                      <Plus size={16} />
                      Thêm bài tập
                    </button>
                  )}
                </div>
                {assignments.length ? (
                  <div className="stack">
                    {assignments.map((a) => (
                      <article className="panel assignment-row" key={a._id}>
                        <span className="tile-icon">
                          <FileText size={23} />
                        </span>
                        <div className="grow">
                          <h3>
                            <Link to={`/assignments/${a._id}`}>{a.title}</Link>
                          </h3>
                          <span className="muted">
                            Hạn nộp: {dateTime(a.dueDate)} · Điểm tối đa:{" "}
                            {a.maxScore}
                          </span>
                        </div>
                        <Link
                          className="button secondary small"
                          to={`/assignments/${a._id}`}
                        >
                          {manage ? "Xem bài nộp" : "Xem bài tập"}
                        </Link>
                        {manage && (
                          <>
                            <button
                              className="icon-button"
                              aria-label={`Chỉnh sửa ${a.title}`}
                              onClick={() => setEditor(a)}
                            >
                              <Edit3 size={18} />
                            </button>
                            <button
                              className="icon-button danger-text"
                              disabled={busy}
                              aria-label={`Xóa ${a.title}`}
                              onClick={() => {
                                if (
                                  confirm(
                                    `Xóa bài tập “${a.title}” và các bài nộp?`,
                                  )
                                )
                                  act(() =>
                                    api(`/assignments/${a._id}`, {
                                      method: "DELETE",
                                    }),
                                  );
                              }}
                            >
                              <Trash2 size={18} />
                            </button>
                          </>
                        )}
                      </article>
                    ))}
                  </div>
                ) : (
                  <Empty
                    title="Chưa có bài tập"
                    text="Bài tập mới sẽ được giảng viên cập nhật tại đây."
                  />
                )}
              </>
            )}
            {tab === "students" && manage && <Students courseId={id} />}
          </>
        );
      }}
    </Resource>
  );
}
function LessonForm({ lesson, courseId, onDone, onCancel }) {
  const [type, setType] = useState(lesson.type || "text");
  return (
    <ActionForm
      onCancel={onCancel}
      onSubmit={async (f) => {
        if (!f.get("file")?.size) f.delete("file");
        await api(
          lesson._id
            ? `/lessons/${lesson._id}`
            : `/courses/${courseId}/lessons`,
          { method: lesson._id ? "PATCH" : "POST", body: f },
        );
        onDone();
      }}
    >
      <Field label="Tiêu đề bài học">
        <input required name="title" defaultValue={lesson.title} />
      </Field>
      <Field label="Loại tài liệu">
        <select
          name="type"
          value={type}
          disabled={!!lesson._id}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="text">Bài đọc</option>
          <option value="video">Video</option>
          <option value="pdf">Tài liệu PDF</option>
        </select>
        {lesson._id && <input type="hidden" name="type" value={type} />}
      </Field>
      <Field label="Nội dung / hướng dẫn">
        <textarea
          name="content"
          rows="6"
          required={type === "text"}
          defaultValue={lesson.content}
        />
      </Field>
      {type === "video" && (
        <Field label="Liên kết video (http hoặc https)">
          <input
            type="url"
            pattern="https?://.*"
            name="videoUrl"
            required
            defaultValue={lesson.videoUrl}
          />
        </Field>
      )}
      {type === "pdf" && (
        <Field
          label={
            lesson._id ? "Thay tệp PDF (không chọn để giữ tệp cũ)" : "Tệp PDF"
          }
        >
          <input
            type="file"
            name="file"
            accept="application/pdf,.pdf"
            required={!lesson._id}
          />
        </Field>
      )}
    </ActionForm>
  );
}
function AssignmentForm({ assignment: a, courseId, onDone, onCancel }) {
  const date = a.dueDate
    ? new Date(
        new Date(a.dueDate).getTime() -
          new Date(a.dueDate).getTimezoneOffset() * 60000,
      )
        .toISOString()
        .slice(0, 16)
    : "";
  return (
    <ActionForm
      onCancel={onCancel}
      onSubmit={async (f) => {
        const body = Object.fromEntries(f);
        body.maxScore = Number(body.maxScore);
        body.dueDate = body.dueDate
          ? new Date(body.dueDate).toISOString()
          : null;
        await api(
          a._id ? `/assignments/${a._id}` : `/courses/${courseId}/assignments`,
          { method: a._id ? "PATCH" : "POST", body },
        );
        onDone();
      }}
    >
      <Field label="Tên bài tập">
        <input name="title" required defaultValue={a.title} />
      </Field>
      <Field label="Đề bài">
        <textarea
          name="description"
          required
          rows="5"
          defaultValue={a.description}
        />
      </Field>
      <div className="form-grid">
        <Field label="Hạn nộp">
          <input
            type="datetime-local"
            required
            name="dueDate"
            defaultValue={date}
          />
        </Field>
        <Field label="Điểm tối đa">
          <input
            type="number"
            min="1"
            max="1000"
            name="maxScore"
            defaultValue={a.maxScore || 10}
            required
          />
        </Field>
      </div>
    </ActionForm>
  );
}
function Students({ courseId }) {
  const r = useResource(`/courses/${courseId}/students`);
  return (
    <Resource resource={r}>
      {(d) => {
        const list = d?.students || d?.enrollments || d || [];
        return list.length ? (
          <div className="panel table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Sinh viên</th>
                  <th>Email</th>
                  <th>Tiến độ</th>
                </tr>
              </thead>
              <tbody>
                {list.map((e) => (
                  <tr key={e._id}>
                    <td>
                      <strong>{e.student?.name}</strong>
                    </td>
                    <td>{e.student?.email}</td>
                    <td>
                      {e.progress != null
                        ? `${Math.round(e.progress)}%`
                        : `${e.completedLessons?.length || 0} bài hoàn thành`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty
            title="Chưa có sinh viên"
            text="Danh sách được cập nhật khi có sinh viên đăng ký."
          />
        );
      }}
    </Resource>
  );
}
export function AssignmentDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const r = useResource(`/assignments/${id}`);
  const [success, setSuccess] = useState("");
  return (
    <Resource resource={r}>
      {(d) => {
        const { assignment: a, submission, submissions = [] } = d;
        const staff = user.role !== "student";
        return (
          <>
            <Link className="back-link" to={`/courses/${idOf(a.course)}`}>
              <ArrowLeft size={16} />
              Quay lại khóa học
            </Link>
            <Heading
              eyebrow="BÀI TẬP"
              title={a.title}
              text={`Hạn nộp: ${dateTime(a.dueDate)} · Điểm tối đa: ${a.maxScore}`}
            />
            <div className="panel">
              <h2>Yêu cầu bài tập</h2>
              <div className="prose">{a.description}</div>
            </div>
            {staff ? (
              <>
                <div className="section-head">
                  <h2>
                    Bài nộp của sinh viên{" "}
                    <span className="count">{submissions.length}</span>
                  </h2>
                </div>
                {submissions.length ? (
                  <div className="stack">
                    {submissions.map((s) => (
                      <div className="panel" key={s._id}>
                        <div className="section-head compact">
                          <div>
                            <h3>{s.student?.name || "Sinh viên"}</h3>
                            <p className="muted">
                              {s.student?.email} ·{" "}
                              {dateTime(
                                s.submittedAt || s.updatedAt || s.createdAt,
                              )}
                            </p>
                          </div>
                          <span className="badge">
                            {s.grade != null
                              ? `${s.grade}/${a.maxScore}`
                              : "Chưa chấm"}
                          </span>
                        </div>
                        <div className="prose">{s.text}</div>
                        {(s.file ||
                          s.filePath ||
                          s.fileName ||
                          s.originalName) && (
                          <DownloadButton
                            path={`/submissions/${s._id}/file`}
                            name={
                              s.file?.originalName ||
                              s.originalName ||
                              s.fileName
                            }
                          />
                        )}
                        <h3 className="form-title">Chấm điểm</h3>
                        <ActionForm
                          submit="Lưu điểm và nhận xét"
                          onSubmit={async (f) => {
                            await api(`/submissions/${s._id}/grade`, {
                              method: "PATCH",
                              body: {
                                grade: Number(f.get("grade")),
                                feedback: f.get("feedback"),
                              },
                            });
                            r.reload();
                          }}
                        >
                          <div className="form-grid">
                            <Field label={`Điểm (0–${a.maxScore})`}>
                              <input
                                type="number"
                                name="grade"
                                required
                                min="0"
                                max={a.maxScore}
                                step="0.1"
                                defaultValue={s.grade ?? ""}
                              />
                            </Field>
                            <Field label="Nhận xét">
                              <textarea
                                name="feedback"
                                rows="2"
                                defaultValue={s.feedback}
                              />
                            </Field>
                          </div>
                        </ActionForm>
                      </div>
                    ))}
                  </div>
                ) : (
                  <Empty
                    title="Chưa có bài nộp"
                    text="Bài làm của sinh viên sẽ xuất hiện tại đây."
                  />
                )}
              </>
            ) : (
              <>
                <div className="section-head">
                  <h2>Bài làm của bạn</h2>
                  {submission && (
                    <span className="badge published">Đã nộp bài</span>
                  )}
                </div>
                {success && (
                  <div className="success" role="status">
                    {success}
                  </div>
                )}
                {submission && (
                  <div className="panel">
                    <div className="row between">
                      <h3>Bài nộp gần nhất</h3>
                      <span className="muted">
                        {dateTime(
                          submission.submittedAt ||
                            submission.updatedAt ||
                            submission.createdAt,
                        )}
                      </span>
                    </div>
                    <p className="prose">{submission.text}</p>
                    {(submission.file ||
                      submission.filePath ||
                      submission.fileName ||
                      submission.originalName) && (
                      <DownloadButton
                        path={`/submissions/${submission._id}/file`}
                        name={
                          submission.file?.originalName ||
                          submission.originalName ||
                          submission.fileName
                        }
                      />
                    )}
                    <div className="grade-box">
                      <strong>
                        {submission.grade != null
                          ? `Điểm: ${submission.grade}/${a.maxScore}`
                          : "Đang chờ giảng viên chấm điểm"}
                      </strong>
                      {submission.feedback && (
                        <p className="prose">{submission.feedback}</p>
                      )}
                    </div>
                  </div>
                )}
                {submission?.grade != null ? (
                  <p className="muted">
                    Bài làm đã được chấm điểm, bạn không thể cập nhật bài nộp.
                  </p>
                ) : (
                  <div className="panel submission-panel">
                    <h3>{submission ? "Cập nhật bài làm" : "Nộp bài tập"}</h3>
                    <p className="muted">
                      Nhập bài làm hoặc đính kèm tệp. Nếu không chọn tệp mới,
                      tệp đã nộp sẽ được giữ lại.
                    </p>
                    <ActionForm
                      submit={submission ? "Cập nhật bài nộp" : "Nộp bài"}
                      onSubmit={async (f) => {
                        if (
                          !String(f.get("text")).trim() &&
                          !f.get("file")?.size
                        )
                          throw new Error(
                            "Vui lòng nhập nội dung hoặc chọn tệp đính kèm.",
                          );
                        if (!f.get("file")?.size) f.delete("file");
                        await api(`/assignments/${id}/submissions`, {
                          method: "POST",
                          body: f,
                        });
                        setSuccess("Đã lưu bài nộp của bạn.");
                        r.reload();
                      }}
                    >
                      <Field label="Nội dung bài làm">
                        <textarea
                          rows="7"
                          name="text"
                          defaultValue={submission?.text}
                          placeholder="Nhập bài làm hoặc ghi chú cho giảng viên…"
                        />
                      </Field>
                      <Field
                        label="Tệp đính kèm"
                        hint="Chỉ hỗ trợ PDF, TXT (UTF-8) và DOCX; tối đa 10 MB (10 MiB)."
                      >
                        <input
                          type="file"
                          name="file"
                          accept=".pdf,.txt,.docx,application/pdf,text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        />
                      </Field>
                    </ActionForm>
                  </div>
                )}
              </>
            )}
          </>
        );
      }}
    </Resource>
  );
}
export function AdminUsers() {
  const { user } = useAuth();
  const r = useResource("/users");
  const [q, setQ] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  async function update(id, body) {
    setBusy(id);
    setError("");
    try {
      await api(`/users/${id}`, { method: "PATCH", body });
      r.reload();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy("");
    }
  }
  return (
    <>
      <Heading
        eyebrow="QUẢN TRỊ"
        title="Quản lý người dùng"
        text="Phân quyền giảng viên và kiểm soát quyền truy cập hệ thống."
      />
      <div className="toolbar">
        <input
          className="search-input"
          placeholder="Tìm tên hoặc email…"
          aria-label="Tìm người dùng"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <ErrorBox message={error} />
      <Resource resource={r}>
        {(d) => {
          const list = (d?.users || d || []).filter((u) =>
            `${u.name} ${u.email}`.toLowerCase().includes(q.toLowerCase()),
          );
          return list.length ? (
            <div className="panel table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Người dùng</th>
                    <th>Vai trò</th>
                    <th>Trạng thái</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((u) => (
                    <tr key={u._id}>
                      <td>
                        <strong>{u.name}</strong>
                        <small>{u.email}</small>
                      </td>
                      <td>
                        <select
                          aria-label={`Vai trò của ${u.name}`}
                          value={u.role}
                          disabled={u._id === user._id || !!busy}
                          onChange={(e) => {
                            const role = e.target.value;
                            if (
                              confirm(
                                `Đổi vai trò của ${u.name} thành ${roleName[role]}?`,
                              )
                            )
                              update(u._id, { role });
                          }}
                        >
                          {Object.entries(roleName).map(([v, label]) => (
                            <option key={v} value={v}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <span
                          className={
                            u.isBlocked ? "badge closed" : "badge published"
                          }
                        >
                          {u.isBlocked ? "Đã khóa" : "Hoạt động"}
                        </span>
                      </td>
                      <td>
                        <button
                          className="button secondary small"
                          disabled={u._id === user._id || !!busy}
                          onClick={() => {
                            if (
                              confirm(
                                `${u.isBlocked ? "Mở khóa" : "Khóa"} tài khoản ${u.name}?`,
                              )
                            )
                              update(u._id, { isBlocked: !u.isBlocked });
                          }}
                        >
                          {u.isBlocked ? "Mở khóa" : "Khóa tài khoản"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Empty title="Không tìm thấy người dùng" />
          );
        }}
      </Resource>
    </>
  );
}
export function Categories() {
  const r = useResource("/categories");
  const [edit, setEdit] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <>
      <Heading
        eyebrow="QUẢN TRỊ"
        title="Danh mục khóa học"
        text="Sắp xếp nội dung để sinh viên dễ dàng tìm thấy khóa học phù hợp."
      >
        <button className="button" onClick={() => setEdit({})}>
          <Plus size={18} />
          Thêm danh mục
        </button>
      </Heading>
      <ErrorBox message={error} />
      {edit && (
        <div className="panel editor-panel">
          <h2>{edit._id ? "Chỉnh sửa danh mục" : "Danh mục mới"}</h2>
          <ActionForm
            key={edit._id || "new"}
            onCancel={() => setEdit(null)}
            onSubmit={async (f) => {
              await api(edit._id ? `/categories/${edit._id}` : "/categories", {
                method: edit._id ? "PATCH" : "POST",
                body: Object.fromEntries(f),
              });
              setEdit(null);
              r.reload();
            }}
          >
            <Field label="Tên danh mục">
              <input required name="name" defaultValue={edit.name} />
            </Field>
            <Field label="Mô tả">
              <textarea
                rows="3"
                name="description"
                defaultValue={edit.description}
              />
            </Field>
          </ActionForm>
        </div>
      )}
      <Resource resource={r}>
        {(d) => {
          const list = d?.categories || d || [];
          return list.length ? (
            <div className="stack">
              {list.map((c) => (
                <article className="panel assignment-row" key={c._id}>
                  <div className="grow">
                    <h3>{c.name}</h3>
                    <p className="muted">{c.description || "Chưa có mô tả"}</p>
                  </div>
                  <button
                    className="button secondary small"
                    onClick={() => setEdit(c)}
                  >
                    Chỉnh sửa
                  </button>
                  <button
                    className="button danger small"
                    disabled={busy}
                    onClick={async () => {
                      if (!confirm(`Xóa danh mục “${c.name}”?`)) return;
                      setError("");
                      setBusy(true);
                      try {
                        await api(`/categories/${c._id}`, { method: "DELETE" });
                        r.reload();
                      } catch (e) {
                        setError(e.message);
                      } finally {
                        setBusy(false);
                      }
                    }}
                  >
                    Xóa
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <Empty title="Chưa có danh mục" />
          );
        }}
      </Resource>
    </>
  );
}
export function AdminCourses() {
  const r = useResource("/courses");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [q, setQ] = useState("");
  async function act(path, method, body) {
    setError("");
    setBusy(true);
    try {
      await api(path, { method, body });
      r.reload();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <Heading
        eyebrow="QUẢN TRỊ"
        title="Duyệt khóa học"
        text="Quản lý trạng thái và nội dung của tất cả khóa học."
      />
      <div className="toolbar">
        <input
          className="search-input"
          aria-label="Tìm khóa học"
          placeholder="Tìm tên khóa học…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <ErrorBox message={error} />
      <Resource resource={r}>
        {(d) => {
          const list = (d?.courses || d || []).filter((c) =>
            c.title.toLowerCase().includes(q.toLowerCase()),
          );
          return list.length ? (
            <div className="panel table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Khóa học</th>
                    <th>Giảng viên</th>
                    <th>Trạng thái</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((c) => (
                    <tr key={c._id}>
                      <td>
                        <Link className="table-link" to={`/courses/${c._id}`}>
                          {c.title}
                        </Link>
                        <small>{c.category?.name}</small>
                      </td>
                      <td>{c.teacher?.name}</td>
                      <td>
                        <select
                          aria-label={`Trạng thái ${c.title}`}
                          value={c.status}
                          disabled={busy}
                          onChange={(e) =>
                            act(`/courses/${c._id}`, "PATCH", {
                              status: e.target.value,
                            })
                          }
                        >
                          <option value="draft">Bản nháp</option>
                          <option value="published">Đang mở</option>
                          <option value="closed">Đã đóng</option>
                        </select>
                      </td>
                      <td>
                        <div className="row">
                          <Link
                            className="button secondary small"
                            to={`/courses/${c._id}/edit`}
                          >
                            Sửa
                          </Link>
                          <button
                            className="button danger small"
                            disabled={busy}
                            onClick={() => {
                              if (
                                confirm(
                                  `Xóa khóa học “${c.title}” và dữ liệu liên quan?`,
                                )
                              )
                                act(`/courses/${c._id}`, "DELETE");
                            }}
                          >
                            Xóa
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Empty title="Không có khóa học" />
          );
        }}
      </Resource>
    </>
  );
}
