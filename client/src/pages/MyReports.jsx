import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyReports, deleteReport } from '../store/reportsSlice';
import ReportCard from '../components/ReportCard';

// READ (own reports) + entry points for UPDATE (Edit) and DELETE
export default function MyReports() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s) => s.auth.user);
  const { mine, status, error } = useSelector((s) => s.reports);

  useEffect(() => { dispatch(fetchMyReports()); }, [dispatch]);

  const handleDelete = (report) => {
    if (window.confirm(`Delete the report for ${report.petName}? This cannot be undone.`)) {
      dispatch(deleteReport(report._id));
    }
  };

  return (
    <section>
      <h1 className="page-title">Hello, {user.fullName.split(' ')[0]}</h1>
      <p className="page-sub">You have {mine.length} {mine.length === 1 ? 'report' : 'reports'}.</p>

      <div className="toolbar">
        <h2 className="section-title">My Reports</h2>
        <Link to="/reports/new" className="btn btn-primary">+ Create a report</Link>
      </div>

      {status === 'loading' && <p className="muted">Loading your reports…</p>}
      {error && <div className="alert" role="alert">{error}</div>}
      {status !== 'loading' && mine.length === 0 && <p className="empty">You haven’t submitted any reports yet. Create your first one.</p>}

      <div className="grid">
        {mine.map((r) => (
          <ReportCard key={r._id} report={r} onEdit={() => navigate(`/reports/${r._id}/edit`)} onDelete={handleDelete} />
        ))}
      </div>
    </section>
  );
}
