import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchReports } from '../store/reportsSlice';
import ReportCard from '../components/ReportCard';

export default function LostFound() {
  const dispatch = useDispatch();
  const [params] = useSearchParams();
  const search = params.get('search') || '';
  const [type, setType] = useState('');

  // NEW: Location search
  const [locationSearch, setLocationSearch] = useState('');

  const { items, status, error } = useSelector((s) => s.reports);

  useEffect(() => {
    dispatch(fetchReports({ type, search }));
  }, [dispatch, type, search]);

  // NEW: Filter reports by location
  const filteredItems = items.filter((r) =>
    (r.location || '').toLowerCase().includes(
      locationSearch.toLowerCase().trim()
    )
  );

  return (
    <section>
      <h1 className="page-title">Lost &amp; Found Pets</h1>
      <p className="page-sub">
        Search for lost or found pets, or report a pet you’ve found or lost.
      </p>

      {/* NEW: Location search box */}
      <input
        type="text"
        placeholder="Search by location (e.g. Muscat)"
        value={locationSearch}
        onChange={(e) => setLocationSearch(e.target.value)}
        style={{
          padding: '12px',
          width: '100%',
          marginBottom: '20px',
          border: '1px solid #ccc',
          borderRadius: '8px'
        }}
      />

      <div className="toolbar">
        <div className="pills">
          {[['', 'All'], ['Lost', 'Lost'], ['Found', 'Found']].map(([value, label]) => (
            <button
              key={label}
              className={`pill ${type === value ? 'active' : ''}`}
              onClick={() => setType(value)}
            >
              {label}
            </button>
          ))}
        </div>

        <Link to="/reports/new" className="btn btn-primary">
          + Submit a report
        </Link>
      </div>

      {search && <p className="muted">Showing results for “{search}”</p>}

      {status === 'loading' && <p className="muted">Loading reports…</p>}

      {error && <div className="alert" role="alert">{error}</div>}

      {status !== 'loading' && !error && filteredItems.length === 0 && (
        <p className="empty">No reports match your search.</p>
      )}

      <div className="grid">
        {filteredItems.map((r) => (
          <ReportCard key={r._id} report={r} />
        ))}
      </div>
    </section>
  );
}