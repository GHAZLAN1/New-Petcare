
import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  createReport,
  updateReport,
  fetchReport,
  clearCurrent,
  clearReportError
} from '../store/reportsSlice';

const empty = {
  reportType: '',
  petName: '',
  petType: 'Cat',
  petAge: '',
  dateSeen: '',
  location: '',
  latitude: '',
  longitude: '',
  description: '',
  contactPhone: '',
  contactByPhone: true,
};

export default function ReportFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { current, status, error, fieldErrors } = useSelector(
    (s) => s.reports
  );

  const [form, setForm] = useState(empty);
  const [petImage, setPetImage] = useState(null);
  const [locationStatus, setLocationStatus] = useState('');

  // Load the report when editing; reset when creating
  useEffect(() => {
    dispatch(clearReportError());
    dispatch(clearCurrent());

    setForm(empty);
    setPetImage(null);
    setLocationStatus('');

    if (isEdit) {
      dispatch(fetchReport(id));
    }
  }, [dispatch, id, isEdit]);

  // Fill the form once the report arrives
  useEffect(() => {
    if (isEdit && current && current._id === id) {
      setForm({
        reportType: current.reportType,
        petName: current.petName,
        petType: current.petType,
        petAge: current.petAge ?? '',
        dateSeen: current.dateSeen.slice(0, 10),
        location: current.location,
        latitude: current.latitude ?? '',
        longitude: current.longitude ?? '',
        description: current.description,
        contactPhone: current.contactPhone,
        contactByPhone: current.contactByPhone,
      });
    }
  }, [current, id, isEdit]);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  // Get the user's current GPS location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus(
        'Your browser does not support location sharing.'
      );
      return;
    }

    setLocationStatus('Getting your location...');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setForm((prev) => ({
          ...prev,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }));

        setLocationStatus(
          'Your current location has been added successfully.'
        );
      },
      (error) => {
        let message = 'Unable to get your location.';

        if (error.code === error.PERMISSION_DENIED) {
          message =
            'Location permission was denied. Please allow location access in your browser.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          message = 'Your current location is unavailable.';
        } else if (error.code === error.TIMEOUT) {
          message = 'Location request timed out. Please try again.';
        }

        setLocationStatus(message);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.keys(form).forEach((key) => {
      data.append(key, form[key]);
    });

    if (petImage) {
      data.append('petImage', petImage);
    }

    const action = isEdit
      ? updateReport({ id, data })
      : createReport(data);

    const result = await dispatch(action);

    if (result.meta.requestStatus === 'fulfilled') {
      navigate('/my-reports');
    }
  };

  const err = (name) =>
    fieldErrors[name] && (
      <span className="field-error">{fieldErrors[name]}</span>
    );

  const cls = (name) =>
    fieldErrors[name] ? 'invalid' : '';

  const today = new Date().toISOString().slice(0, 10);

  return (
    <section>
      <h1 className="page-title">
        {isEdit ? 'Edit Pet Report' : 'Submit Pet Report'}
      </h1>

      <p className="page-sub">
        Help us and provide as much detail as possible.
      </p>

      <form
        className="card report-form"
        onSubmit={onSubmit}
        noValidate
      >
        {error && (
          <div className="alert full" role="alert">
            {error}
          </div>
        )}

        <div className="field">
          <label htmlFor="reportType">Report Type</label>

          <select
            id="reportType"
            name="reportType"
            value={form.reportType}
            onChange={onChange}
            className={cls('reportType')}
          >
            <option value="">Select report type</option>
            <option value="Lost">Lost Pet</option>
            <option value="Found">Found Pet</option>
          </select>

          {err('reportType')}
        </div>

        <div className="field">
          <label htmlFor="petName">Pet Name</label>

          <input
            id="petName"
            name="petName"
            placeholder="Enter pet name"
            value={form.petName}
            onChange={onChange}
            className={cls('petName')}
          />

          {err('petName')}
        </div>

        <fieldset className="field">
          <legend>Pet Type</legend>

          <div className="radio-row">
            {['Cat', 'Dog', 'Other'].map((t) => (
              <label key={t} className="inline">
                <input
                  type="radio"
                  name="petType"
                  value={t}
                  checked={form.petType === t}
                  onChange={onChange}
                />
                {t}
              </label>
            ))}
          </div>

          {err('petType')}
        </fieldset>

        <div className="field">
          <label htmlFor="petAge">
            Pet Age (years, optional)
          </label>

          <input
            id="petAge"
            name="petAge"
            type="number"
            min="0"
            max="40"
            placeholder="e.g. 3"
            value={form.petAge}
            onChange={onChange}
            className={cls('petAge')}
          />

          {err('petAge')}
        </div>

        <div className="field">
          <label htmlFor="dateSeen">
            Date Last seen/Found
          </label>

          <input
            id="dateSeen"
            name="dateSeen"
            type="date"
            max={today}
            value={form.dateSeen}
            onChange={onChange}
            className={cls('dateSeen')}
          />

          {err('dateSeen')}
        </div>

        {/* Location and GPS sharing */}
        <div className="field">
          <label htmlFor="location">Location</label>

          <input
            id="location"
            name="location"
            placeholder="Enter location where pet was lost/found"
            value={form.location}
            onChange={onChange}
            className={cls('location')}
          />

          {err('location')}

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={getCurrentLocation}
            style={{ marginTop: '10px' }}
          >
            📍 Use My Current Location
          </button>

          {locationStatus && (
            <p
              className="muted"
              role="status"
              style={{ marginTop: '8px' }}
            >
              {locationStatus}
            </p>
          )}

          {form.latitude !== '' &&
            form.longitude !== '' && (
              <p className="muted">
                Coordinates:{' '}
                {Number(form.latitude).toFixed(5)},{' '}
                {Number(form.longitude).toFixed(5)}
              </p>
            )}
        </div>

        <div className="field full">
          <label htmlFor="description">Description</label>

          <textarea
            id="description"
            name="description"
            rows="3"
            placeholder="Describe the pet"
            value={form.description}
            onChange={onChange}
            className={cls('description')}
          />

          {err('description')}
        </div>

        <div className="field">
          <label htmlFor="contactPhone">Phone Number</label>

          <input
            id="contactPhone"
            name="contactPhone"
            inputMode="numeric"
            placeholder="Enter phone number"
            value={form.contactPhone}
            onChange={onChange}
            className={cls('contactPhone')}
          />

          {err('contactPhone')}
        </div>

        <div className="field">
          <label htmlFor="petImage">Pet Image (optional)</label>

          <input
            id="petImage"
            name="petImage"
            type="file"
            accept="image/*"
            onChange={(e) =>
              setPetImage(e.target.files[0])
            }
          />

          {isEdit && current?.photoUrl && !petImage && (
            <p className="muted">
              Current image will be kept if you do not choose a new one.
            </p>
          )}

          {petImage && (
            <p className="muted">
              Selected: {petImage.name}
            </p>
          )}
        </div>

        <label className="inline full">
          <input
            type="checkbox"
            name="contactByPhone"
            checked={form.contactByPhone}
            onChange={onChange}
          />
          People can contact me by phone
        </label>

        <div className="form-actions full">
          <Link to="/my-reports" className="btn btn-outline">
            Cancel
          </Link>

          <button
            className="btn btn-primary"
            disabled={status === 'loading'}
          >
            {status === 'loading'
              ? 'Saving…'
              : isEdit
                ? 'Save changes'
                : 'Submit report'}
          </button>
        </div>
      </form>
    </section>
  );
}
