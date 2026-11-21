import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchReports } from '../store/reportsSlice';
import ReportCard from '../components/ReportCard';

// READ: lists all reports, with All / Lost / Found filter and navbar search (?search=)
export default function LostFound() {
  const dispatch = useDispatch();
  const [params] = useSearchParams();
  const search = params.get('search') || '';
  const [type, setType] = useState('');
  const { items, status, error } = useSelector((s) => s.reports);

  useEffect(() => { dispatch(fetchReports({ type, search })); }, [dispatch, type, search]);

  return (
    <section>
      <h1 className="page-title">Lost &amp; Found Pets</h1>
      <p className="page-sub">Search for lost or found pets, or report a pet you’ve found or lost.</p>

      <div className="toolbar">
        <div className="pills">
          {[['', 'All'], ['Lost', 'Lost'], ['Found', 'Found']].map(([value, label]) => (
            <button key={label} className={`pill ${type === value ? 'active' : ''}`} onClick={() => setType(value)}>{label}</button>
          ))}
        </div>
        <Link to="/reports/new" className="btn btn-primary">+ Submit a report</Link>
      </div>

      {search && <p className="muted">Showing results for “{search}”</p>}
      {status === 'loading' && <p className="muted">Loading reports…</p>}
      {error && <div className="alert" role="alert">{error}</div>}
      {status !== 'loading' && !error && items.length === 0 && <p className="empty">No reports match. Try another search or submit a report.</p>}

      <div className="grid">{items.map((r) => <ReportCard key={r._id} report={r} />)}</div>
    </section>
  );
}
