
import { useState } from "react";
import "./App.css";

const navigation = [
  { section: "WORKSPACE", items: ["Overview", "Tasks", "Calendar"] },
  {
    section: "BUSINESS",
    items: [
      "Procurement",
      "Sales & Retail",
      "Inventory",
      "Finance",
      "Suppliers",
      "Customers",
    ],
  },
  {
    section: "OPERATIONS",
    items: ["Projects", "Printing", "Design", "Photography", "Documents"],
  },
  {
    section: "ADMINISTRATION",
    items: ["Employees", "Branches", "Reports", "Settings"],
  },
];

const activities = [
  {
    title: "Purchase order created",
    detail: "Procurement · PO-2026-014",
    time: "10 minutes ago",
    type: "PO",
  },
  {
    title: "New sales invoice",
    detail: "Sales & Retail · INV-2026-082",
    time: "35 minutes ago",
    type: "IN",
  },
  {
    title: "Project updated",
    detail: "Printing & Design · Branding project",
    time: "1 hour ago",
    type: "PR",
  },
  {
    title: "New supplier added",
    detail: "Procurement · Supplier records",
    time: "2 hours ago",
    type: "SU",
  },
];


function Brand() {
  return (
    <div className="sidebar-brand">
      <img src="/assets/joskith-logo.png" alt="Joskith Limited Logo" />
      <div>
        <div className="brand-name">
          JOSKITH<span>.4YU</span>
        </div>
        <div className="brand-caption">
          ONE STOP SHOP!
        </div>
      </div>
    </div>
  );
}


function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="login-page">
      <section className="login-panel">
        <div className="login-brand">
          <Brand />
        </div>

        <div className="login-content">
          <div className="welcome-label">WELCOME BACK</div>
          <h1>Sign in to your workspace.</h1>
          <p className="login-description">
            Access your business operations, teams and projects from one place.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onLogin();
            }}
          >
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="name@joskithg.co.ke.org"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="password-label">
              <label htmlFor="password">Password</label>
              <a href="#forgot-password">Forgot password?</a>
            </div>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <label className="remember-option">
              <input type="checkbox" />
              Remember me
            </label>

            <button className="primary-button login-button" type="submit">
              Sign in <span>→</span>
            </button>
          </form>

          <p className="login-help">
            Having trouble accessing your account? Contact your system administrator.
          </p>
        </div>

        <div className="login-footer">
          © 2026 Joskith Limited. All rights reserved.
        </div>
      </section>

      <section className="login-visual">
        <div className="visual-overlay">
          <div className="visual-top">ONE PLATFORM. ALL .4YU.</div>
          <div className="visual-message">
            <h2>JOSKITH.<br />Working together.</h2>
            <p>
              A central workspace for managing everything from procurement to retail to
              creative services and the fantastic people behind them.
            </p>
          </div>
          <div className="visual-bottom">
            <span>JOSKITH LIMITED</span>
            <span>KENYA</span>
          </div>
        </div>
      </section>
    </main>
  );
}


function Dashboard({ onLogout, onOpenBranch }) {
  const [activePage, setActivePage] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    { section: "WORKSPACE", items: [
      { name: "Overview", icon: "▦" },
      { name: "Users & Roles", icon: "♙" },
      { name: "Financial Overview", icon: "▤" },
      { name: "Reports", icon: "▥" },
    ]},
    { section: "CONTROL", items: [
      { name: "Approvals", icon: "✓" },
      { name: "Audit Log", icon: "◷" },
      { name: "Company Settings", icon: "⚙" },
    ]},
  ];

  const activities = [
    { title: "New employee account created", detail: "User management · Today, 09:42", status: "Completed" },
    { title: "Monthly financial report generated", detail: "Finance · Today, 08:15", status: "Completed" },
    { title: "Branch stock adjustment submitted", detail: "Operations · Yesterday", status: "Pending" },
    { title: "Company profile updated", detail: "Administration · Yesterday", status: "Completed" },
  ];

  const stats = [
    { label: "Total employees", value: "24", note: "Across all branches", icon: "♙", trend: "+2 this month" },
    { label: "Company revenue", value: "KES 2.84M", note: "Illustrative monthly figure", icon: "↗", trend: "+8.4%" },
    { label: "Outstanding payments", value: "KES 684K", note: "Illustrative balance", icon: "◷", trend: "Needs attention" },
    { label: "Pending approvals", value: "08", note: "Awaiting review", icon: "✓", trend: "Requires action" },
  ];

  const branches = [
    { name: "Main Shop", employees: 12, activity: "High", width: "85%" },
    { name: "Small Shop", employees: 5, activity: "Moderate", width: "55%" },
    { name: "Town Shop", employees: 7, activity: "High", width: "72%" },
  ];

  const pageDescriptions = {
    "Users & Roles": "Manage employee accounts, access levels and responsibilities across Joskith.",
    "Financial Overview": "Review company-wide financial performance, balances and financial activity.",
    "Reports": "Access consolidated reports covering branches, business units and company performance.",
    "Approvals": "Review requests and transactions that require management authorisation.",
    "Audit Log": "Review recorded system activity and changes made by authorised users.",
    "Company Settings": "Manage company information, system preferences and configuration.",
  };

  return (
    <div className="admin-layout">
      {sidebarOpen && (
        <div className="admin-sidebar-backdrop" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`admin-sidebar ${sidebarOpen ? "admin-sidebar-open" : ""}`}>
        <div className="admin-brand-area">
          <Brand />
        </div>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <span>Company Admin</span>
          </div>
          <span className="admin-online-dot" />
        </div>

        <nav className="admin-navigation">
          {navigation.map((group) => (
            <div className="admin-nav-group" key={group.section}>
              <p className="admin-nav-heading">{group.section}</p>
              {group.items.map((item) => (
                <button
                  key={item.name}
                  className={`admin-nav-link ${activePage === item.name ? "active" : ""}`}
                  onClick={() => {
                    setActivePage(item.name);
                    setSidebarOpen(false);
                  }}
                >
                  <span className="admin-nav-icon">{item.icon}</span>
                  {item.name}
                  {item.name === "Approvals" && <span className="admin-nav-count">8</span>}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-help-card">
            <span>Need assistance?</span>
            <p>Contact your system administrator for support.</p>
          </div>
          <button className="admin-logout" onClick={onLogout}>
            <span>↪</span> Sign out
          </button>
          <p className="admin-version">JOSKITH.4YU · VERSION 1.0</p>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button className="admin-menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
              ☰
            </button>
            <div>
              <div className="admin-breadcrumb">JOSKITH.4YU / ADMINISTRATION</div>
              <h1>{activePage}</h1>
            </div>
          </div>

          <div className="admin-topbar-actions">
            <button className="admin-module-switch" onClick={onOpenBranch}> 
              Branch Management →
              </button>
            <span className="admin-date">
              <span>◷</span> Company-wide view
            </span>
            <button className="admin-notification" aria-label="Notifications">♧<i /></button>
            <div className="admin-topbar-user">
              <div className="admin-avatar small">A</div>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <div className="admin-content">
          {activePage === "Overview" ? (
            <>
              <section className="admin-welcome">
                <div>
                  <p className="admin-eyebrow">ADMINISTRATION / COMPANY OVERVIEW</p>
                  <h2>Good morning, Administrator.</h2>
                  <p>Here's what's happening across Joskith today.</p>
                </div>
                <div className="admin-welcome-date">
                  <span>COMPANY STATUS</span>
                  <strong><i /> System overview</strong>
                </div>
              </section>

              <section className="admin-stat-grid">
                {stats.map((stat) => (
                  <article className="admin-stat-card" key={stat.label}>
                    <div className="admin-stat-top">
                      <span>{stat.label}</span>
                      <span className="admin-stat-icon">{stat.icon}</span>
                    </div>
                    <h3>{stat.value}</h3>
                    <div className="admin-stat-bottom">
                      <span>{stat.note}</span>
                      <span className="admin-stat-trend">{stat.trend}</span>
                    </div>
                  </article>
                ))}
              </section>

              <section className="admin-section-grid">
                <article className="admin-panel admin-branch-panel">
                  <div className="admin-panel-heading">
                    <div>
                      <h3>Branch overview</h3>
                      <p>Employee allocation across the three locations</p>
                    </div>
                    <button onClick={() => setActivePage("Reports")}>View reports ↗</button>
                  </div>

                  <div className="admin-branch-list">
                    {branches.map((branch) => (
                      <div className="admin-branch-row" key={branch.name}>
                        <div className="admin-branch-info">
                          <div className="admin-branch-icon">⌂</div>
                          <div>
                            <strong>{branch.name}</strong>
                            <span>{branch.employees} employees</span>
                          </div>
                        </div>
                        <div className="admin-branch-performance">
                          <div className="admin-progress">
                            <span style={{ width: branch.width }} />
                          </div>
                          <span>{branch.activity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="admin-demo-note">Illustrative activity indicators — not live branch data.</p>
                </article>

                <article className="admin-panel admin-approval-panel">
                  <div className="admin-panel-heading">
                    <div>
                      <h3>Management attention</h3>
                      <p>Items requiring administrative review</p>
                    </div>
                  </div>
                  <div className="admin-attention-item">
                    <span className="admin-attention-icon amber">!</span>
                    <div><strong>08 pending approvals</strong><span>Requests awaiting authorisation</span></div>
                  </div>
                  <div className="admin-attention-item">
                    <span className="admin-attention-icon blue">↗</span>
                    <div><strong>Financial review</strong><span>Review outstanding company balances</span></div>
                  </div>
                  <button className="admin-primary-button" onClick={() => setActivePage("Approvals")}>
                    Review approvals →
                  </button>
                </article>
              </section>

              <section className="admin-panel admin-activity-panel">
                <div className="admin-panel-heading">
                  <div>
                    <h3>Recent system activity</h3>
                    <p>A summary of recent administrative events</p>
                  </div>
                  <button onClick={() => setActivePage("Audit Log")}>View audit log ↗</button>
                </div>
                <div className="admin-activity-list">
                  {activities.map((activity, index) => (
                    <div className="admin-activity-row" key={index}>
                      <div className="admin-activity-marker">{index + 1}</div>
                      <div className="admin-activity-description">
                        <strong>{activity.title}</strong>
                        <span>{activity.detail}</span>
                      </div>
                      <span className={`admin-activity-status ${activity.status === "Pending" ? "pending" : ""}`}>
                        {activity.status}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="admin-demo-note">Sample activity for interface development.</p>
              </section>

              <footer className="admin-footer">
                <span>© 2026 Joskith Limited</span>
                <span>JOSKITH.4YU · Administration</span>
              </footer>
            </>
          ) : (
            <section className="admin-placeholder">
              <div className="admin-placeholder-icon">▦</div>
              <p className="admin-eyebrow">ADMINISTRATION</p>
              <h2>{activePage}</h2>
              <p>{pageDescriptions[activePage]}</p>
              <div className="admin-placeholder-notice">
                <strong>Section ready for development</strong>
                <span>This is the navigation structure. We'll build the working tools and connect them to the database in the next stages.</span>
              </div>
              <button className="admin-primary-button" onClick={() => setActivePage("Overview")}>
                ← Back to overview
              </button>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}


function BranchDashboard({ onBackToAdmin, onLogout }) {
  const [branchName, setBranchName] = useState("Main Shop");
  const [activePage, setActivePage] = useState("Overview");

  const branchData = {
    "Joskith Main": {
      manager: "Branch Manager",
      employees: 12,
      sales: "KES 86,450",
      transactions: 34,
      stockAlerts: 5,
      openJobs: 12,
      services: ["Retail", "Procurement & Tenders", "Photography", "Design", "Printing & Branding", "Cyber Services"],
      performance: [45, 65, 52, 80, 68, 92, 74],
    },
    "Gateway Small Shop": {
      manager: "Branch Manager",
      employees: 5,
      sales: "KES 32,800",
      transactions: 19,
      stockAlerts: 3,
      openJobs: 6,
      services: ["Retail", "Printing & Branding"],
      performance: [35, 55, 48, 62, 50, 75, 68],
    },
    "Town Shop": {
      manager: "Branch Manager",
      employees: 7,
      sales: "KES 51,200",
      transactions: 26,
      stockAlerts: 4,
      openJobs: 9,
      services: ["Retail", "Photography", "Printing", "Procurement & Tenders"],
      performance: [40, 58, 70, 55, 82, 65, 90],
    },
  };

  const currentBranch = branchData[branchName];

  const transactions = [
    { ref: "POS-00482", customer: "Walk-in customer", service: "Retail", amount: "KES 8,500", status: "Completed" },
    { ref: "JOB-00129", customer: "Bright Academy", service: "Printing", amount: "KES 12,000", status: "In progress" },
    { ref: "POS-00481", customer: "Walk-in customer", service: "Retail", amount: "KES 3,200", status: "Completed" },
    { ref: "JOB-00128", customer: "James Mwangi", service: "Photography", amount: "KES 5,000", status: "Pending" },
  ];

  const alerts = [
  {
    title: "Low stock levels",
    detail: `${currentBranch?.stockAlerts ?? 0} products need attention`,
    type: "warning",
  },
  {
    title: "Pending service jobs",
    detail: `${currentBranch?.openJobs ?? 0} jobs currently open`,
    type: "info",
  },
  {
    title: "Staff attendance",
    detail: "Review today's attendance records",
    type: "warning",
  },
];

  const pageDescriptions = {
    "Staff": "View the employees assigned to this branch, attendance, schedules and daily responsibilities.",
    "Sales & POS": "Monitor branch sales, cashier activity, receipts, payments and daily till reconciliation.",
    "Inventory": "Monitor branch stock levels, goods received, stock adjustments and low-stock products.",
    "Service Operations": "Track printing, photography, design, cyber and procurement work handled at this branch.",
    "Stock Transfers": "Review incoming and outgoing stock transfers between Joskith branches.",
    "Branch Reports": "Review sales, stock movement, staff activity and operational performance for this branch.",
  };

  return (
    <div className="branch-layout">
      <aside className="branch-sidebar">
        <div className="branch-brand">
          <Brand />
        </div>

        <div className="branch-role-card">
          <div className="branch-role-avatar">BM</div>
          <div>
            <strong>Branch Manager</strong>
            <span>Branch operations</span>
          </div>
        </div>

        <div className="branch-current-location">
          <span>YOUR LOCATION</span>
          <strong>{branchName}</strong>
          <small>Branch workspace</small>
        </div>

        <nav className="branch-navigation">
          <p className="branch-nav-heading">BRANCH WORKSPACE</p>

          {[
            { name: "Overview", icon: "▦" },
            { name: "Staff", icon: "♙" },
            { name: "Sales & POS", icon: "▤" },
            { name: "Inventory", icon: "▣" },
            { name: "Service Operations", icon: "⚙" },
            { name: "Stock Transfers", icon: "⇄" },
            { name: "Branch Reports", icon: "▥" },
          ].map((item) => (
            <button
              key={item.name}
              className={`branch-nav-link ${activePage === item.name ? "active" : ""}`}
              onClick={() => setActivePage(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="branch-sidebar-bottom">
          <button className="branch-back-admin" onClick={onBackToAdmin}>
            ← Administration
          </button>
          <button className="branch-logout" onClick={onLogout}>
            ↪ Sign out
          </button>
          <p>JOSKITH.4YU · BRANCH MANAGEMENT</p>
        </div>
      </aside>

      <main className="branch-main">
        <header className="branch-topbar">
          <div>
            <div className="branch-breadcrumb">JOSKITH.4YU / BRANCH MANAGEMENT</div>
            <h1>{activePage}</h1>
          </div>

          <div className="branch-topbar-actions">
            <label className="branch-selector-label" htmlFor="branch-select">
              ACTIVE BRANCH
            </label>
            <select
              id="branch-select"
              className="branch-selector"
              value={branchName}
              onChange={(event) => {
                setBranchName(event.target.value);
                setActivePage("Overview");
              }}
            >
              <option>Joskith Main</option>
              <option>Gateway Small Shop</option>
              <option>Town Shop</option>
            </select>
            <div className="branch-user-avatar">BM</div>
          </div>
        </header>

        <div className="branch-content">
          {activePage === "Overview" ? (
            <>
              <section className="branch-welcome">
                <div>
                  <p className="branch-eyebrow">BRANCH MANAGEMENT / DAILY OVERVIEW</p>
                  <h2>Welcome to {branchName}.</h2>
                  <p>Here's the operational picture of your branch today.</p>
                </div>
                <div className="branch-status">
                  <i />
                  Branch workspace
                </div>
              </section>

              <section className="branch-stat-grid">
                <article className="branch-stat-card">
                  <div><span>Today's sales</span><b>↗</b></div>
                  <h3>{currentBranch.sales}</h3>
                  <p>Illustrative daily sales</p>
                </article>
                <article className="branch-stat-card">
                  <div><span>Transactions</span><b>▤</b></div>
                  <h3>{currentBranch.transactions}</h3>
                  <p>Sales recorded today</p>
                </article>
                <article className="branch-stat-card">
                  <div><span>Employees</span><b>♙</b></div>
                  <h3>{currentBranch.employees}</h3>
                  <p>Assigned to this branch</p>
                </article>
                <article className="branch-stat-card">
                  <div><span>Open service jobs</span><b>◷</b></div>
                  <h3>{currentBranch.openJobs}</h3>
                  <p>Jobs requiring attention</p>
                </article>
              </section>

              <section className="branch-main-grid">
                <article className="branch-panel branch-performance-panel">
                  <div className="branch-panel-heading">
                    <div>
                      <h3>Sales activity</h3>
                      <p>Illustrative activity across the last seven days</p>
                    </div>
                    <span className="branch-period">LAST 7 DAYS</span>
                  </div>

                  <div className="branch-chart">
                    {currentBranch.performance.map((height, index) => (
                      <div className="branch-chart-column" key={index}>
                        <div className="branch-chart-bar-area">
                          <span style={{ height: `${height}%` }} />
                        </div>
                        <small>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}</small>
                      </div>
                    ))}
                  </div>
                  <p className="branch-demo-note">Sample chart values. Live sales data will be connected later.</p>
                </article>

                <article className="branch-panel branch-alert-panel">
                  <div className="branch-panel-heading">
                    <div>
                      <h3>Branch attention</h3>
                      <p>Items to review today</p>
                    </div>
                    <span className="branch-alert-count">{alerts.length}</span>
                  </div>

                  {alerts.map((alert) => (
                    <div className="branch-alert-item" key={alert.title}>
                      <span className={`branch-alert-symbol ${alert.type}`}>
                        {alert.type === "warning" ? "!" : "i"}
                      </span>
                      <div>
                        <strong>{alert.title}</strong>
                        <span>{alert.detail}</span>
                      </div>
                    </div>
                  ))}
                </article>
              </section>

              <section className="branch-panel branch-services-panel">
                <div className="branch-panel-heading">
                  <div>
                    <h3>Services available at this branch</h3>
                    <p>Operational areas assigned to {branchName}</p>
                  </div>
                  <button onClick={() => setActivePage("Service Operations")}>Manage operations →</button>
                </div>

                <div className="branch-service-list">
                  {currentBranch.services.map((service) => (
                    <div className="branch-service-chip" key={service}>
                      <span>✓</span>
                      {service}
                    </div>
                  ))}
                </div>
              </section>

              <section className="branch-panel branch-transactions-panel">
                <div className="branch-panel-heading">
                  <div>
                    <h3>Recent branch activity</h3>
                    <p>Illustrative transactions and service jobs</p>
                  </div>
                  <button onClick={() => setActivePage("Sales & POS")}>View all activity →</button>
                </div>

                <div className="branch-table-wrap">
                  <table className="branch-table">
                    <thead>
                      <tr>
                        <th>REFERENCE</th>
                        <th>CUSTOMER</th>
                        <th>SERVICE</th>
                        <th>AMOUNT</th>
                        <th>STATUS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map((transaction) => (
                        <tr key={transaction.ref}>
                          <td>{transaction.ref}</td>
                          <td>{transaction.customer}</td>
                          <td>{transaction.service}</td>
                          <td>{transaction.amount}</td>
                          <td>
                            <span className={`branch-transaction-status ${transaction.status === "Completed" ? "done" : transaction.status === "Pending" ? "waiting" : "working"}`}>
                              {transaction.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <footer className="branch-footer">
                <span>© 2026 Joskith Limited</span>
                <span>JOSKITH.4YU · {branchName}</span>
              </footer>
            </>
          ) : (
            <section className="branch-placeholder">
              <div className="branch-placeholder-icon">▦</div>
              <p className="branch-eyebrow">BRANCH WORKSPACE / {branchName.toUpperCase()}</p>
              <h2>{activePage}</h2>
              <p>{pageDescriptions[activePage]}</p>
              <div className="branch-placeholder-notice">
                <strong>Section ready for development</strong>
                <span>We'll build the working tools for this section and connect them to the shared company records.</span>
              </div>
              <button className="branch-primary-button" onClick={() => setActivePage("Overview")}>
                ← Back to branch overview
              </button>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}


export default function App() {
  const [signedIn, setSignedIn] = useState(false);
  const [activeModule, setActiveModule] = useState("admin");

  if (!signedIn) {
    return <Login onLogin={() => setSignedIn(true)} />;
  }

  if (activeModule === "branch") {
    return (
      <BranchDashboard
        onBackToAdmin={() => setActiveModule("admin")}
        onLogout={() => {
          setSignedIn(false);
          setActiveModule("admin");
        }}
      />
    );
  }

  return (
    <Dashboard
      onLogout={() => {
        setSignedIn(false);
        setActiveModule("admin");
      }}
      onOpenBranch={() => setActiveModule("branch")}
    />
  );
}
