
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { api } from '../api/api';

export default function AdminDashboard() {
  const token = useSelector((state) => state.auth.token);

  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    api('/admin/dashboard', { token })
      .then((data) => {
        if (active) setDashboard(data);
      })
      .catch((err) => {
        if (active) {
          setError(err.message || 'Unable to load dashboard information.');
        }
      });

    return () => {
      active = false;
    };
  }, [token]);

  const stats = dashboard?.stats || {
    totalUsers: 0,
    totalReports: 0,
    lostPets: 0,
    foundPets: 0,
  };

  const recentReports = dashboard?.recentReports || [];

  return (
    <section className="dashboard-layout admin-dashboard">

      {/* Sidebar */}
      <aside className="dashboard-sidebar card">

        <div className="dashboard-brand">
          <span className="dashboard-brand-icon">🐾</span>
          <h2>PetCare <span>Admin</span></h2>
        </div>

        <div className="dashboard-profile">
          <span className="dashboard-avatar">👤</span>
          <div>
            <strong>Administrator</strong>
            <p>System Manager</p>
          </div>
        </div>

        <p className="dashboard-menu-label">MAIN MENU</p>

        <nav className="dashboard-menu">
          <Link className="dashboard-side-link active" to="/admin">
            <span>▦</span> Overview
          </Link>

          <Link className="dashboard-side-link" to="/lost-found">
            <span>🐾</span> Pet Reports
          </Link>

          <Link className="dashboard-side-link" to="/find-clinics">
            <span>🏥</span> Find Clinics
          </Link>
        </nav>

        <div className="dashboard-sidebar-bottom">
          <span>💚</span>
          <p>
            Thank you for helping make Oman a safer place for pets.
          </p>
        </div>

      </aside>

      {/* Main Content */}
      <div className="dashboard-content">

        <div className="dashboard-page-heading">
          <div>
            <p className="dashboard-eyebrow">ADMIN DASHBOARD</p>
            <h1>Welcome, Administrator!</h1>
            <p>Here's what's happening in your PetCare community.</p>
          </div>

          <div className="dashboard-heading-icon">🐾</div>
        </div>

        {error && (
          <div className="alert" role="alert">
            {error}
          </div>
        )}

        {/* Statistics */}
        <div className="dashboard-stats admin-stats">

          <article className="dashboard-stat card">
            <span className="dashboard-stat-icon users-icon">👥</span>
            <div>
              <p>Total Users</p>
              <strong>{dashboard ? stats.totalUsers : '—'}</strong>
              <span>Registered accounts</span>
            </div>
          </article>

          <article className="dashboard-stat card">
            <span className="dashboard-stat-icon reports-icon">🐾</span>
            <div>
              <p>Pet Reports</p>
              <strong>{dashboard ? stats.totalReports : '—'}</strong>
              <span>Community reports</span>
            </div>
          </article>

          <article className="dashboard-stat card">
            <span className="dashboard-stat-icon lost-icon">🔴</span>
            <div>
              <p>Lost Pets</p>
              <strong>{dashboard ? stats.lostPets : '—'}</strong>
              <span>Reported lost</span>
            </div>
          </article>

          <article className="dashboard-stat card">
            <span className="dashboard-stat-icon found-icon">🟢</span>
            <div>
              <p>Found Pets</p>
              <strong>{dashboard ? stats.foundPets : '—'}</strong>
              <span>Reported found</span>
            </div>
          </article>

        </div>

        {/* Recent Reports and Quick Access */}
        <div className="dashboard-panels">

          <div className="dashboard-section card">

            <div className="dashboard-section-heading">
              <div>
                <h2>Recent Reports</h2>
                <p>Latest reports submitted by pet owners.</p>
              </div>

              <Link to="/lost-found">View all</Link>
            </div>

            {!dashboard && !error && (
              <p className="muted">Loading dashboard...</p>
            )}

            {dashboard && recentReports.length === 0 && (
              <div className="dashboard-empty">
                <span>🐾</span>
                <p>There are no reports yet.</p>
              </div>
            )}

            {recentReports.map((report) => (
              <div className="dashboard-report-row" key={report._id}>

                {/* Actual uploaded pet image */}
                <div className="dashboard-report-pet-image">
                  {report.photoUrl ? (
                    <img
                      src={report.photoUrl}
                      alt={report.petName}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}

                  <span
                    className="dashboard-report-image-fallback"
                    style={{ display: report.photoUrl ? 'none' : 'flex' }}
                  >
                    🐾
                  </span>
                </div>

                <div className="dashboard-report-info">
                  <strong>{report.petName}</strong>
                  <p>{report.petType} · {report.location}</p>
                  <span>{report.ownerName || 'Pet owner'}</span>
                </div>

                <span
                  className={`dashboard-report-type ${
                    report.reportType === 'Lost' ? 'lost' : 'found'
                  }`}
                >
                  {report.reportType}
                </span>

              </div>
            ))}

          </div>

          {/* Quick Access */}
          <div className="dashboard-section dashboard-quick-actions card">

            <h2>Quick Access</h2>
            <p>Useful sections for managing PetCare.</p>

            <Link className="dashboard-action-link" to="/lost-found">
              <span>🐾</span>
              <div>
                <strong>Pet Reports</strong>
                <small>Browse community reports</small>
              </div>
              <b>›</b>
            </Link>

            <Link className="dashboard-action-link" to="/find-clinics">
              <span>🏥</span>
              <div>
                <strong>Find Clinics</strong>
                <small>Explore veterinary clinics</small>
              </div>
              <b>›</b>
            </Link>

            <div className="dashboard-admin-note">
              <span>💡</span>
              <p>
                Keep an eye on new reports to help the PetCare community.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
