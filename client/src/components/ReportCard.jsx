// Shows one report. Pass onEdit / onDelete to show the owner's action buttons.
export default function ReportCard({ report, onEdit, onDelete }) {
  const when = report.daysAgo === 0 ? 'Today' : report.daysAgo === 1 ? '1 day ago' : `${report.daysAgo} days ago`;
  const isLost = report.reportType === 'Lost';

  return (
    <article className="card report-card">
      <div className="report-photo">
        {report.photoUrl
          ? <img src={report.photoUrl} alt={report.petName} />
          : <div className="photo-placeholder" aria-hidden="true">{report.petType === 'Dog' ? '🐶' : report.petType === 'Cat' ? '🐱' : '🐾'}</div>}
        <span className={`badge ${isLost ? 'badge-lost' : 'badge-found'}`}>{report.reportType}</span>
      </div>
      <div className="report-body">
        <h3>{report.petName}</h3>
        <p className="muted">{report.petType}{report.petAge !== undefined && report.petAge !== null ? `, ${report.petAge} yr` : ''}</p>
        <p className="muted">{report.location} · {when}</p>
        <p className="report-desc">{report.description}</p>
        <span className="chip">{report.contactPhone}</span>
        {(onEdit || onDelete) && (
          <div className="card-actions">
            {onEdit && <button className="btn btn-outline btn-sm" onClick={() => onEdit(report)}>Edit</button>}
            {onDelete && <button className="btn btn-danger btn-sm" onClick={() => onDelete(report)}>Delete</button>}
          </div>
        )}
      </div>
    </article>
  );
}
