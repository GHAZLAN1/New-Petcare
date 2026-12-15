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
        if (active) setError(err.message || 'Unable to load dashboard information.');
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

  return (
    <section className="dashboard-layout">
      <aside className="dashboard-sidebar card">
        <h2>Admin Panel</h2>
        <Link className="dashboard-side-link active" to="/admin">Overview</Link>
        <Link className="dashboard-side-link" to="/lost-found">Pet Reports</Link>
        <Link className="dashboard-side-link" to="/find-clinics">Find Clinics</Link>
      </aside>

      <div className="dashboard-content">
        <div className="dashboard-welcome card">
          <div>
            <p className="dashboard-eyebrow">ADMIN DASHBOARD</p>
            <h1>Welcome, Administrator!</h1>
            <p className="muted">A quick overview of PetCare activity.</p>
          </div>
        </div>

        {error && <div className="alert" role="alert">{error}</div>}

        <div className="dashboard-stats admin-stats">
          <article className="dashboard-stat card">
            <span className="dashboard-stat-icon">👥</span>
            <div><p className="muted">Total Users</p><strong>{dashboard ? stats.totalUsers : '—'}</strong></div>
          </article>
          <article className="dashboard-stat card">
            <span className="dashboard-stat-icon">🐾</span>
            <div><p className="muted">Pet Reports</p><strong>{dashboard ? stats.totalReports : '—'}</strong></div>
          </article>
          <article className="dashboard-stat card">
            <span className="dashboard-stat-icon">🔴</span>
            <div><p className="muted">Lost Pets</p><strong>{dashboard ? stats.lostPets : '—'}</strong></div>
          </article>
          <article className="dashboard-stat card">
            <span className="dashboard-stat-icon">🟢</span>
            <div><p className="muted">Found Pets</p><strong>{dashboard ? stats.foundPets : '—'}</strong></div>
          </article>
        </div>

        <div className="dashboard-section card">
          <div className="dashboard-section-heading">
            <div>
              <h2>Recent Reports</h2>
              <p className="muted">The latest reports submitted by pet owners.</p>
            </div>
            <Link to="/lost-found">View all reports</Link>
          </div>

          {!dashboard && !error && <p className="muted">Loading dashboard...</p>}
          {dashboard?.recentReports?.length === 0 && <p className="muted">There are no reports yet.</p>}
          {dashboard?.recentReports?.map((report) => (
            <div className="dashboard-report-row" key={report._id}>
              <div>
                <strong>{report.petName}</strong>
                <p className="muted">{report.petType} · {report.location}</p>
              </div>
              <span className={`dashboard-report-type ${report.reportType === 'Lost' ? 'lost' : 'found'}`}>
                {report.reportType}
              </span>
              <span className="muted">{report.ownerName || 'Pet owner'}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
