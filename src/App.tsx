import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Avatar,
  Button,
  Checkbox,
  DatePicker,
  Dropdown,
  Form,
  Input,
  InputNumber,
  Modal,
  Progress,
  Select,
  Tag,
  Tooltip,
  message,
} from "antd";
import {
  AppstoreOutlined,
  ArrowRightOutlined,
  ArrowUpOutlined,
  BarChartOutlined,
  BellOutlined,
  CalendarOutlined,
  CheckCircleFilled,
  CheckCircleOutlined,
  CheckOutlined,
  CloseOutlined,
  CompassOutlined,
  DeleteOutlined,
  DownloadOutlined,
  FilterOutlined,
  LineChartOutlined,
  LockOutlined,
  LogoutOutlined,
  MailOutlined,
  MoreOutlined,
  PlusOutlined,
  SearchOutlined,
  SettingOutlined,
  TeamOutlined,
  UserOutlined,
  WalletOutlined,
} from "@ant-design/icons";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as ChartTooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  agents,
  data,
  initialTasks,
  revenueTrend,
  statusOrder,
} from "./data/data";
import type { Lead, LeadStatus, TaskItem } from "./data/data";

const STORAGE_KEYS = {
  session: "northstar-demo-session",
  leads: "northstar-demo-leads",
  tasks: "northstar-demo-tasks",
  profile: "northstar-demo-profile",
};

type View =
  | "overview"
  | "leads"
  | "pipeline"
  | "tasks"
  | "reports"
  | "settings";
type AuthMode = "signin" | "signup";
type Profile = { name: string; email: string; company: string };

const statusMeta: Record<LeadStatus, { tone: string; dot: string }> = {
  New: { tone: "status-new", dot: "#6b8cf5" },
  Contacted: { tone: "status-contacted", dot: "#419c83" },
  Qualified: { tone: "status-qualified", dot: "#bc9650" },
  Proposal: { tone: "status-proposal", dot: "#8b77cb" },
  Won: { tone: "status-won", dot: "#4b9b6d" },
  Lost: { tone: "status-lost", dot: "#c77b79" },
};

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
const compactMoney = (value: number) =>
  value >= 1_000_000
    ? `$${(value / 1_000_000).toFixed(1)}m`
    : value >= 1_000
      ? `$${Math.round(value / 1_000)}k`
      : money(value);
const firstName = (name: string) => name.trim().split(" ")[0] || "there";
const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .join("")
    .slice(0, 2)
    .toUpperCase();
const displayDate = (value: string) =>
  new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
const safeRead = <T,>(key: string, fallback: T): T => {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
};

function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <div className={`brand-lockup ${inverse ? "brand-lockup-inverse" : ""}`}>
      <span className="brand-mark">
        <CompassOutlined />
      </span>
      <span className="brand-name">
        northstar<span>.</span>
      </span>
    </div>
  );
}

function StatusPill({ status }: { status: LeadStatus }) {
  return (
    <span className={`status-pill ${statusMeta[status].tone}`}>
      <i />
      {status}
    </span>
  );
}

function AvatarStack({ names, max = 3 }: { names: string[]; max?: number }) {
  return (
    <div className="avatar-stack">
      {names.slice(0, max).map((name, index) => (
        <Tooltip title={name} key={name}>
          <Avatar
            size={29}
            style={{
              background: ["#dce7df", "#e8e2f2", "#f0e5d8", "#dce7f4"][
                index % 4
              ],
              color: "#32483c",
              fontSize: 10,
              border: "2px solid #fff",
            }}
          >
            {initials(name)}
          </Avatar>
        </Tooltip>
      ))}
      {names.length > max && (
        <span className="avatar-overflow">+{names.length - max}</span>
      )}
    </div>
  );
}

function MarketingSite({ onAuth }: { onAuth: (mode: AuthMode) => void }) {
  const [mobileMenu, setMobileMenu] = useState(false);
  return (
    <div className="marketing-page">
      <header className="marketing-nav">
        <div className="marketing-nav-inner">
          <a className="brand-anchor" href="#top">
            <Logo />
          </a>
          <nav
            className={mobileMenu ? "marketing-links open" : "marketing-links"}
          >
            <a href="#platform" onClick={() => setMobileMenu(false)}>
              Platform
            </a>
            <a href="#insights" onClick={() => setMobileMenu(false)}>
              Insights
            </a>
            <a href="#how-it-works" onClick={() => setMobileMenu(false)}>
              How it works
            </a>
            <a href="#pricing" onClick={() => setMobileMenu(false)}>
              Pricing
            </a>
          </nav>
          <div className="marketing-actions">
            <button className="nav-login" onClick={() => onAuth("signin")}>
              Log in
            </button>
            <Button
              className="button-dark nav-cta"
              onClick={() => onAuth("signup")}
            >
              Get started <ArrowRightOutlined />
            </Button>
          </div>
          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenu((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <CloseOutlined /> : <AppstoreOutlined />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-grid-bg" />
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-line" /> A clearer way to grow
            </div>
            <h1>
              Build better
              <br />
              <em>relationships.</em>
              <br />
              Close with clarity.
            </h1>
            <p className="hero-copy">
              The calm, capable workspace for real estate teams who want every
              lead, conversation, and opportunity moving in the right direction.
            </p>
            <div className="hero-actions">
              <Button
                className="button-dark button-large"
                onClick={() => onAuth("signup")}
              >
                Explore the workspace <ArrowRightOutlined />
              </Button>
              <a href="#platform" className="text-link">
                See what’s inside <span>↓</span>
              </a>
            </div>
            <div className="hero-proof">
              <AvatarStack
                names={[
                  "Sarah Jenkins",
                  "Mike Ross",
                  "Jessica Pearson",
                  "Harvey Specter",
                ]}
              />
              <div>
                <strong>One team. One source of truth.</strong>
                <span>Every detail, right where it belongs.</span>
              </div>
            </div>
          </div>
          <div
            className="hero-visual"
            aria-label="Northstar CRM analytics preview"
          >
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="preview-window">
              <div className="preview-topbar">
                <div className="preview-brand">
                  <span className="preview-logo">
                    <CompassOutlined />
                  </span>{" "}
                  northstar
                </div>
                <span className="preview-period">
                  Overview <span>⌄</span>
                </span>
              </div>
              <div className="preview-heading">
                <div>
                  <span>TUESDAY, DECEMBER 1</span>
                  <h3>Your business at a glance</h3>
                </div>
                <div className="preview-avatar">SJ</div>
              </div>
              <div className="preview-kpis">
                <div>
                  <span>Pipeline value</span>
                  <strong>$15.49m</strong>
                  <small>
                    <ArrowUpOutlined /> 12.8% this month
                  </small>
                </div>
                <div>
                  <span>Active leads</span>
                  <strong>128</strong>
                  <small>
                    <ArrowUpOutlined /> 8.2% this month
                  </small>
                </div>
              </div>
              <div className="preview-chart-head">
                <div>
                  <b>Pipeline performance</b>
                  <span>Revenue and opportunities over time</span>
                </div>
                <span className="chart-legend">
                  <i /> Revenue
                </span>
              </div>
              <div className="preview-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={revenueTrend}
                    margin={{ top: 5, right: 5, left: -25, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="previewFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#7aa48b"
                          stopOpacity={0.28}
                        />
                        <stop
                          offset="100%"
                          stopColor="#7aa48b"
                          stopOpacity={0.01}
                        />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 9, fill: "#92a098" }}
                    />
                    <YAxis hide />
                    <Area
                      dataKey="closed"
                      type="monotone"
                      stroke="#477e63"
                      strokeWidth={2.5}
                      fill="url(#previewFill)"
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="preview-bottom">
                <div className="preview-ring">
                  <span>
                    72<small>%</small>
                  </span>
                </div>
                <div>
                  <b>Healthy momentum</b>
                  <span>Your team is on pace to reach its monthly target.</span>
                </div>
                <ArrowRightOutlined />
              </div>
            </div>
            <div className="floating-note">
              <span className="floating-note-icon">
                <CheckOutlined />
              </span>
              <div>
                <b>Opportunity moved forward</b>
                <span>Elena Rodriguez · Proposal sent</span>
              </div>
            </div>
            <div className="hero-caption">
              A better view of the work that moves you forward.
            </div>
          </div>
          <div className="hero-bottom-line">
            <span>DESIGNED FOR FOCUSED TEAMS</span>
            <span>LESS ADMINISTRATION. MORE MOMENTUM.</span>
          </div>
        </section>

        <section className="logo-strip">
          <span>BUILT FOR THE WAY MODERN TEAMS WORK</span>
          <div>
            <b>PROPERTY</b>
            <b>ADVISORY</b>
            <b>DEVELOPMENT</b>
            <b>REAL ESTATE</b>
            <b>INVESTMENT</b>
          </div>
        </section>

        <section className="platform-section section-pad" id="platform">
          <div className="section-intro">
            <div className="eyebrow">
              <span className="eyebrow-line" /> YOUR WORK, IN ONE PLACE
            </div>
            <h2>
              Good work gets easier
              <br />
              when nothing <em>slips through.</em>
            </h2>
            <p>
              Northstar brings the moving parts of your client relationships
              into one thoughtful, connected space.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature-card feature-large">
              <div className="feature-copy">
                <span className="feature-index">01 / PIPELINE</span>
                <h3>
                  Know what needs
                  <br />
                  your attention.
                </h3>
                <p>
                  See every opportunity by stage, spot stalled conversations,
                  and give good leads the follow-through they deserve.
                </p>
              </div>
              <div className="pipeline-mini">
                <div className="mini-pipeline-title">
                  <b>Deal flow</b>
                  <span>
                    All opportunities <ArrowRightOutlined />
                  </span>
                </div>
                <div className="mini-pipeline-stages">
                  <div>
                    <i className="dot-new" />
                    <b>New</b>
                    <strong>24</strong>
                    <span>$1.2m</span>
                  </div>
                  <div>
                    <i className="dot-qualified" />
                    <b>Qualified</b>
                    <strong>18</strong>
                    <span>$2.4m</span>
                  </div>
                  <div>
                    <i className="dot-proposal" />
                    <b>Proposal</b>
                    <strong>09</strong>
                    <span>$1.1m</span>
                  </div>
                </div>
                <div className="mini-pipeline-foot">
                  <span>Conversion this quarter</span>
                  <b>
                    34.6% <ArrowUpOutlined />
                  </b>
                </div>
              </div>
            </article>
            <article className="feature-card feature-dark">
              <span className="feature-index">02 / INSIGHTS</span>
              <div className="feature-chart-wrap">
                <div className="feature-chart-label">
                  <span>Monthly revenue</span>
                  <b>
                    $1.12m <i>+18.4%</i>
                  </b>
                </div>
                <div className="feature-chart">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueTrend}>
                      <defs>
                        <linearGradient
                          id="featureFill"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#c8e49a"
                            stopOpacity={0.35}
                          />
                          <stop
                            offset="100%"
                            stopColor="#c8e49a"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="month" hide />
                      <YAxis hide />
                      <Area
                        type="monotone"
                        dataKey="closed"
                        stroke="#c8e49a"
                        strokeWidth={2.4}
                        fill="url(#featureFill)"
                        dot={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <h3>
                Make the next move
                <br />
                with <em>confidence.</em>
              </h3>
              <p>
                Clear trends and useful context turn a crowded dashboard into
                decisions you can act on.
              </p>
            </article>
            <article className="feature-card feature-small">
              <span className="feature-index">03 / TEAMWORK</span>
              <div className="team-visual">
                <AvatarStack names={agents} max={4} />
                <div className="team-lines">
                  <b>One connected team</b>
                  <span>Shared ownership, clear handoffs.</span>
                </div>
                <div className="team-progress">
                  <span style={{ width: "76%" }} />
                </div>
                <small>76% of team tasks completed</small>
              </div>
              <h3>
                Keep everyone
                <br />
                moving together.
              </h3>
              <p>
                Give work a clear owner, keep next steps visible, and make
                handoffs feel effortless.
              </p>
            </article>
          </div>
        </section>

        <section className="insights-section section-pad" id="insights">
          <div className="insights-inner">
            <div className="insights-copy">
              <div className="eyebrow">
                <span className="eyebrow-line" /> SEE THE WHOLE PICTURE
              </div>
              <h2>
                Clarity is a<br />
                <em>competitive edge.</em>
              </h2>
              <p>
                Understand where new business comes from, how opportunities
                progress, and what your team can do next. No clutter. No
                guesswork. Just a more useful view of your business.
              </p>
              <Button className="button-light" onClick={() => onAuth("signup")}>
                Explore the demo <ArrowRightOutlined />
              </Button>
              <div className="insight-points">
                <div>
                  <b>01</b>
                  <span>Pipeline health at a glance</span>
                </div>
                <div>
                  <b>02</b>
                  <span>Performance you can act on</span>
                </div>
                <div>
                  <b>03</b>
                  <span>Follow-through that feels natural</span>
                </div>
              </div>
            </div>
            <div className="insights-board">
              <div className="insights-board-top">
                <span>Performance overview</span>
                <span>
                  Last 6 months <span>⌄</span>
                </span>
              </div>
              <div className="insights-board-number">
                <div>
                  <span>Closed revenue</span>
                  <strong>$4.56m</strong>
                  <small>
                    <ArrowUpOutlined /> 18.4% <i>vs previous period</i>
                  </small>
                </div>
                <div className="insights-side-stat">
                  <span>Win rate</span>
                  <b>34.6%</b>
                  <div className="thin-progress">
                    <i />
                  </div>
                </div>
              </div>
              <div className="insights-board-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={revenueTrend}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="darkFill" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="0%"
                          stopColor="#9dc7a5"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="100%"
                          stopColor="#9dc7a5"
                          stopOpacity={0.02}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      stroke="#edf0e9"
                      strokeDasharray="3 5"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 11, fill: "#8a978d" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 10, fill: "#8a978d" }}
                      tickFormatter={(v) => `$${v / 1000}k`}
                      axisLine={false}
                      tickLine={false}
                    />
                    <ChartTooltip
                      formatter={(v) => money(Number(v))}
                      contentStyle={{
                        border: 0,
                        borderRadius: 10,
                        boxShadow: "0 12px 35px #17291d22",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="closed"
                      stroke="#4d8762"
                      strokeWidth={3}
                      fill="url(#darkFill)"
                      activeDot={{ r: 5 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="insights-board-foot">
                <span>
                  <i className="legend-green" /> Closed revenue
                </span>
                <span>
                  <i className="legend-grey" /> Monthly target
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="how-section section-pad" id="how-it-works">
          <div className="section-intro centered">
            <div className="eyebrow">
              <span className="eyebrow-line" /> GETTING STARTED
            </div>
            <h2>
              A simpler rhythm
              <br />
              for <em>better business.</em>
            </h2>
            <p>
              Start with a clear picture. Keep the details close. Build momentum
              one conversation at a time.
            </p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <span>01</span>
              <div className="step-rule" />
              <h3>Bring it together</h3>
              <p>
                Add the people and opportunities that matter. Keep every
                important detail in one shared place.
              </p>
            </div>
            <div className="step-card">
              <span>02</span>
              <div className="step-rule" />
              <h3>Move work forward</h3>
              <p>
                Give every opportunity a next step, owner, and stage so the team
                always knows what comes next.
              </p>
            </div>
            <div className="step-card">
              <span>03</span>
              <div className="step-rule" />
              <h3>Learn as you grow</h3>
              <p>
                Use clear reporting to understand what is working and make
                better decisions for your business.
              </p>
            </div>
          </div>
        </section>

        <section className="pricing-section section-pad" id="pricing">
          <div className="pricing-card">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> SIMPLE BY DESIGN
              </div>
              <h2>
                Everything you need.
                <br />
                <em>Nothing you don't.</em>
              </h2>
              <p>
                Explore the complete Northstar experience in a guided product
                demo. No credit card, setup, or real account required.
              </p>
            </div>
            <div className="pricing-action">
              <span className="demo-label">PRODUCT DEMO</span>
              <strong>Free to explore</strong>
              <span>Sample data · Mock authentication</span>
              <Button
                className="button-dark button-large"
                onClick={() => onAuth("signup")}
              >
                Create your demo account <ArrowRightOutlined />
              </Button>
              <small>Demo only. Your changes stay in this browser.</small>
            </div>
          </div>
        </section>
      </main>
      <footer className="marketing-footer">
        <Logo />
        <span>© 2026 Northstar CRM. A clearer way to grow.</span>
        <div>
          <a href="#platform">Platform</a>
          <button onClick={() => onAuth("signin")}>Log in</button>
          <button onClick={() => onAuth("signup")}>Get started</button>
        </div>
      </footer>
    </div>
  );
}

function AuthScreen({
  mode,
  onModeChange,
  onAuthenticated,
  onBack,
}: {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  onAuthenticated: (profile: Profile) => void;
  onBack: () => void;
}) {
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const submit = (values: {
    name?: string;
    email: string;
    password: string;
    company?: string;
  }) => {
    setSubmitting(true);
    setError("");
    window.setTimeout(() => {
      if (mode === "signin" && values.password.length < 4) {
        setError("Use any demo password with at least four characters.");
        setSubmitting(false);
        return;
      }
      const profile = {
        name:
          values.name?.trim() ||
          (values.email.toLowerCase() === "demo@northstar.app"
            ? "Sarah Jenkins"
            : firstName(values.email.split("@")[0] ?? "").replace(
                /[._-]/g,
                " ",
              )),
        email: values.email,
        company: values.company?.trim() || "Northstar Realty Group",
      };
      localStorage.setItem(STORAGE_KEYS.session, "active");
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
      onAuthenticated(profile);
      setSubmitting(false);
    }, 450);
  };
  const demoLogin = () => {
    form.setFieldsValue({ email: "demo@northstar.app", password: "northstar" });
    submit({ email: "demo@northstar.app", password: "northstar" });
  };
  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <div className="auth-aside-grid" />
        <button className="auth-back" onClick={onBack}>
          <ArrowRightOutlined /> Back to website
        </button>
        <Logo inverse />
        <div className="auth-aside-content">
          <span className="auth-kicker">A CLEARER WAY TO GROW</span>
          <h1>
            Make room for
            <br />
            <em>meaningful</em>
            <br />
            momentum.
          </h1>
          <p>
            Keep every relationship close, every opportunity moving, and every
            next step in view.
          </p>
          <div className="auth-aside-quote">
            <div className="quote-mark">“</div>
            <p>
              Good client relationships aren't built in a day. They're built
              with consistent, thoughtful follow-through.
            </p>
            <span>NORTHSTAR PRINCIPLE 01</span>
          </div>
        </div>
        <div className="auth-aside-footer">
          <span>Thoughtful tools for ambitious teams.</span>
          <span>© 2026 Northstar CRM</span>
        </div>
      </aside>
      <main className="auth-main">
        <div className="auth-mobile-brand">
          <Logo />
        </div>
        <div className="auth-form-wrap">
          <button className="auth-back-mobile" onClick={onBack}>
            ← Back to website
          </button>
          <div className="auth-top-note">
            {mode === "signin" ? "WELCOME BACK" : "START WITH CLARITY"}
          </div>
          <h2>
            {mode === "signin" ? "Good to see you." : "Create your workspace."}
          </h2>
          <p className="auth-subtitle">
            {mode === "signin"
              ? "Sign in to pick up where your team left off."
              : "A few details and you’re ready to explore Northstar."}
          </p>
          <div className="auth-demo-callout">
            <div className="auth-demo-icon">
              <LockOutlined />
            </div>
            <div>
              <b>This is a product demo</b>
              <span>
                Authentication is simulated. No real account or password is
                created.
              </span>
            </div>
          </div>
          {error && (
            <Alert
              type="warning"
              showIcon
              message={error}
              style={{ marginBottom: 16, borderRadius: 10 }}
            />
          )}
          <Form
            form={form}
            layout="vertical"
            onFinish={submit}
            requiredMark={false}
            initialValues={
              mode === "signin"
                ? { email: "demo@northstar.app", password: "northstar" }
                : undefined
            }
          >
            {mode === "signup" && (
              <>
                <Form.Item
                  label="Your name"
                  name="name"
                  rules={[{ required: true, message: "Enter your name" }]}
                >
                  <Input
                    size="large"
                    placeholder="e.g. Sarah Jenkins"
                    autoComplete="name"
                  />
                </Form.Item>
                <Form.Item
                  label="Company"
                  name="company"
                  rules={[
                    { required: true, message: "Enter your company name" },
                  ]}
                >
                  <Input size="large" placeholder="Your company name" />
                </Form.Item>
              </>
            )}
            <Form.Item
              label="Work email"
              name="email"
              rules={[
                { required: true, message: "Enter your email" },
                { type: "email", message: "Enter a valid email" },
              ]}
            >
              <Input
                size="large"
                prefix={<MailOutlined />}
                placeholder="you@company.com"
                autoComplete="email"
              />
            </Form.Item>
            <Form.Item
              label="Password"
              name="password"
              rules={[
                { required: true, message: "Enter a password" },
                { min: 4, message: "Use at least 4 characters" },
              ]}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined />}
                placeholder="Enter any demo password"
                autoComplete={
                  mode === "signin" ? "current-password" : "new-password"
                }
              />
            </Form.Item>
            <Button
              htmlType="submit"
              loading={submitting}
              className="button-dark auth-submit"
            >
              {mode === "signin"
                ? "Sign in to Northstar"
                : "Create demo workspace"}{" "}
              <ArrowRightOutlined />
            </Button>
          </Form>
          {mode === "signin" && (
            <button className="demo-login-button" onClick={demoLogin}>
              <span>
                <CheckCircleOutlined />
              </span>{" "}
              Continue with demo account
            </button>
          )}
          <div className="auth-switch">
            {mode === "signin"
              ? "New to Northstar?"
              : "Already explored Northstar?"}{" "}
            <button
              onClick={() => {
                onModeChange(mode === "signin" ? "signup" : "signin");
                setError("");
              }}
            >
              {mode === "signin" ? "Create an account" : "Sign in"}
            </button>
          </div>
          <div className="auth-legal">
            By continuing, you acknowledge this is a simulated frontend
            experience. Your data is stored locally in this browser.
          </div>
        </div>
      </main>
    </div>
  );
}

function AppSidebar({
  active,
  onNavigate,
  profile,
  onLogout,
}: {
  active: View;
  onNavigate: (view: View) => void;
  profile: Profile;
  onLogout: () => void;
}) {
  const mainItems: { key: View; label: string; icon: React.ReactNode }[] = [
    { key: "overview", label: "Overview", icon: <AppstoreOutlined /> },
    { key: "leads", label: "Leads", icon: <TeamOutlined /> },
    { key: "pipeline", label: "Pipeline", icon: <FilterOutlined /> },
    { key: "tasks", label: "Tasks", icon: <CalendarOutlined /> },
    { key: "reports", label: "Reports", icon: <LineChartOutlined /> },
  ];
  return (
    <aside className="app-sidebar">
      <div className="sidebar-brand">
        <Logo inverse />
      </div>
      <div className="workspace-switcher">
        <span className="workspace-avatar">N</span>
        <span>
          <b>{profile.company || "Northstar Realty"}</b>
          <small>Workspace</small>
        </span>
        <span className="workspace-chevron">⌄</span>
      </div>
      <div className="sidebar-section-label">WORKSPACE</div>
      <nav className="sidebar-nav">
        {mainItems.map((item) => (
          <button
            key={item.key}
            className={
              active === item.key ? "sidebar-link active" : "sidebar-link"
            }
            onClick={() => onNavigate(item.key)}
          >
            <span className="sidebar-link-icon">{item.icon}</span>
            {item.label}
            {item.key === "tasks" && (
              <span className="sidebar-nav-count">5</span>
            )}
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-section-label">PREFERENCES</div>
        <button
          className={
            active === "settings" ? "sidebar-link active" : "sidebar-link"
          }
          onClick={() => onNavigate("settings")}
        >
          <span className="sidebar-link-icon">
            <SettingOutlined />
          </span>
          Settings
        </button>
        <div className="sidebar-profile">
          <Avatar
            size={35}
            style={{ background: "#dce7df", color: "#314b3c", fontWeight: 600 }}
          >
            {initials(profile.name || "Sarah Jenkins")}
          </Avatar>
          <span className="sidebar-profile-info">
            <b>{profile.name || "Sarah Jenkins"}</b>
            <small>{profile.email}</small>
          </span>
          <Dropdown
            menu={{
              items: [
                {
                  key: "settings",
                  label: "Settings",
                  icon: <SettingOutlined />,
                  onClick: () => onNavigate("settings"),
                },
                { type: "divider" },
                {
                  key: "logout",
                  label: "Sign out",
                  icon: <LogoutOutlined />,
                  onClick: onLogout,
                },
              ],
            }}
            trigger={["click"]}
          >
            <button className="profile-menu">
              <MoreOutlined />
            </button>
          </Dropdown>
        </div>
      </div>
    </aside>
  );
}

function MetricCard({
  label,
  value,
  trend,
  icon,
  tone,
  foot,
}: {
  label: string;
  value: string;
  trend: string;
  icon: React.ReactNode;
  tone: string;
  foot: string;
}) {
  return (
    <article className="metric-card">
      <div className="metric-top">
        <span>{label}</span>
        <span className={`metric-icon ${tone}`}>{icon}</span>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-foot">
        <span className="metric-trend">
          <ArrowUpOutlined /> {trend}
        </span>
        <span>{foot}</span>
      </div>
    </article>
  );
}

function ChartCard({
  title,
  subtitle,
  extra,
  children,
  className = "",
}: {
  title: string;
  subtitle: string;
  extra?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`panel-card chart-panel ${className}`}>
      <div className="panel-heading">
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
        {extra}
      </div>
      {children}
    </section>
  );
}

function OverviewView({
  leads,
  tasks,
  profile,
  onNavigate,
  onUpdateStatus,
  onCreateLead,
}: {
  leads: Lead[];
  tasks: TaskItem[];
  profile: Profile;
  onNavigate: (view: View) => void;
  onUpdateStatus: (id: string, status: LeadStatus) => void;
  onCreateLead: () => void;
}) {
  const activeLeads = leads.filter(
    (lead) => !["Won", "Lost"].includes(lead.status),
  );
  const pipelineValue = activeLeads.reduce((sum, lead) => sum + lead.value, 0);
  const won = leads.filter((lead) => lead.status === "Won");
  const totalClosed = won.reduce((sum, lead) => sum + lead.value, 0);
  const closedDeals =
    won.length + leads.filter((lead) => lead.status === "Lost").length;
  const conversion = closedDeals
    ? Math.round((won.length / closedDeals) * 100)
    : 0;
  const stageCounts = statusOrder.map((status) => ({
    status,
    value: leads.filter((lead) => lead.status === status).length,
    fill: statusMeta[status].dot,
  }));
  const agentData = agents
    .map((agent) => ({
      name: agent.split(" ")[0],
      value: leads
        .filter(
          (lead) => lead.assignedAgent === agent && lead.status !== "Lost",
        )
        .reduce((sum, lead) => sum + lead.value, 0),
    }))
    .sort((a, b) => b.value - a.value);
  const recentLeads = [...leads]
    .sort((a, b) => b.lastActivity.localeCompare(a.lastActivity))
    .slice(0, 5);
  const openTasks = tasks.filter((task) => !task.done).slice(0, 3);
  return (
    <div className="view-content overview-view">
      <div className="page-heading">
        <div>
          <div className="page-overline">
            TUESDAY, DECEMBER 1, 2026 <span className="overline-dot" /> WEEKLY
            SNAPSHOT
          </div>
          <h1>Good morning, {firstName(profile.name)}.</h1>
          <p>Here’s what’s happening across your business today.</p>
        </div>
        <div className="page-heading-actions">
          <Button className="button-subtle" icon={<CalendarOutlined />}>
            Dec 1 – Dec 31, 2026
          </Button>
          <Button
            className="button-dark"
            icon={<PlusOutlined />}
            onClick={onCreateLead}
          >
            Add a lead
          </Button>
        </div>
      </div>
      <div className="metrics-grid">
        <MetricCard
          label="Open pipeline"
          value={compactMoney(pipelineValue)}
          trend="12.8%"
          foot="vs last month"
          icon={<WalletOutlined />}
          tone="metric-sage"
        />
        <MetricCard
          label="Active leads"
          value={String(activeLeads.length)}
          trend="8.2%"
          foot="vs last month"
          icon={<TeamOutlined />}
          tone="metric-blue"
        />
        <MetricCard
          label="Closed revenue"
          value={compactMoney(totalClosed)}
          trend="18.4%"
          foot="vs last month"
          icon={<CheckCircleOutlined />}
          tone="metric-amber"
        />
        <MetricCard
          label="Win rate"
          value={`${conversion}%`}
          trend="4.6%"
          foot="vs last month"
          icon={<LineChartOutlined />}
          tone="metric-lilac"
        />
      </div>
      <div className="overview-charts">
        <ChartCard
          title="Revenue & pipeline"
          subtitle="A six-month view of your business momentum"
          className="revenue-panel"
          extra={
            <Select
              size="small"
              defaultValue="6 months"
              options={[
                { value: "6 months", label: "Last 6 months" },
                { value: "year", label: "This year" },
              ]}
            />
          }
        >
          <div className="chart-summary">
            <div>
              <span>Closed revenue</span>
              <strong>{money(totalClosed)}</strong>
            </div>
            <div>
              <span>Open pipeline</span>
              <strong>{money(pipelineValue)}</strong>
            </div>
            <div className="chart-key">
              <span>
                <i className="key-sage" /> Revenue
              </span>
              <span>
                <i className="key-pale" /> Pipeline value
              </span>
            </div>
          </div>
          <div className="main-line-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={revenueTrend}
                margin={{ top: 14, right: 12, left: -14, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="#edf0e9"
                  strokeDasharray="3 5"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#93a097" }}
                  dy={10}
                />
                <YAxis
                  yAxisId="revenue"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#93a097" }}
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <YAxis
                  yAxisId="pipeline"
                  orientation="right"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#a4afa5" }}
                  tickFormatter={(v) => `$${(v / 1000000).toFixed(0)}m`}
                />
                <ChartTooltip
                  formatter={(v) => money(Number(v))}
                  contentStyle={{
                    border: 0,
                    borderRadius: 10,
                    boxShadow: "0 12px 30px #17291d1a",
                    fontSize: 12,
                  }}
                />
                <Line
                  yAxisId="revenue"
                  type="monotone"
                  dataKey="closed"
                  name="Closed revenue"
                  stroke="#507f65"
                  strokeWidth={3}
                  dot={{
                    r: 3,
                    fill: "#507f65",
                    stroke: "white",
                    strokeWidth: 2,
                  }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  yAxisId="pipeline"
                  type="monotone"
                  dataKey="pipeline"
                  name="Pipeline value"
                  stroke="#bdcbbd"
                  strokeWidth={2.5}
                  strokeDasharray="5 5"
                  dot={false}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard
          title="Pipeline health"
          subtitle="Opportunities by current stage"
          extra={
            <button
              className="icon-plain"
              onClick={() => onNavigate("pipeline")}
            >
              <ArrowRightOutlined />
            </button>
          }
        >
          <div className="pipeline-chart-area">
            <div className="donut-chart">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stageCounts}
                    dataKey="value"
                    nameKey="status"
                    innerRadius="67%"
                    outerRadius="92%"
                    paddingAngle={3}
                    stroke="none"
                  >
                    {stageCounts.map((entry) => (
                      <Cell key={entry.status} fill={entry.fill} />
                    ))}
                  </Pie>
                  <ChartTooltip
                    formatter={(v, name) => [`${v} leads`, name]}
                    contentStyle={{
                      border: 0,
                      borderRadius: 9,
                      boxShadow: "0 8px 25px #17291d1a",
                      fontSize: 12,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="donut-center">
                <strong>{activeLeads.length}</strong>
                <span>open leads</span>
              </div>
            </div>
            <div className="stage-legend">
              {stageCounts.map((item) => (
                <div key={item.status}>
                  <span>
                    <i style={{ background: item.fill }} />
                    {item.status}
                  </span>
                  <b>{item.value}</b>
                </div>
              ))}
            </div>
          </div>
          <div className="pipeline-card-footer">
            <span>Weighted open value</span>
            <b>{money(pipelineValue)}</b>
          </div>
        </ChartCard>
      </div>
      <div className="overview-bottom-grid">
        <section className="panel-card recent-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent leads</h3>
              <p>The latest activity from your pipeline</p>
            </div>
            <button
              className="view-all-link"
              onClick={() => onNavigate("leads")}
            >
              View all <ArrowRightOutlined />
            </button>
          </div>
          <div className="recent-list">
            {recentLeads.map((lead) => (
              <div className="recent-row" key={lead.id}>
                <Avatar
                  size={37}
                  style={{
                    background: "#e7eee8",
                    color: "#45624e",
                    fontWeight: 600,
                  }}
                >
                  {initials(lead.name)}
                </Avatar>
                <div className="recent-person">
                  <b>{lead.name}</b>
                  <span>{lead.company}</span>
                </div>
                <div className="recent-value">{money(lead.value)}</div>
                <StatusPill status={lead.status} />
                <span className="recent-date">
                  {displayDate(lead.lastActivity)}
                </span>
                <Dropdown
                  menu={{
                    items: statusOrder.map((status) => ({
                      key: status,
                      label: `Move to ${status}`,
                      onClick: () => onUpdateStatus(lead.id, status),
                    })),
                  }}
                  trigger={["click"]}
                >
                  <button className="row-more">
                    <MoreOutlined />
                  </button>
                </Dropdown>
              </div>
            ))}
          </div>
        </section>
        <section className="panel-card tasks-panel">
          <div className="panel-heading">
            <div>
              <h3>Up next</h3>
              <p>Your most important follow-through</p>
            </div>
            <button
              className="view-all-link"
              onClick={() => onNavigate("tasks")}
            >
              All tasks <ArrowRightOutlined />
            </button>
          </div>
          <div className="up-next-list">
            {openTasks.length ? (
              openTasks.map((task) => (
                <div className="up-next-row" key={task.id}>
                  <span className="task-date-box">
                    <b>{new Date(`${task.due}T00:00:00`).getDate()}</b>
                    <small>
                      {new Date(`${task.due}T00:00:00`).toLocaleDateString(
                        "en-US",
                        { month: "short" },
                      )}
                    </small>
                  </span>
                  <div>
                    <b>{task.title}</b>
                    <span>{task.lead}</span>
                  </div>
                  <span
                    className={`priority-dot priority-${task.priority.toLowerCase()}`}
                  />
                </div>
              ))
            ) : (
              <div className="empty-small">You’re all caught up.</div>
            )}
          </div>
          <Button
            className="button-outline full-width"
            onClick={() => onNavigate("tasks")}
          >
            Open task manager <ArrowRightOutlined />
          </Button>
        </section>
      </div>
      <div className="team-performance-strip">
        <div>
          <span className="performance-icon">
            <BarChartOutlined />
          </span>
          <div>
            <b>Team performance</b>
            <span>Pipeline value by assigned agent</span>
          </div>
        </div>
        <div className="agent-performance-list">
          {agentData.map((agent) => (
            <div className="agent-performance" key={agent.name}>
              <span>{agent.name}</span>
              <div className="agent-bar">
                <i
                  style={{
                    width: `${Math.max(4, (agent.value / Math.max(...agentData.map((a) => a.value), 1)) * 100)}%`,
                  }}
                />
              </div>
              <b>{compactMoney(agent.value)}</b>
            </div>
          ))}
        </div>
        <button className="view-all-link" onClick={() => onNavigate("reports")}>
          View reports <ArrowRightOutlined />
        </button>
      </div>
    </div>
  );
}

function LeadsView({
  leads,
  onCreate,
  onUpdateStatus,
  onDelete,
  initialQuery = "",
}: {
  leads: Lead[];
  onCreate: () => void;
  onUpdateStatus: (id: string, status: LeadStatus) => void;
  onDelete: (id: string) => void;
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);
  const [status, setStatus] = useState("All stages");
  const [agent, setAgent] = useState("All owners");
  const [sort, setSort] = useState("recent");
  const [selected, setSelected] = useState<string[]>([]);
  const visible = useMemo(
    () =>
      leads
        .filter((lead) => {
          const q = query.toLowerCase();
          return (
            (!q ||
              [lead.name, lead.email, lead.company, lead.phone].some((v) =>
                v.toLowerCase().includes(q),
              )) &&
            (status === "All stages" || lead.status === status) &&
            (agent === "All owners" || lead.assignedAgent === agent)
          );
        })
        .sort((a, b) =>
          sort === "value"
            ? b.value - a.value
            : sort === "name"
              ? a.name.localeCompare(b.name)
              : b.lastActivity.localeCompare(a.lastActivity),
        ),
    [leads, query, status, agent, sort],
  );
  const toggleSelected = (id: string) =>
    setSelected((list) =>
      list.includes(id) ? list.filter((item) => item !== id) : [...list, id],
    );
  const bulkChange = (next: LeadStatus) => {
    selected.forEach((id) => onUpdateStatus(id, next));
    setSelected([]);
  };
  const exportRows = () => {
    const headings = [
      "Name",
      "Email",
      "Phone",
      "Company",
      "Stage",
      "Value",
      "Owner",
      "Source",
    ];
    const rows = visible.map((lead) => [
      lead.name,
      lead.email,
      lead.phone,
      lead.company,
      lead.status,
      lead.value,
      lead.assignedAgent,
      lead.source,
    ]);
    const csv = [headings, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");
    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8;" }),
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "northstar-leads.csv";
    anchor.click();
    URL.revokeObjectURL(url);
    message.success(`${visible.length} leads exported.`);
  };
  return (
    <div className="view-content leads-view">
      <div className="page-heading">
        <div>
          <div className="page-overline">RELATIONSHIP MANAGEMENT</div>
          <h1>Leads</h1>
          <p>Every opportunity, every detail, all in one place.</p>
        </div>
        <div className="page-heading-actions">
          <Button
            className="button-subtle"
            icon={<DownloadOutlined />}
            onClick={exportRows}
          >
            Export CSV
          </Button>
          <Button
            className="button-dark"
            icon={<PlusOutlined />}
            onClick={onCreate}
          >
            Add a lead
          </Button>
        </div>
      </div>
      <div className="lead-toolbar">
        <Input
          allowClear
          prefix={<SearchOutlined />}
          placeholder="Search people, companies, email..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="lead-search"
        />
        <Select
          value={status}
          onChange={setStatus}
          options={[
            { value: "All stages", label: "All stages" },
            ...statusOrder.map((v) => ({ value: v, label: v })),
          ]}
        />
        <Select
          value={agent}
          onChange={setAgent}
          options={[
            { value: "All owners", label: "All owners" },
            ...agents.map((v) => ({ value: v, label: v })),
          ]}
        />
        <Select
          value={sort}
          onChange={setSort}
          options={[
            { value: "recent", label: "Most recent" },
            { value: "value", label: "Highest value" },
            { value: "name", label: "Name A–Z" },
          ]}
          suffixIcon={<FilterOutlined />}
        />
        <span className="toolbar-count">
          {visible.length} of {leads.length} leads
        </span>
      </div>
      {selected.length > 0 && (
        <div className="bulk-toolbar">
          <b>{selected.length} selected</b>
          <span>Move selected to</span>
          <Select
            size="small"
            placeholder="Choose stage"
            onChange={(value) => bulkChange(value)}
            options={statusOrder.map((v) => ({ value: v, label: v }))}
          />
          <button onClick={() => setSelected([])}>Clear selection</button>
        </div>
      )}
      <section className="panel-card leads-table-card">
        <div className="table-scroll">
          <table className="leads-table">
            <thead>
              <tr>
                <th>
                  <Checkbox
                    checked={
                      visible.length > 0 && selected.length === visible.length
                    }
                    indeterminate={
                      selected.length > 0 && selected.length < visible.length
                    }
                    onChange={(e) =>
                      setSelected(
                        e.target.checked ? visible.map((lead) => lead.id) : [],
                      )
                    }
                  />
                </th>
                <th>CONTACT</th>
                <th>STAGE</th>
                <th>EST. VALUE</th>
                <th>OWNER</th>
                <th>LAST ACTIVITY</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {visible.map((lead) => (
                <tr
                  key={lead.id}
                  className={selected.includes(lead.id) ? "row-selected" : ""}
                >
                  <td>
                    <Checkbox
                      checked={selected.includes(lead.id)}
                      onChange={() => toggleSelected(lead.id)}
                    />
                  </td>
                  <td>
                    <div className="table-contact">
                      <Avatar
                        size={38}
                        style={{
                          background: "#e7eee8",
                          color: "#45624e",
                          fontWeight: 600,
                        }}
                      >
                        {initials(lead.name)}
                      </Avatar>
                      <div>
                        <b>{lead.name}</b>
                        <span>
                          {lead.company} · {lead.email}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <Select
                      size="small"
                      variant="borderless"
                      value={lead.status}
                      onChange={(value) => onUpdateStatus(lead.id, value)}
                      className={`table-status-select ${statusMeta[lead.status].tone}`}
                      popupClassName="table-status-dropdown"
                      popupMatchSelectWidth={false}
                      options={statusOrder.map((v) => ({
                        value: v,
                        label: <StatusPill status={v} />,
                      }))}
                    />
                  </td>
                  <td>
                    <b className="table-value">{money(lead.value)}</b>
                  </td>
                  <td>
                    <div className="owner-cell">
                      <Avatar
                        size={25}
                        style={{
                          background: "#ece8df",
                          color: "#6d604b",
                          fontSize: 9,
                        }}
                      >
                        {initials(lead.assignedAgent)}
                      </Avatar>
                      <span>{lead.assignedAgent}</span>
                    </div>
                  </td>
                  <td>
                    <span className="activity-date">
                      {displayDate(lead.lastActivity)}
                    </span>
                  </td>
                  <td>
                    <Dropdown
                      menu={{
                        items: [
                          {
                            key: "contact",
                            label: (
                              <a href={`mailto:${lead.email}`}>Email contact</a>
                            ),
                            icon: <MailOutlined />,
                          },
                          {
                            key: "delete",
                            label: "Delete lead",
                            danger: true,
                            icon: <DeleteOutlined />,
                            onClick: () => onDelete(lead.id),
                          },
                        ],
                      }}
                      trigger={["click"]}
                    >
                      <button className="row-more">
                        <MoreOutlined />
                      </button>
                    </Dropdown>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {visible.length === 0 && (
          <div className="empty-state">
            <SearchOutlined />
            <b>No leads match your search</b>
            <span>Try another name, stage, or owner.</span>
            <Button
              className="button-outline"
              onClick={() => {
                setQuery("");
                setStatus("All stages");
                setAgent("All owners");
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
        <div className="table-footer">
          <span>Showing {visible.length} lead records</span>
          <span>Demo workspace · Changes are saved locally</span>
        </div>
      </section>
    </div>
  );
}

function PipelineView({
  leads,
  onUpdateStatus,
}: {
  leads: Lead[];
  onUpdateStatus: (id: string, status: LeadStatus) => void;
}) {
  const [dragged, setDragged] = useState<string | null>(null);
  const [filter, setFilter] = useState("All owners");
  const columns = statusOrder.filter((s) => s !== "Lost");
  const valueByStage = (status: LeadStatus) =>
    leads
      .filter((lead) => lead.status === status)
      .reduce((sum, lead) => sum + lead.value, 0);
  return (
    <div className="view-content pipeline-view">
      <div className="page-heading">
        <div>
          <div className="page-overline">OPPORTUNITY MANAGEMENT</div>
          <h1>Pipeline</h1>
          <p>A live view of where every opportunity stands.</p>
        </div>
        <div className="page-heading-actions">
          <Select
            value={filter}
            onChange={setFilter}
            options={[
              { value: "All owners", label: "All owners" },
              ...agents.map((v) => ({ value: v, label: v })),
            ]}
          />
          <span className="pipeline-board-hint">
            Drag cards to change stage
          </span>
        </div>
      </div>
      <div className="pipeline-summary">
        <div>
          <span>Open opportunities</span>
          <b>
            {leads.filter((l) => !["Won", "Lost"].includes(l.status)).length}
          </b>
        </div>
        <div>
          <span>Pipeline value</span>
          <b>
            {money(
              leads
                .filter((l) => !["Won", "Lost"].includes(l.status))
                .reduce((sum, l) => sum + l.value, 0),
            )}
          </b>
        </div>
        <div>
          <span>Won this period</span>
          <b>{money(valueByStage("Won"))}</b>
        </div>
        <div>
          <span>Average deal size</span>
          <b>
            {money(
              leads.length
                ? Math.round(
                    leads.reduce((sum, l) => sum + l.value, 0) / leads.length,
                  )
                : 0,
            )}
          </b>
        </div>
      </div>
      <div className="kanban-board">
        {columns.map((status) => {
          const columnLeads = leads.filter(
            (lead) =>
              lead.status === status &&
              (filter === "All owners" || lead.assignedAgent === filter),
          );
          return (
            <div
              className={`kanban-column ${dragged ? "kanban-drag-active" : ""}`}
              key={status}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (dragged) onUpdateStatus(dragged, status);
                setDragged(null);
              }}
            >
              <div className="kanban-column-head">
                <span>
                  <i style={{ background: statusMeta[status].dot }} />
                  {status}
                </span>
                <b>{columnLeads.length}</b>
              </div>
              <div className="kanban-column-value">
                {money(columnLeads.reduce((sum, lead) => sum + lead.value, 0))}
              </div>
              <div className="kanban-cards">
                {columnLeads.map((lead) => (
                  <article
                    key={lead.id}
                    className="kanban-card"
                    draggable
                    onDragStart={() => setDragged(lead.id)}
                    onDragEnd={() => setDragged(null)}
                  >
                    <div className="kanban-card-top">
                      <span>{lead.source}</span>
                      <Dropdown
                        menu={{
                          items: statusOrder
                            .filter((s) => s !== "Lost")
                            .map((s) => ({
                              key: s,
                              label: `Move to ${s}`,
                              onClick: () => onUpdateStatus(lead.id, s),
                            })),
                        }}
                        trigger={["click"]}
                      >
                        <button className="row-more">
                          <MoreOutlined />
                        </button>
                      </Dropdown>
                    </div>
                    <b className="kanban-lead-name">{lead.name}</b>
                    <span className="kanban-company">{lead.company}</span>
                    <strong className="kanban-value">
                      {money(lead.value)}
                    </strong>
                    <div className="kanban-card-foot">
                      <span>
                        <Avatar
                          size={24}
                          style={{
                            background: "#e8e4db",
                            color: "#635b4e",
                            fontSize: 9,
                          }}
                        >
                          {initials(lead.assignedAgent)}
                        </Avatar>
                        {lead.assignedAgent.split(" ")[0]}
                      </span>
                      <span>{displayDate(lead.lastActivity)}</span>
                    </div>
                  </article>
                ))}
              </div>
              {columnLeads.length === 0 && (
                <div className="kanban-empty">Drop an opportunity here</div>
              )}
            </div>
          );
        })}
      </div>
      <div className="pipeline-lost-row">
        <div>
          <span>
            <i style={{ background: statusMeta.Lost.dot }} /> Lost opportunities
          </span>
          <b>{leads.filter((l) => l.status === "Lost").length}</b>
        </div>
        <span>{money(valueByStage("Lost"))} in lost value</span>
        <div className="lost-mini-list">
          {leads
            .filter((l) => l.status === "Lost")
            .slice(0, 4)
            .map((lead) => (
              <span key={lead.id}>{lead.name}</span>
            ))}
        </div>
      </div>
    </div>
  );
}

function TasksView({
  tasks,
  onToggle,
  onAdd,
  onDelete,
}: {
  tasks: TaskItem[];
  onToggle: (id: string) => void;
  onAdd: () => void;
  onDelete: (id: string) => void;
}) {
  const [filter, setFilter] = useState("All tasks");
  const filtered = tasks.filter(
    (task) =>
      filter === "All tasks" ||
      (filter === "Completed" ? task.done : !task.done),
  );
  const completed = tasks.filter((task) => task.done).length;
  return (
    <div className="view-content tasks-view">
      <div className="page-heading">
        <div>
          <div className="page-overline">FOLLOW-THROUGH, MADE SIMPLE</div>
          <h1>Tasks</h1>
          <p>
            A focused list of the next things that move relationships forward.
          </p>
        </div>
        <div className="page-heading-actions">
          <Button
            className="button-dark"
            icon={<PlusOutlined />}
            onClick={onAdd}
          >
            Add a task
          </Button>
        </div>
      </div>
      <div className="task-progress-card">
        <div>
          <span>YOUR MOMENTUM</span>
          <h3>
            {completed} of {tasks.length} tasks completed
          </h3>
          <p>Small steps, consistently taken, make a difference.</p>
        </div>
        <div className="task-progress-right">
          <strong>
            {tasks.length ? Math.round((completed / tasks.length) * 100) : 0}%
          </strong>
          <Progress
            percent={
              tasks.length ? Math.round((completed / tasks.length) * 100) : 0
            }
            showInfo={false}
            strokeColor="#7da68a"
            trailColor="#e8eee7"
          />
        </div>
      </div>
      <div className="tasks-list-card panel-card">
        <div className="panel-heading">
          <div>
            <h3>Your task list</h3>
            <p>
              {tasks.filter((t) => !t.done).length} tasks still need your
              attention
            </p>
          </div>
          <Select
            value={filter}
            onChange={setFilter}
            options={[
              { value: "All tasks", label: "All tasks" },
              { value: "Open", label: "Open" },
              { value: "Completed", label: "Completed" },
            ]}
          />
        </div>
        <div className="task-list">
          {filtered.map((task) => (
            <div
              className={`task-row ${task.done ? "task-done" : ""}`}
              key={task.id}
            >
              <Checkbox
                checked={task.done}
                onChange={() => onToggle(task.id)}
              />
              <div className="task-row-main">
                <b>{task.title}</b>
                <span>
                  <UserOutlined /> {task.lead}
                </span>
              </div>
              <span
                className={`task-priority priority-label-${task.priority.toLowerCase()}`}
              >
                {task.priority} priority
              </span>
              <span className="task-due">
                <CalendarOutlined /> {displayDate(task.due)}
              </span>
              <Dropdown
                menu={{
                  items: [
                    {
                      key: "delete",
                      label: "Delete task",
                      danger: true,
                      icon: <DeleteOutlined />,
                      onClick: () => onDelete(task.id),
                    },
                  ],
                }}
                trigger={["click"]}
              >
                <button className="row-more">
                  <MoreOutlined />
                </button>
              </Dropdown>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="empty-small">
              Nothing to see here. Add a task or change the filter.
            </div>
          )}
        </div>
        <div className="task-list-footer">
          <span>Tasks are stored in this browser for the demo.</span>
          <span>
            <CheckCircleFilled /> Synced locally
          </span>
        </div>
      </div>
    </div>
  );
}

function ReportsView({ leads }: { leads: Lead[] }) {
  const total = leads.reduce((sum, lead) => sum + lead.value, 0);
  const won = leads.filter((lead) => lead.status === "Won");
  const statusData = statusOrder.map((status) => ({
    name: status,
    count: leads.filter((lead) => lead.status === status).length,
    fill: statusMeta[status].dot,
  }));
  const sourceData = [
    "Referral",
    "Website",
    "LinkedIn",
    "Property portal",
    "Open house",
    "Instagram",
  ]
    .map((source) => ({
      source,
      leads: leads.filter((l) => l.source === source).length,
    }))
    .sort((a, b) => b.leads - a.leads);
  const topSourceLeads = sourceData[0]?.leads ?? 0;
  const agentData = agents.map((agent) => ({
    name: agent.split(" ")[0],
    value: leads
      .filter((lead) => lead.assignedAgent === agent)
      .reduce((sum, l) => sum + l.value, 0),
  }));
  return (
    <div className="view-content reports-view">
      <div className="page-heading">
        <div>
          <div className="page-overline">MEASURE WHAT MATTERS</div>
          <h1>Reports & insights</h1>
          <p>Understand performance, spot patterns, and plan your next move.</p>
        </div>
        <div className="page-heading-actions">
          <Button
            className="button-subtle"
            icon={<DownloadOutlined />}
            onClick={() =>
              message.success("Your report is ready in the demo workspace.")
            }
          >
            Export report
          </Button>
          <Button className="button-dark" icon={<CalendarOutlined />}>
            Last 6 months
          </Button>
        </div>
      </div>
      <div className="report-kpis">
        <div>
          <span>Total lead value</span>
          <b>{money(total)}</b>
          <small>
            <ArrowUpOutlined /> 12.8% compared to previous period
          </small>
        </div>
        <div>
          <span>Closed opportunities</span>
          <b>{won.length}</b>
          <small>
            <ArrowUpOutlined /> 2 more than last period
          </small>
        </div>
        <div>
          <span>Average opportunity</span>
          <b>{money(leads.length ? total / leads.length : 0)}</b>
          <small>Across {leads.length} records</small>
        </div>
      </div>
      <div className="reports-grid">
        <ChartCard
          title="Revenue trend"
          subtitle="Closed revenue by month"
          className="report-revenue"
        >
          <div className="report-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={revenueTrend}
                margin={{ top: 10, right: 12, left: -15, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="reportRevenueFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#6e9b7a" stopOpacity={0.27} />
                    <stop
                      offset="100%"
                      stopColor="#6e9b7a"
                      stopOpacity={0.01}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="#edf0e9"
                  strokeDasharray="3 5"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#87958b" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#87958b" }}
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <ChartTooltip
                  formatter={(v) => money(Number(v))}
                  contentStyle={{
                    border: 0,
                    borderRadius: 9,
                    boxShadow: "0 10px 28px #17291d1a",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="closed"
                  stroke="#4d8060"
                  strokeWidth={3}
                  fill="url(#reportRevenueFill)"
                  activeDot={{ r: 5 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard
          title="Lead sources"
          subtitle="Where your opportunities originate"
          className="source-report"
        >
          <div className="source-bars">
            {sourceData.map((source, index) => (
              <div key={source.source}>
                <span>{source.source}</span>
                <div className="source-track">
                  <i
                    style={{
                      width: `${topSourceLeads ? (source.leads / topSourceLeads) * 100 : 0}%`,
                      background: [
                        "#557f65",
                        "#8da993",
                        "#b1c2ae",
                        "#c7b58d",
                        "#a99bcb",
                        "#b5c2d0",
                      ][index],
                    }}
                  />
                </div>
                <b>{source.leads}</b>
              </div>
            ))}
          </div>
        </ChartCard>
        <ChartCard
          title="Pipeline distribution"
          subtitle="Opportunities by stage"
          className="stage-report"
        >
          <div className="stage-report-inner">
            <div className="report-donut">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="count"
                    nameKey="name"
                    innerRadius="64%"
                    outerRadius="90%"
                    paddingAngle={3}
                    stroke="none"
                  >
                    {statusData.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Pie>
                  <ChartTooltip formatter={(v, name) => [`${v} leads`, name]} />
                </PieChart>
              </ResponsiveContainer>
              <div className="report-donut-center">
                <b>{leads.length}</b>
                <span>Total</span>
              </div>
            </div>
            <div className="report-stage-legend">
              {statusData.map((row) => (
                <div key={row.name}>
                  <span>
                    <i style={{ background: row.fill }} />
                    {row.name}
                  </span>
                  <b>{row.count}</b>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
        <ChartCard
          title="Team opportunity value"
          subtitle="Total value assigned to each agent"
          className="agent-report"
        >
          <div className="agent-report-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={agentData}
                layout="vertical"
                margin={{ top: 4, right: 24, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="#edf0e9"
                  strokeDasharray="3 5"
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  tickFormatter={compactMoney}
                  tick={{ fontSize: 10, fill: "#87958b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={72}
                  tick={{ fontSize: 11, fill: "#58665d" }}
                  axisLine={false}
                  tickLine={false}
                />
                <ChartTooltip formatter={(v) => money(Number(v))} />
                <Bar
                  dataKey="value"
                  fill="#6f9779"
                  radius={[0, 6, 6, 0]}
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
      <div className="report-disclaimer">
        <i>
          <CheckCircleOutlined />
        </i>{" "}
        Demo analytics are calculated from the sample records in your browser.
        Trend history is illustrative and is not connected to a live data
        source.
      </div>
    </div>
  );
}

function SettingsView({
  profile,
  onSave,
}: {
  profile: Profile;
  onSave: (profile: Profile) => void;
}) {
  const [form] = Form.useForm();
  useEffect(() => {
    form.setFieldsValue(profile);
  }, [form, profile]);
  return (
    <div className="view-content settings-view">
      <div className="page-heading">
        <div>
          <div className="page-overline">MAKE IT YOURS</div>
          <h1>Settings</h1>
          <p>Manage your demo workspace and personal preferences.</p>
        </div>
      </div>
      <div className="settings-grid">
        <section className="panel-card settings-card">
          <div className="panel-heading">
            <div>
              <h3>Personal profile</h3>
              <p>Your details and workspace identity</p>
            </div>
          </div>
          <div className="settings-profile-preview">
            <Avatar
              size={58}
              style={{ background: "#dce7df", color: "#314b3c", fontSize: 18 }}
            >
              {initials(profile.name)}
            </Avatar>
            <div>
              <b>{profile.name}</b>
              <span>{profile.email}</span>
            </div>
            <Tag color="green">Demo user</Tag>
          </div>
          <Form
            form={form}
            layout="vertical"
            onFinish={(values) => {
              onSave(values as Profile);
              message.success("Profile updated in this browser.");
            }}
            requiredMark={false}
          >
            <Form.Item
              name="name"
              label="Full name"
              rules={[{ required: true }]}
            >
              <Input size="large" />
            </Form.Item>
            <Form.Item
              name="email"
              label="Email address"
              rules={[{ required: true, type: "email" }]}
            >
              <Input size="large" />
            </Form.Item>
            <Form.Item
              name="company"
              label="Company / workspace"
              rules={[{ required: true }]}
            >
              <Input size="large" />
            </Form.Item>
            <Button htmlType="submit" className="button-dark">
              Save changes
            </Button>
          </Form>
        </section>
        <section className="panel-card settings-card">
          <div className="panel-heading">
            <div>
              <h3>Workspace preferences</h3>
              <p>Product settings for this demo environment</p>
            </div>
          </div>
          <div className="settings-option">
            <div>
              <b>Currency</b>
              <span>Default currency for opportunity values</span>
            </div>
            <Select
              defaultValue="USD — US Dollar"
              options={[
                { value: "USD — US Dollar", label: "USD — US Dollar" },
                { value: "GBP — British Pound", label: "GBP — British Pound" },
                { value: "EUR — Euro", label: "EUR — Euro" },
              ]}
            />
          </div>
          <div className="settings-option">
            <div>
              <b>Week starts on</b>
              <span>Used in task planning and reporting</span>
            </div>
            <Select
              defaultValue="Monday"
              options={[
                { value: "Monday", label: "Monday" },
                { value: "Sunday", label: "Sunday" },
              ]}
            />
          </div>
          <div className="settings-option">
            <div>
              <b>Email notifications</b>
              <span>Notification preferences are simulated</span>
            </div>
            <Checkbox defaultChecked />
          </div>
          <div className="settings-option">
            <div>
              <b>Compact tables</b>
              <span>Reduce row spacing in lead lists</span>
            </div>
            <Checkbox />
          </div>
          <div className="settings-notice">
            <LockOutlined />
            <span>
              Northstar is currently running as a frontend demo. Authentication,
              preferences, and records are stored locally and are not sent to a
              server.
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}

function LeadModal({
  open,
  onCancel,
  onCreate,
}: {
  open: boolean;
  onCancel: () => void;
  onCreate: (lead: Lead) => void;
}) {
  const [form] = Form.useForm();
  return (
    <Modal
      open={open}
      onCancel={onCancel}
      title={
        <div className="modal-title">
          <span>NEW OPPORTUNITY</span>
          <h3>Add a lead</h3>
          <p>
            Capture the details and give this relationship a clear next step.
          </p>
        </div>
      }
      footer={null}
      width={570}
      destroyOnClose
      className="northstar-modal"
    >
      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        initialValues={{
          status: "New",
          source: "Website",
          assignedAgent: agents[0],
          value: 500000,
        }}
        onFinish={(values) => {
          const now = new Date().toISOString();
          onCreate({
            ...values,
            phone: values.phone || "Not provided",
            id: `ld-${Date.now()}`,
            createdAt: now,
            lastActivity: now,
          } as Lead);
          form.resetFields();
        }}
      >
        <div className="modal-form-grid">
          <Form.Item
            name="name"
            label="Full name"
            rules={[{ required: true, message: "Enter a name" }]}
          >
            <Input placeholder="e.g. Jordan Lee" />
          </Form.Item>
          <Form.Item
            name="company"
            label="Company"
            rules={[{ required: true, message: "Enter a company" }]}
          >
            <Input placeholder="Company name" />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input placeholder="jordan@company.com" />
          </Form.Item>
          <Form.Item name="phone" label="Phone">
            <Input placeholder="+1 (555) 000-0000" />
          </Form.Item>
          <Form.Item
            name="value"
            label="Estimated value"
            rules={[{ required: true }]}
          >
            <InputNumber<number>
              min={0}
              className="full-width"
              formatter={(value) => (value ? `$ ${value}` : "")}
              parser={(value) => Number(value?.replace(/\$\s?|(,*)/g, ""))}
            />
          </Form.Item>
          <Form.Item name="source" label="Lead source">
            <Select
              options={[
                "Website",
                "Referral",
                "LinkedIn",
                "Property portal",
                "Open house",
                "Instagram",
              ].map((v) => ({ value: v, label: v }))}
            />
          </Form.Item>
          <Form.Item name="status" label="Stage">
            <Select
              options={statusOrder.map((v) => ({ value: v, label: v }))}
            />
          </Form.Item>
          <Form.Item name="assignedAgent" label="Assigned owner">
            <Select options={agents.map((v) => ({ value: v, label: v }))} />
          </Form.Item>
        </div>
        <Form.Item name="notes" label="Notes">
          <Input.TextArea
            rows={3}
            placeholder="Add useful context, preferences, or a next step..."
          />
        </Form.Item>
        <div className="modal-footer">
          <Button onClick={onCancel} className="button-subtle">
            Cancel
          </Button>
          <Button htmlType="submit" className="button-dark">
            Create lead <ArrowRightOutlined />
          </Button>
        </div>
      </Form>
    </Modal>
  );
}

function TaskModal({
  open,
  onCancel,
  onCreate,
  leads,
}: {
  open: boolean;
  onCancel: () => void;
  onCreate: (task: TaskItem) => void;
  leads: Lead[];
}) {
  const [form] = Form.useForm();
  return (
    <Modal
      open={open}
      onCancel={onCancel}
      title={
        <div className="modal-title">
          <span>STAY IN MOTION</span>
          <h3>Create a task</h3>
          <p>Give the next step a clear owner and due date.</p>
        </div>
      }
      footer={null}
      width={500}
      destroyOnClose
      className="northstar-modal"
    >
      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        initialValues={{ priority: "Medium", due: undefined }}
        onFinish={(values) => {
          onCreate({
            id: `ts-${Date.now()}`,
            title: values.title,
            due:
              values.due?.format("YYYY-MM-DD") ||
              new Date().toISOString().slice(0, 10),
            lead: values.lead || "General follow-up",
            priority: values.priority,
            done: false,
          });
          form.resetFields();
        }}
      >
        <Form.Item
          name="title"
          label="Task title"
          rules={[{ required: true, message: "Enter a task title" }]}
        >
          <Input placeholder="What needs to happen next?" />
        </Form.Item>
        <Form.Item name="lead" label="Related lead">
          <Select
            allowClear
            showSearch
            optionFilterProp="label"
            placeholder="Select a lead (optional)"
            options={leads.map((lead) => ({
              value: lead.name,
              label: lead.name,
            }))}
          />
        </Form.Item>
        <div className="modal-form-grid">
          <Form.Item name="due" label="Due date">
            <DatePicker className="full-width" />
          </Form.Item>
          <Form.Item name="priority" label="Priority">
            <Select
              options={["High", "Medium", "Low"].map((v) => ({
                value: v,
                label: v,
              }))}
            />
          </Form.Item>
        </div>
        <div className="modal-footer">
          <Button onClick={onCancel} className="button-subtle">
            Cancel
          </Button>
          <Button htmlType="submit" className="button-dark">
            Add task <ArrowRightOutlined />
          </Button>
        </div>
      </Form>
    </Modal>
  );
}

function Workspace({
  profile,
  onLogout,
  onProfileChange,
}: {
  profile: Profile;
  onLogout: () => void;
  onProfileChange: (profile: Profile) => void;
}) {
  const [activeView, setActiveView] = useState<View>("overview");
  const [leads, setLeads] = useState<Lead[]>(() =>
    safeRead(STORAGE_KEYS.leads, data),
  );
  const [tasks, setTasks] = useState<TaskItem[]>(() =>
    safeRead(STORAGE_KEYS.tasks, initialTasks),
  );
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");
  const [leadInitialQuery, setLeadInitialQuery] = useState("");
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.leads, JSON.stringify(leads));
  }, [leads]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks));
  }, [tasks]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  }, [profile]);
  const updateStatus = (id: string, status: LeadStatus) => {
    setLeads((current) =>
      current.map((lead) =>
        lead.id === id
          ? { ...lead, status, lastActivity: new Date().toISOString() }
          : lead,
      ),
    );
    messageApi.success(`Opportunity moved to ${status}.`);
  };
  const createLead = (lead: Lead) => {
    setLeads((current) => [lead, ...current]);
    setLeadModalOpen(false);
    messageApi.success("Lead added to your workspace.");
    setActiveView("leads");
  };
  const deleteLead = (id: string) =>
    Modal.confirm({
      title: "Delete this lead?",
      content: "This removes the record from your local demo workspace.",
      okText: "Delete lead",
      okButtonProps: { danger: true },
      onOk: () => {
        setLeads((current) => current.filter((lead) => lead.id !== id));
        messageApi.success("Lead deleted.");
      },
    });
  const toggleTask = (id: string) =>
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  const addTask = (task: TaskItem) => {
    setTasks((current) => [task, ...current]);
    setTaskModalOpen(false);
    messageApi.success("Task added to your list.");
    setActiveView("tasks");
  };
  const deleteTask = (id: string) =>
    setTasks((current) => current.filter((task) => task.id !== id));
  const saveProfile = (next: Profile) => {
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(next));
    onProfileChange(next);
  };
  const searchResults = globalSearch.trim()
    ? leads
        .filter((lead) =>
          [lead.name, lead.company, lead.email].some((v) =>
            v.toLowerCase().includes(globalSearch.toLowerCase()),
          ),
        )
        .slice(0, 5)
    : [];
  const titles: Record<View, string> = {
    overview: "Overview",
    leads: "Leads",
    pipeline: "Pipeline",
    tasks: "Tasks",
    reports: "Reports",
    settings: "Settings",
  };
  return (
    <div className="workspace-shell">
      {contextHolder}
      <AppSidebar
        active={activeView}
        onNavigate={setActiveView}
        profile={profile}
        onLogout={onLogout}
      />
      <main className="workspace-main">
        <header className="workspace-topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <span>/</span>
            <b>{titles[activeView]}</b>
          </div>
          <div className="topbar-actions">
            <div className="global-search-wrap">
              <SearchOutlined />
              <Input
                bordered={false}
                placeholder="Search leads, companies..."
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                onPressEnter={() => {
                  setLeadInitialQuery(globalSearch);
                  setActiveView("leads");
                  setGlobalSearch("");
                }}
              />
              <kbd>⌘ K</kbd>
              {globalSearch && (
                <div className="global-search-results">
                  {searchResults.length ? (
                    searchResults.map((lead) => (
                      <button
                        key={lead.id}
                        onClick={() => {
                          setLeadInitialQuery(globalSearch);
                          setActiveView("leads");
                          setGlobalSearch("");
                        }}
                      >
                        <Avatar size={28}>{initials(lead.name)}</Avatar>
                        <span>
                          <b>{lead.name}</b>
                          <small>{lead.company}</small>
                        </span>
                        <StatusPill status={lead.status} />
                      </button>
                    ))
                  ) : (
                    <span className="no-search-results">
                      No matching leads found
                    </span>
                  )}
                  <button
                    className="search-see-all"
                    onClick={() => {
                      setLeadInitialQuery(globalSearch);
                      setActiveView("leads");
                      setGlobalSearch("");
                    }}
                  >
                    See all leads <ArrowRightOutlined />
                  </button>
                </div>
              )}
            </div>
            <div className="topbar-divider" />
            <Dropdown
              open={noticeOpen}
              onOpenChange={setNoticeOpen}
              trigger={["click"]}
              dropdownRender={() => (
                <div className="notification-popover">
                  <div>
                    <b>Notifications</b>
                    <span>Recent workspace updates</span>
                  </div>
                  <div className="notification-entry">
                    <span>
                      <CheckCircleFilled />
                    </span>
                    <div>
                      <b>Elena’s proposal is ready</b>
                      <small>Updated 2 hours ago</small>
                    </div>
                  </div>
                  <div className="notification-entry">
                    <span>
                      <CalendarOutlined />
                    </span>
                    <div>
                      <b>You have 2 tasks due today</b>
                      <small>Start with your highest priority</small>
                    </div>
                  </div>
                  <button onClick={() => setNoticeOpen(false)}>Close</button>
                </div>
              )}
            >
              <button className="topbar-icon-button notification-button">
                <BellOutlined />
                <i />
              </button>
            </Dropdown>
            <div className="topbar-divider" />
            <Dropdown
              menu={{
                items: [
                  {
                    key: "settings",
                    label: "Settings",
                    icon: <SettingOutlined />,
                    onClick: () => setActiveView("settings"),
                  },
                  { type: "divider" },
                  {
                    key: "logout",
                    label: "Sign out",
                    icon: <LogoutOutlined />,
                    onClick: onLogout,
                  },
                ],
              }}
              trigger={["click"]}
            >
              <button className="topbar-user">
                <Avatar
                  size={34}
                  style={{ background: "#dce7df", color: "#314b3c" }}
                >
                  {initials(profile.name)}
                </Avatar>
                <span>{firstName(profile.name)}</span>
                <span className="chevron-down">⌄</span>
              </button>
            </Dropdown>
          </div>
        </header>
        {activeView === "overview" && (
          <OverviewView
            leads={leads}
            tasks={tasks}
            profile={profile}
            onNavigate={setActiveView}
            onUpdateStatus={updateStatus}
            onCreateLead={() => setLeadModalOpen(true)}
          />
        )}
        {activeView === "leads" && (
          <LeadsView
            leads={leads}
            onCreate={() => setLeadModalOpen(true)}
            onUpdateStatus={updateStatus}
            onDelete={deleteLead}
            initialQuery={leadInitialQuery}
          />
        )}
        {activeView === "pipeline" && (
          <PipelineView leads={leads} onUpdateStatus={updateStatus} />
        )}
        {activeView === "tasks" && (
          <TasksView
            tasks={tasks}
            onToggle={toggleTask}
            onAdd={() => setTaskModalOpen(true)}
            onDelete={deleteTask}
          />
        )}
        {activeView === "reports" && <ReportsView leads={leads} />}
        {activeView === "settings" && (
          <SettingsView profile={profile} onSave={saveProfile} />
        )}
        <footer className="workspace-footer">
          <span>
            Northstar CRM <i /> Demo workspace
          </span>
          <span>All changes are saved locally in this browser.</span>
        </footer>
      </main>
      <LeadModal
        open={leadModalOpen}
        onCancel={() => setLeadModalOpen(false)}
        onCreate={createLead}
      />
      <TaskModal
        open={taskModalOpen}
        onCancel={() => setTaskModalOpen(false)}
        onCreate={addTask}
        leads={leads}
      />
    </div>
  );
}

const App: React.FC = () => {
  const [profile, setProfile] = useState<Profile>(() =>
    safeRead(STORAGE_KEYS.profile, {
      name: "Sarah Jenkins",
      email: "demo@northstar.app",
      company: "Northstar Realty Group",
    }),
  );
  const [authenticated, setAuthenticated] = useState(
    () => localStorage.getItem(STORAGE_KEYS.session) === "active",
  );
  const [authMode, setAuthMode] = useState<AuthMode>("signin");
  const [showAuth, setShowAuth] = useState(false);
  const authenticate = (nextProfile: Profile) => {
    setProfile(nextProfile);
    setAuthenticated(true);
    setShowAuth(false);
  };
  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.session);
    setAuthenticated(false);
    setShowAuth(false);
    setAuthMode("signin");
  };
  if (authenticated)
    return (
      <Workspace
        profile={profile}
        onLogout={logout}
        onProfileChange={setProfile}
      />
    );
  if (showAuth)
    return (
      <AuthScreen
        mode={authMode}
        onModeChange={setAuthMode}
        onAuthenticated={authenticate}
        onBack={() => setShowAuth(false)}
      />
    );
  return (
    <MarketingSite
      onAuth={(mode) => {
        setAuthMode(mode);
        setShowAuth(true);
      }}
    />
  );
};

export default App;
