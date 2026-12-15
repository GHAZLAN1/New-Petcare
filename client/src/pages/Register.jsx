
import { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RegistrationValidation } from '../validations/RegistrationValidation';
import { register, resetStatus } from '../store/authSlice';

const locations = [
  'Muscat',
  'Dhofar',
  'Musandam',
  'Al Buraimi',
  'Ad Dakhiliyah',
  'Ad Dhahirah',
  'Al Batinah North',
  'Al Batinah South',
  'Ash Sharqiyah North',
  'Ash Sharqiyah South',
  'Al Wusta'
];

export default function Register() {
  const { isLoading, isError, message } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    dispatch(resetStatus());
  }, [dispatch]);

  const handleRegister = async (values, { resetForm }) => {
    dispatch(resetStatus());

    const result = await dispatch(register(values));

    if (register.fulfilled.match(result)) {
      resetForm();
      navigate('/login', { replace: true });
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-form">
        <h1>Create Your Account</h1>
        <p>Join PetCare today</p>

        <Formik
          initialValues={{
            firstName: '',
            lastName: '',
            phoneNumber: '',
            email: '',
            location: '',
            password: '',
            confirmPassword: ''
          }}
          validationSchema={RegistrationValidation}
          onSubmit={handleRegister}
        >
          {({ errors, touched }) => (
            <Form noValidate>
              {isError && (
                <div className="alert" role="alert">
                  {message}
                </div>
              )}

              <div className="field">
                <label htmlFor="firstName">First Name</label>
                <Field
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="Enter your first name"
                  className={errors.firstName && touched.firstName ? 'invalid' : ''}
                />
                <ErrorMessage
                  name="firstName"
                  component="span"
                  className="field-error"
                />
              </div>

              <div className="field">
                <label htmlFor="lastName">Last Name</label>
                <Field
                  id="lastName"
                  name="lastName"
                  type="text"
                  placeholder="Enter your last name"
                  className={errors.lastName && touched.lastName ? 'invalid' : ''}
                />
                <ErrorMessage
                  name="lastName"
                  component="span"
                  className="field-error"
                />
              </div>

              <div className="field">
                <label htmlFor="phoneNumber">Phone Number</label>
                <Field
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  placeholder="Enter your phone number"
                  className={errors.phoneNumber && touched.phoneNumber ? 'invalid' : ''}
                />
                <ErrorMessage
                  name="phoneNumber"
                  component="span"
                  className="field-error"
                />
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <Field
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  className={errors.email && touched.email ? 'invalid' : ''}
                />
                <ErrorMessage
                  name="email"
                  component="span"
                  className="field-error"
                />
              </div>

              <div className="field">
                <label htmlFor="location">Governorate</label>
                <Field
                  as="select"
                  id="location"
                  name="location"
                  className={errors.location && touched.location ? 'invalid' : ''}
                >
                  <option value="">Select your governorate</option>
                  {locations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  name="location"
                  component="span"
                  className="field-error"
                />
              </div>

              <div className="field">
                <label htmlFor="password">Password</label>
                <div className="password-wrap">
                  <Field
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a password"
                    className={errors.password && touched.password ? 'invalid' : ''}
                  />
                  <button
                    type="button"
                    className="toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                <ErrorMessage
                  name="password"
                  component="span"
                  className="field-error"
                />
              </div>

              <div className="field">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="password-wrap">
                  <Field
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm your password"
                    className={
                      errors.confirmPassword && touched.confirmPassword
                        ? 'invalid'
                        : ''
                    }
                  />
                  <button
                    type="button"
                    className="toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                <ErrorMessage
                  name="confirmPassword"
                  component="span"
                  className="field-error"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-block"
                disabled={isLoading}
              >
                {isLoading ? 'Creating account…' : 'Sign up'}
              </button>
            </Form>
          )}
        </Formik>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>

      <aside className="auth-side">
        <img src="/images/DogCat.png" alt="Pets" />
        <h2>Caring for pets builds a kinder world!</h2>
      </aside>
    </section>
  );
}
