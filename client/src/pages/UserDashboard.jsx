import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyReports } from '../store/reportsSlice';

export default function UserDashboard() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const { mine, status, error } = useSelector((state) => state.reports);

  useEffect(() => {
    dispatch(fetchMyReports());
  }, [dispatch]);

  const recentReports = mine.slice(0, 3);

  return (
    <section className="dashboard-layout">
      <aside className="dashboard-sidebar card">
        <h2>My Dashboard</h2>
        <Link className="dashboard-side-link active" to="/dashboard">Overview</Link>
        <Link className="dashboard-side-link" to="/my-reports">My Reports</Link>
        <Link className="dashboard-side-link" to="/find-clinics">Find Clinics</Link>
        <Link className="dashboard-side-link" to="/lost-found">Lost &amp; Found</Link>
      </aside>

      <div className="dashboard-content">
        <div className="dashboard-welcome card">
          <div>
            <p className="dashboard-eyebrow">USER DASHBOARD</p>
            <h1>Welcome, {user?.firstName || 'Pet Owner'}!</h1>
            <p className="muted">Manage your pet reports and find helpful pet-care resources.</p>
          </div>
          <Link to="/reports/new" className="btn btn-primary">+ Create a Report</Link>
        </div>

        <div className="dashboard-stats">
          <article className="dashboard-stat card">
            <span className="dashboard-stat-icon">🐾</span>
            <div>
              <p className="muted">My Reports</p>
              <strong>{mine.length}</strong>
            </div>
          </article>
          <article className="dashboard-stat card">
            <span className="dashboard-stat-icon">🔎</span>
            <div>
              <p className="muted">Lost &amp; Found</p>
              <strong><Link to="/lost-found">Explore</Link></strong>
            </div>
          </article>
          <article className="dashboard-stat card">
            <span className="dashboard-stat-icon">🏥</span>
            <div>
              <p className="muted">Nearby Clinics</p>
              <strong><Link to="/find-clinics">Find Clinics</Link></strong>
            </div>
          </article>
        </div>

        <div className="dashboard-section card">
          <div className="dashboard-section-heading">
            <div>
              <h2>Recent Reports</h2>
              <p className="muted">Your latest lost and found pet reports.</p>
            </div>
            <Link to="/my-reports">View all reports</Link>
          </div>

          {status === 'loading' && <p className="muted">Loading your reports...</p>}
          {error && <div className="alert" role="alert">{error}</div>}
          {status !== 'loading' && recentReports.length === 0 && (
            <div className="dashboard-empty">
              <p>You have not submitted any reports yet.</p>
              <Link to="/reports/new" className="btn btn-outline btn-sm">Create your first report</Link>
            </div>
          )}

          {recentReports.map((report) => (
            <div className="dashboard-report-row" key={report._id}>
              <div>
                <strong>{report.petName}</strong>
                <p className="muted">{report.petType} · {report.location}</p>
              </div>
              <span className={`dashboard-report-type ${report.reportType === 'Lost' ? 'lost' : 'found'}`}>
                {report.reportType}
              </span>
              <Link to="/my-reports">View</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
