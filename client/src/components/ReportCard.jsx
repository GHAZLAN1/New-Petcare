
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ReportCard({ report, onEdit, onDelete }) {
  const when =
    report.daysAgo === 0
      ? 'Today'
      : report.daysAgo === 1
        ? '1 day ago'
        : `${report.daysAgo} days ago`;

  const isLost = report.reportType === 'Lost';

  const hasCoordinates =
    report.latitude !== undefined &&
    report.latitude !== null &&
    report.longitude !== undefined &&
    report.longitude !== null &&
    report.latitude !== '' &&
    report.longitude !== '';

  const mapUrl = hasCoordinates
    ? `https://www.google.com/maps?q=${report.latitude},${report.longitude}`
    : null;

  // Build the correct image URL
  const imagePath = report.photoUrl;

  const imageUrl = imagePath
    ? imagePath.startsWith('http')
      ? imagePath
      : `${API}/${imagePath.replace(/^\/+/, '')}`
    : null;

  return (
    <article className="card report-card">
      <div className="report-photo">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={report.petName}
            onError={(e) => {
              console.error('Failed to load report image:', imageUrl);
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          <div className="photo-placeholder" aria-hidden="true">
            {report.petType === 'Dog'
              ? '🐶'
              : report.petType === 'Cat'
                ? '🐱'
                : '🐾'}
          </div>
        )}

        <span className={`badge ${isLost ? 'badge-lost' : 'badge-found'}`}>
          {report.reportType}
        </span>
      </div>

      <div className="report-body">
        <h3>{report.petName}</h3>

        <p className="muted">
          {report.petType}
          {report.petAge !== undefined &&
            report.petAge !== null &&
            `, ${report.petAge} yr`}
        </p>

        <p className="muted">
          📍 {report.location} · {when}
        </p>

        {mapUrl && (
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="report-location-link"
          >
            View Location on Google Maps ↗
          </a>
        )}

        <p className="report-desc">{report.description}</p>

        {report.contactByPhone === true && (
  <span className="chip">{report.contactPhone}</span>
)}

        {(onEdit || onDelete) && (
          <div className="card-actions">
            {onEdit && (
              <button
                className="btn btn-outline btn-sm"
                onClick={() => onEdit(report)}
              >
                Edit
              </button>
            )}

            {onDelete && (
              <button
                className="btn btn-danger btn-sm"
                onClick={() => onDelete(report)}
              >
                Delete
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
