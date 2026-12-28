

import './StudentDashboard.css';

function StudentDashboard() {
  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2 className="brand">🌿 Calmify</h2>

        <p className="menu-title">MENU</p>

        <nav>
          <a className="active" href="#dashboard">🏠 Dashboard</a>
          <a href="#profile">👤 My Profile</a>
          <a href="#request">📝 Counselling Request</a>
          <a href="#requests">📋 My Requests</a>
          <a href="#messages">💬 Messages</a>
          <a href="#notifications">🔔 Notifications</a>
        </nav>

        <div className="sidebar-bottom">
          <p>Take care of yourself 🌱</p>
          <button className="logout-btn">Logout</button>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <h2>Student Dashboard</h2>
            <p>Your safe space, your journey.</p>
          </div>
          <div className="profile-icon">S</div>
        </header>

        <section className="welcome-card">
          <div>
            <p>WELCOME BACK!</p>
            <h1>Hello, Student! 🌿</h1>
            <span>
              Your wellbeing matters.
              We are here to support you.
            </span>
          </div>
          <div className="welcome-icon">🌱</div>
        </section>

        <h2 className="section-heading">Your Overview</h2>

        <section className="stats-grid">
          <div className="stat-card">
            <span>📝</span>
            <h3>My Requests</h3>
            <h2>0</h2>
            <p>Total requests</p>
          </div>

          <div className="stat-card">
            <span>📅</span>
            <h3>Appointments</h3>
            <h2>0</h2>
            <p>Upcoming sessions</p>
          </div>

          <div className="stat-card">
            <span>💬</span>
            <h3>Messages</h3>
            <h2>0</h2>
            <p>New messages</p>
          </div>
        </section>

        <h2 className="section-heading">Quick Actions</h2>

        <section className="actions-grid">
          <div className="action-card">
            <span>🌿</span>
            <h3>Request Counselling</h3>
            <p>Share your concerns with a counsellor.</p>
            <button>Get Started →</button>
          </div>

          <div className="action-card">
            <span>📋</span>
            <h3>Track My Requests</h3>
            <p>Check the status of your requests.</p>
            <button>View Requests →</button>
          </div>
        </section>

        <footer className="dashboard-footer">
          © 2026 Calmify. Your wellbeing matters.
        </footer>

      </main>
    </div>
  );
}

export default StudentDashboard;
