import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  useNavigate,
  useLocation,
  useParams,
  Routes,
  Route,
  Navigate,
  NavLink,
  Link,
  Outlet,
} from "react-router-dom";
import {
  BookOpen,
  ArrowUpRight,
  LayoutDashboard,
  Compass,
  BookMarked,
  Settings,
  Users,
  Tags,
  LogOut,
  Menu,
  X,
  Plus,
  Search,
  SlidersHorizontal,
  ChevronRight,
  ArrowLeft,
  MoreHorizontal,
  Trash2,
  Edit3,
  CheckCircle2,
  Clock3,
  FileText,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";
import {
  AuthProvider,
  useAuth,
  useResource,
  api,
  roleName,
  idOf,
  dateTime,
  ErrorBox,
  Loading,
  Empty,
  Resource,
  Heading,
  Field,
  Badge,
  Progress,
  CourseCard,
  DownloadButton,
  ActionForm,
  SafeVideo,
} from "./core";
import "./styles.css";
import {
  Learning,
  CourseEditor,
  CourseDetail,
  AssignmentDetail,
  AdminUsers,
  Categories,
  AdminCourses,
} from "./pages";

function Protected({ children, roles }) {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role))
    return <Navigate to="/dashboard" replace />;
  return children;
}
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
function App() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route
        element={
          <Protected>
            <Shell />
          </Protected>
        }
      >
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/learning" element={<Learning />} />
        <Route
          path="/courses/new"
          element={
            <Protected roles={["teacher", "admin"]}>
              <CourseEditor />
            </Protected>
          }
        />
        <Route
          path="/courses/:id/edit"
          element={
            <Protected roles={["teacher", "admin"]}>
              <CourseEditor />
            </Protected>
          }
        />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/assignments/:id" element={<AssignmentDetail />} />
        <Route
          path="/admin/users"
          element={
            <Protected roles={["admin"]}>
              <AdminUsers />
            </Protected>
          }
        />
        <Route
          path="/admin/categories"
          element={
            <Protected roles={["admin"]}>
              <Categories />
            </Protected>
          }
        />
        <Route
          path="/admin/courses"
          element={
            <Protected roles={["admin"]}>
              <AdminCourses />
            </Protected>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
function Shell() {
  const { user, logout } = useAuth();
  const [mobile, setMobile] = useState(false);
  const loc = useLocation();
  useEffect(() => setMobile(false), [loc.pathname]);
  const nav = [
    ["/dashboard", "Tổng quan", LayoutDashboard],
    ["/catalog", "Khám phá khóa học", Compass],
    ...(user.role === "student"
      ? [["/learning", "Việc học của tôi", BookMarked]]
      : []),
    ...(user.role === "teacher"
      ? [["/catalog", "Khóa học của tôi", BookMarked]]
      : []),
    ...(user.role === "admin"
      ? [
          ["/admin/courses", "Duyệt khóa học", ShieldCheck],
          ["/admin/users", "Người dùng", Users],
          ["/admin/categories", "Danh mục", Tags],
        ]
      : []),
  ];
  return (
    <div className="app-shell">
      <aside className={mobile ? "sidebar open" : "sidebar"}>
        <div className="brand">
          <span className="brand-mark">
            <BookOpen size={19} />
          </span>
          <span>
            Lớp học<small>CLASSROOM</small>
          </span>
          <button
            className="icon-button close-mobile"
            onClick={() => setMobile(false)}
            aria-label="Đóng menu"
          >
            <X size={20} />
          </button>
        </div>
        <nav className="side-nav" aria-label="Điều hướng chính">
          {nav.map(([to, label, Icon]) => (
            <NavLink
              key={label}
              to={to}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              <Icon size={19} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="user-mini">
            <div className="avatar">{user.name?.[0]?.toUpperCase()}</div>
            <div>
              <strong>{user.name}</strong>
              <span>{roleName[user.role]}</span>
            </div>
          </div>
          <button className="logout" onClick={logout}>
            <LogOut size={17} aria-hidden="true" />
            Đăng xuất
          </button>
        </div>
      </aside>
      <div className="content-shell">
        <header className="topbar">
          <button
            className="icon-button menu-mobile"
            onClick={() => setMobile(true)}
            aria-label="Mở menu"
          >
            <Menu />
          </button>
          <div className="breadcrumb">
            Lớp học <ChevronRight size={15} />{" "}
            <span>
              {nav.find((n) => n[0] === loc.pathname)?.[1] || "Chi tiết"}
            </span>
          </div>
          <div className="top-actions">
            <span className="status-dot" />{" "}
            <span className="online-label">Không gian học tập</span>
          </div>
        </header>
        <main className="main-content">
          <Outlet />
        </main>
      </div>
      {mobile && (
        <button
          className="sidebar-scrim"
          onClick={() => setMobile(false)}
          aria-label="Đóng menu"
        />
      )}
    </div>
  );
}
function AuthPage({ mode }) {
  const login = mode === "login";
  const { user, authenticate, loading } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();
  useEffect(() => {
    if (user) nav("/dashboard", { replace: true });
  }, [user, nav]);
  return (
    <div className="auth-page">
      <div className="auth-visual">
        <div className="brand light">
          <span className="brand-mark">
            <BookOpen size={19} />
          </span>
          <span>
            Lớp học<small>CLASSROOM</small>
          </span>
        </div>
        <div className="auth-quote">
          <p className="eyebrow">LỚP HỌC TRỰC TUYẾN</p>
          <h1>Học tập theo tiến độ của bạn.</h1>
          <p>
            Truy cập bài học, bài tập và kết quả học tập trong cùng một không
            gian.
          </p>
        </div>
        <div className="visual-note">
          Quản lý việc học tập <span>↗</span>
        </div>
      </div>
      <div className="auth-card-wrap">
        <div className="auth-card">
          <div className="mobile-brand brand">
            <span className="brand-mark">
              <BookOpen size={19} />
            </span>
            <span>
              Lớp học<small>CLASSROOM</small>
            </span>
          </div>
          <p className="eyebrow">
            {login ? "CHÀO MỪNG TRỞ LẠI" : "BẮT ĐẦU HÀNH TRÌNH"}
          </p>
          <h2>{login ? "Đăng nhập vào lớp học" : "Tạo tài khoản sinh viên"}</h2>
          <p className="muted">
            {login
              ? "Đăng nhập để xem khóa học và bài tập của bạn."
              : "Tạo tài khoản sinh viên để ghi danh và theo dõi tiến độ."}
          </p>
          <form
            className="form-stack auth-form"
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              setError("");
              const f = new FormData(e.currentTarget);
              try {
                await authenticate(login ? "login" : "register", {
                  email: f.get("email"),
                  password: f.get("password"),
                  ...(login ? {} : { name: f.get("name") }),
                });
                nav("/dashboard");
              } catch (err) {
                setError(err.message);
              } finally {
                setBusy(false);
              }
            }}
          >
            {!login && (
              <Field label="Họ và tên">
                <input
                  required
                  name="name"
                  autoComplete="name"
                  placeholder="Nguyễn Văn A"
                />
              </Field>
            )}
            <Field label="Email">
              <input
                required
                name="email"
                type="email"
                autoComplete="email"
                placeholder="ban@example.com"
              />
            </Field>
            <Field
              label="Mật khẩu"
              hint={
                login ? undefined : "Ít nhất 8 ký tự, tối đa 72 byte UTF-8."
              }
            >
              <input
                required
                name="password"
                minLength={login ? undefined : 8}
                type="password"
                autoComplete={login ? "current-password" : "new-password"}
                placeholder="••••••••"
              />
            </Field>
            <ErrorBox message={error} />
            <button className="button full" disabled={busy}>
              {busy ? "Đang xác thực…" : login ? "Đăng nhập" : "Tạo tài khoản"}
            </button>
          </form>
          {login && (
            <div className="demo-note">
              <strong>Tài khoản demo</strong>
              <span>
                admin@classroom.local · teacher@classroom.local ·
                student@classroom.local
              </span>
              <span>
                Mật khẩu: <b>Classroom@123</b>
              </span>
            </div>
          )}
          <p className="auth-switch">
            {login ? "Chưa có tài khoản?" : "Đã có tài khoản?"}{" "}
            <Link to={login ? "/register" : "/login"}>
              {login ? "Đăng ký ngay" : "Đăng nhập"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
function Dashboard() {
  const { user } = useAuth();
  const resource = useResource(
    user.role === "teacher"
      ? "/courses?mine=true"
      : user.role === "admin"
        ? "/courses"
        : "/enrollments/me",
  );
  const courses =
    resource.data?.courses || resource.data?.enrollments || resource.data || [];
  return (
    <Resource resource={resource}>
      {(data) => (
        <>
          <Heading
            eyebrow={`XIN CHÀO, ${user.name?.toUpperCase()}`}
            title={
              user.role === "student"
                ? "Hôm nay bạn muốn học gì?"
                : "Không gian quản lý lớp học"
            }
            text={
              user.role === "student"
                ? "Theo dõi các khóa học đã ghi danh và tiến độ từng bài học."
                : "Theo dõi và tổ chức những khóa học đang được xây dựng."
            }
          >
            {(user.role === "teacher" || user.role === "admin") && (
              <Link className="button" to="/courses/new">
                <Plus size={18} />
                Tạo khóa học
              </Link>
            )}
          </Heading>
          <section className="welcome-panel">
            <div>
              <span className="eyebrow">
                {user.role === "student" ? "TIẾN ĐỘ CỦA BẠN" : "TỔNG QUAN"}
              </span>
              <h2>
                {user.role === "student"
                  ? "Tiếp tục nơi bạn đã dừng lại."
                  : "Quản lý khóa học và hoạt động của lớp."}
              </h2>
              <p>
                {user.role === "student"
                  ? "Mở khóa học đã ghi danh để tiếp tục bài học."
                  : "Cập nhật bài học, bài tập và theo dõi kết quả của sinh viên."}
              </p>
            </div>
            <div className="welcome-illustration">
              <BookOpen size={65} />
              <span className="line-art l1" />
              <span className="line-art l2" />
            </div>
          </section>
          <div className="section-head">
            <div>
              <p className="eyebrow">
                {user.role === "student"
                  ? "KHÓA HỌC ĐANG HỌC"
                  : "KHÓA HỌC CỦA BẠN"}
              </p>
              <h2>
                {user.role === "student"
                  ? "Tiếp tục học"
                  : "Danh sách khóa học"}
              </h2>
            </div>
            <Link
              className="text-link"
              to={user.role === "student" ? "/learning" : "/catalog"}
            >
              Xem tất cả <ArrowUpRight size={16} />
            </Link>
          </div>
          {courses.length ? (
            <div className="course-grid">
              {courses.slice(0, 3).map((item, i) => (
                <CourseCard
                  key={item._id || item.course?._id}
                  course={item.course || item}
                  enrollment={item.course ? item : undefined}
                  index={i}
                />
              ))}
            </div>
          ) : (
            <Empty
              title={
                user.role === "student"
                  ? "Bạn chưa ghi danh vào khóa học nào"
                  : "Chưa có khóa học"
              }
              text={
                user.role === "student"
                  ? "Khám phá danh mục để bắt đầu lộ trình của bạn."
                  : "Tạo khóa học đầu tiên để bắt đầu."
              }
            >
              <Link
                className="button"
                to={user.role === "student" ? "/catalog" : "/courses/new"}
              >
                {user.role === "student" ? "Khám phá khóa học" : "Tạo khóa học"}
              </Link>
            </Empty>
          )}
        </>
      )}
    </Resource>
  );
}
function Catalog() {
  const { user } = useAuth();
  const resource = useResource(
    user.role === "teacher" ? "/courses?mine=true" : "/courses",
  );
  const [courses, setCourses] = useState([]);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const cats = useResource("/categories");
  useEffect(() => {
    const list = resource.data?.courses || resource.data || [];
    setCourses(list);
  }, [resource.data]);
  return (
    <Resource resource={resource}>
      {(data) => {
        const list = (data?.courses || data || []).filter(
          (c) =>
            (!q ||
              `${c.title} ${c.description}`
                .toLowerCase()
                .includes(q.toLowerCase())) &&
            (!category || idOf(c.category) === category),
        );
        return (
          <>
            <Heading
              eyebrow="KHÁM PHÁ"
              title={
                user.role === "teacher"
                  ? "Khóa học của tôi"
                  : "Tìm khóa học phù hợp"
              }
              text="Tìm theo tên hoặc chọn danh mục để xem các khóa học đang mở."
            >
              {user.role === "teacher" && (
                <Link className="button" to="/courses/new">
                  <Plus size={18} />
                  Tạo khóa học
                </Link>
              )}
            </Heading>
            <div className="toolbar">
              <label className="search-field">
                <Search size={18} />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Tìm theo tên khóa học…"
                  aria-label="Tìm kiếm khóa học"
                />
              </label>
              <label className="select-field">
                <SlidersHorizontal size={17} />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  aria-label="Lọc danh mục"
                >
                  <option value="">Tất cả danh mục</option>
                  {(cats.data?.categories || cats.data || []).map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            {list.length ? (
              <div className="course-grid">
                {list.map((c, i) => (
                  <CourseCard key={c._id} course={c} index={i} />
                ))}
              </div>
            ) : (
              <Empty
                title="Không tìm thấy khóa học"
                text="Thử thay đổi từ khóa hoặc bộ lọc."
              />
            )}
          </>
        );
      }}
    </Resource>
  );
}
