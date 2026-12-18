
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyReports } from '../store/reportsSlice';

export default function UserDashboard() {
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);

  const { mine, status, error } = useSelector(
    (state) => state.reports
  );

  useEffect(() => {
    dispatch(fetchMyReports());
  }, [dispatch]);

  const recentReports = mine.slice(0, 3);

  return (
    <section className="dashboard-layout user-dashboard">

      {/* Sidebar */}
      <aside className="dashboard-sidebar card">

        <div className="dashboard-brand">
          <span className="dashboard-brand-icon">🐾</span>
          <h2>PetCare <span>Owner</span></h2>
        </div>

        <div className="dashboard-profile">
          <span className="dashboard-avatar">👤</span>
          <div>
            <strong>{user?.firstName || 'Pet Owner'}</strong>
            <p>Pet Owner</p>
          </div>
        </div>

        <p className="dashboard-menu-label">MAIN MENU</p>

        <nav className="dashboard-menu">

          <Link className="dashboard-side-link active" to="/dashboard">
            <span>▦</span> Overview
          </Link>

          <Link className="dashboard-side-link" to="/my-reports">
            <span>📋</span> My Reports
          </Link>

          <Link className="dashboard-side-link" to="/find-clinics">
            <span>🏥</span> Find Clinics
          </Link>

          <Link className="dashboard-side-link" to="/lost-found">
            <span>🔎</span> Lost &amp; Found
          </Link>

        </nav>

        <div className="dashboard-sidebar-bottom">
          <span>💚</span>
          <p>Every pet deserves a safe and loving home.</p>
        </div>

      </aside>

      {/* Main Content */}
      <div className="dashboard-content">

        <div className="dashboard-page-heading">
          <div>
            <p className="dashboard-eyebrow">USER DASHBOARD</p>

            <h1>
              Welcome, {user?.firstName || 'Pet Owner'}!
            </h1>

            <p>
              Manage your pet reports and keep your pets safe and healthy.
            </p>
          </div>

          <div className="dashboard-pet-decoration">
            <span>🐶</span>
            <span>♡</span>
            <span>🐱</span>
          </div>
        </div>

        {/* Statistics and Create Report */}
        <div className="user-dashboard-top">

          <div className="dashboard-stats user-stats">

            <article className="dashboard-stat card">
              <span className="dashboard-stat-icon reports-icon">🐾</span>
              <div>
                <p>My Reports</p>
                <strong>{mine.length}</strong>
                <span>Your submitted reports</span>
              </div>
            </article>

            <article className="dashboard-stat card">
              <span className="dashboard-stat-icon users-icon">🔎</span>
              <div>
                <p>Lost &amp; Found</p>
                <strong>
                  <Link to="/lost-found">Explore</Link>
                </strong>
                <span>Help reunite pets</span>
              </div>
            </article>

          </div>

          <Link
            to="/reports/new"
            className="btn btn-primary dashboard-create-btn"
          >
            + Create a Report
          </Link>

        </div>

        {/* Recent Reports and Quick Actions */}
        <div className="dashboard-panels">

          <div className="dashboard-section card">

            <div className="dashboard-section-heading">
              <div>
                <h2>Recent Reports</h2>
                <p>Your latest lost and found pet reports.</p>
              </div>

              <Link to="/my-reports">View all</Link>
            </div>

            {status === 'loading' && (
              <p className="muted">Loading your reports...</p>
            )}

            {error && (
              <div className="alert" role="alert">
                {error}
              </div>
            )}

            {status !== 'loading' && recentReports.length === 0 && (
              <div className="dashboard-empty">
                <span>🐾</span>
                <p>You have not submitted any reports yet.</p>

                <Link
                  to="/reports/new"
                  className="btn btn-outline btn-sm"
                >
                  Create your first report
                </Link>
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
                  <strong>
                    {report.reportType} {report.petType.toLowerCase()} report
                  </strong>

                  <p>{report.location}</p>

                  <span>{report.petName}</span>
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

          {/* Quick Actions */}
          <div className="dashboard-section dashboard-quick-actions card">

            <h2>Quick Actions</h2>
            <p>Find the PetCare services you need.</p>

            <Link className="dashboard-action-link" to="/reports/new">
              <span>➕</span>
              <div>
                <strong>Submit a Report</strong>
                <small>Report a lost or found pet</small>
              </div>
              <b>›</b>
            </Link>

            <Link className="dashboard-action-link" to="/find-clinics">
              <span>🏥</span>
              <div>
                <strong>Find Clinics</strong>
                <small>Locate nearby veterinary care</small>
              </div>
              <b>›</b>
            </Link>

            <Link className="dashboard-action-link" to="/lost-found">
              <span>🔎</span>
              <div>
                <strong>Explore Lost &amp; Found</strong>
                <small>Browse community reports</small>
              </div>
              <b>›</b>
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}
