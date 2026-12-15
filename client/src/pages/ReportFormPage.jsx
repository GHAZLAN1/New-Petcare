import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createReport, updateReport, fetchReport, clearCurrent, clearReportError } from '../store/reportsSlice';

const empty = {
  reportType: '', petName: '', petType: 'Cat', petAge: '', dateSeen: '',
  location: '', description: '', contactPhone: '', contactByPhone: true,
};

// CREATE (/reports/new) and UPDATE (/reports/:id/edit) share this one form.
// Required controls on this page: TextBox, Dropdown, Radio, Checkbox, Date-picker, Button.
export default function ReportFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { current, status, error, fieldErrors } = useSelector((s) => s.reports);
  const [form, setForm] = useState(empty);
  const [petImage, setPetImage] = useState(null);

  // Load the report when editing; reset when creating
  useEffect(() => {
    dispatch(clearReportError());
    dispatch(clearCurrent());
    setForm(empty);
    setPetImage(null);
    if (isEdit) dispatch(fetchReport(id));
  }, [dispatch, id, isEdit]);

  // Fill the form once the report arrives
  useEffect(() => {
    if (isEdit && current && current._id === id) {
      setForm({
        reportType: current.reportType,
        petName: current.petName,
        petType: current.petType,
        petAge: current.petAge ?? '',
        dateSeen: current.dateSeen.slice(0, 10), // yyyy-mm-dd for the date input
        location: current.location,
        description: current.description,
        contactPhone: current.contactPhone,
        contactByPhone: current.contactByPhone,
      });
    }
  }, [current, id, isEdit]);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(form).forEach((key) => data.append(key, form[key]));
    if (petImage) data.append('petImage', petImage);
    const action = isEdit ? updateReport({ id, data }) : createReport(data);
    const result = await dispatch(action);
    if (result.meta.requestStatus === 'fulfilled') navigate('/my-reports');
  };

  const err = (name) => fieldErrors[name] && <span className="field-error">{fieldErrors[name]}</span>;
  const cls = (name) => (fieldErrors[name] ? 'invalid' : '');
  const today = new Date().toISOString().slice(0, 10);

  return (
    <section>
      <h1 className="page-title">{isEdit ? 'Edit Pet Report' : 'Submit Pet Report'}</h1>
      <p className="page-sub">Help us and provide as much detail as possible.</p>

      <form className="card report-form" onSubmit={onSubmit} noValidate>
        {error && <div className="alert full" role="alert">{error}</div>}

        <div className="field">
          <label htmlFor="reportType">Report Type</label>
          <select id="reportType" name="reportType" value={form.reportType} onChange={onChange} className={cls('reportType')}>
            <option value="">Select report type</option>
            <option value="Lost">Lost Pet</option>
            <option value="Found">Found Pet</option>
          </select>
          {err('reportType')}
        </div>

        <div className="field">
          <label htmlFor="petName">Pet Name</label>
          <input id="petName" name="petName" placeholder="Enter pet name" value={form.petName} onChange={onChange} className={cls('petName')} />
          {err('petName')}
        </div>

        <fieldset className="field">
          <legend>Pet Type</legend>
          <div className="radio-row">
            {['Cat', 'Dog', 'Other'].map((t) => (
              <label key={t} className="inline">
                <input type="radio" name="petType" value={t} checked={form.petType === t} onChange={onChange} /> {t}
              </label>
            ))}
          </div>
          {err('petType')}
        </fieldset>

        <div className="field">
          <label htmlFor="petAge">Pet Age (years, optional)</label>
          <input id="petAge" name="petAge" type="number" min="0" max="40" placeholder="e.g. 3" value={form.petAge} onChange={onChange} className={cls('petAge')} />
          {err('petAge')}
        </div>

        <div className="field">
          <label htmlFor="dateSeen">Date Last seen/Found</label>
          <input id="dateSeen" name="dateSeen" type="date" max={today} value={form.dateSeen} onChange={onChange} className={cls('dateSeen')} />
          {err('dateSeen')}
        </div>

        <div className="field">
          <label htmlFor="location">Location</label>
          <input id="location" name="location" placeholder="Enter location" value={form.location} onChange={onChange} className={cls('location')} />
          {err('location')}
        </div>

        <div className="field full">
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" rows="3" placeholder="Describe the pet" value={form.description} onChange={onChange} className={cls('description')} />
          {err('description')}
        </div>

        <div className="field">
          <label htmlFor="contactPhone">Phone Number</label>
          <input id="contactPhone" name="contactPhone" inputMode="numeric" placeholder="Enter phone number" value={form.contactPhone} onChange={onChange} className={cls('contactPhone')} />
          {err('contactPhone')}
        </div>

        <div className="field">
          <label htmlFor="petImage">Pet Image (optional)</label>
          <input id="petImage" name="petImage" type="file" accept="image/*" onChange={(e) => setPetImage(e.target.files[0])} />
          {isEdit && current?.photoUrl && !petImage && <p className="muted">Current image will be kept if you do not choose a new one.</p>}
          {petImage && <p className="muted">Selected: {petImage.name}</p>}
        </div>

        <label className="inline full">
          <input type="checkbox" name="contactByPhone" checked={form.contactByPhone} onChange={onChange} /> People can contact me by phone
        </label>

        <div className="form-actions full">
          <Link to="/my-reports" className="btn btn-outline">Cancel</Link>
          <button className="btn btn-primary" disabled={status === 'loading'}>
            {status === 'loading' ? 'Saving…' : isEdit ? 'Save changes' : 'Submit report'}
          </button>
        </div>
      </form>
    </section>
  );
}
