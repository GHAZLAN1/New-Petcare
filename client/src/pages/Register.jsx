import { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RegistrationValidation } from '../validations/RegistrationValidation';
import { register, resetStatus } from '../store/authSlice';

export default function Register() {
  const { isLoading, isError, message } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  // Remove any old error message when the page opens
  useEffect(() => { dispatch(resetStatus()); }, [dispatch]);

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

        <Formik initialValues={{ fullName: '', email: '', password: '' }} validationSchema={RegistrationValidation} onSubmit={handleRegister}>
          {({ errors, touched }) => (
            <Form noValidate>
              {isError && <div className="alert" role="alert">{message}</div>}

              <div className="field">
                <label htmlFor="fullName">Full Name</label>
                <Field id="fullName" name="fullName" type="text" placeholder="Enter your full name" className={errors.fullName && touched.fullName ? 'invalid' : ''} />
                <ErrorMessage name="fullName" component="span" className="field-error" />
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <Field id="email" name="email" type="email" placeholder="Enter your Email" className={errors.email && touched.email ? 'invalid' : ''} />
                <ErrorMessage name="email" component="span" className="field-error" />
              </div>

              <div className="field">
                <label htmlFor="password">Password</label>
                <div className="password-wrap">
                  <Field id="password" name="password" type={show ? 'text' : 'password'} placeholder="Password" className={errors.password && touched.password ? 'invalid' : ''} />
                  <button type="button" className="toggle" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
                </div>
                <ErrorMessage name="password" component="span" className="field-error" />
              </div>

              <button type="submit" className="btn btn-primary btn-block" disabled={isLoading}>
                {isLoading ? 'Creating account…' : 'Sign up'}
              </button>
            </Form>
          )}
        </Formik>

        <p className="auth-switch">Already have an account? <Link to="/login">Login</Link></p>
      </div>
      <aside className="auth-side"><img src="/images/DogCat.png" alt="Pets" /><h2>Caring for pets builds a kinder world!</h2></aside>
    </section>
  );
}
