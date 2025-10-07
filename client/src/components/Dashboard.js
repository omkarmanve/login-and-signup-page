import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="classic-dashboard">
      <header className="classic-dashboard-header">
        <div className="classic-header-content">
          <h1>Dashboard</h1>
          <div className="classic-user-info">
            <span className="classic-user-name">Welcome, {user?.name}</span>
            <button className="classic-logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="classic-dashboard-content">
        <aside className="classic-sidebar">
          <nav className="classic-sidebar-nav">
            <ul>
              <li className="classic-nav-item active">
                <span className="classic-nav-icon">📊</span>
                <span>Overview</span>
              </li>
              <li className="classic-nav-item">
                <span className="classic-nav-icon">👤</span>
                <span>Profile</span>
              </li>
              <li className="classic-nav-item">
                <span className="classic-nav-icon">⚙️</span>
                <span>Settings</span>
              </li>
              <li className="classic-nav-item">
                <span className="classic-nav-icon">📈</span>
                <span>Reports</span>
              </li>
              <li className="classic-nav-item">
                <span className="classic-nav-icon">🔒</span>
                <span>Security</span>
              </li>
            </ul>
          </nav>
        </aside>

        <main className="classic-main-content">
          <div className="classic-welcome-card glass-effect">
            <div className="classic-user-avatar">
              {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>
            <div className="classic-user-details">
              <h2>Welcome back, {user?.name}!</h2>
              <p>Email: {user?.email}</p>
              <p className="classic-user-role">Administrator</p>
            </div>
          </div>

          <div className="classic-stats-grid">
            <div className="classic-stat-card glass-effect">
              <div className="classic-stat-icon">📈</div>
              <div className="classic-stat-info">
                <h3>Monthly Visits</h3>
                <p className="classic-stat-number">24,568</p>
                <p className="classic-stat-change positive">+12.5%</p>
              </div>
            </div>

            <div className="classic-stat-card glass-effect">
              <div className="classic-stat-icon">👥</div>
              <div className="classic-stat-info">
                <h3>Active Users</h3>
                <p className="classic-stat-number">1,847</p>
                <p className="classic-stat-change positive">+5.2%</p>
              </div>
            </div>

          
           

            <div className="classic-stat-card glass-effect">
              <div className="classic-stat-icon">📊</div>
              <div className="classic-stat-info">
                <h3>Conversion Rate</h3>
                <p className="classic-stat-number">3.24%</p>
                <p className="classic-stat-change negative">-0.5%</p>
              </div>
            </div>
          </div>

          <div className="classic-activity-section glass-effect">
            <h3>Recent Activity</h3>
            <div className="classic-activity-list">
              <div className="classic-activity-item">
                <div className="classic-activity-icon">🔔</div>
                <div className="classic-activity-content">
                  <p><strong>System update</strong> completed successfully</p>
                  <span className="classic-activity-time">2 hours ago</span>
                </div>
              </div>
              <div className="classic-activity-item">
                <div className="classic-activity-icon">👤</div>
                <div className="classic-activity-content">
                  <p>New user <strong>John Doe</strong> registered</p>
                  <span className="classic-activity-time">5 hours ago</span>
                </div>
              </div>
              <div className="classic-activity-item">
                <div className="classic-activity-icon">📝</div>
                <div className="classic-activity-content">
                  <p>Report <strong>Q3 Summary</strong> generated</p>
                  <span className="classic-activity-time">Yesterday</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;