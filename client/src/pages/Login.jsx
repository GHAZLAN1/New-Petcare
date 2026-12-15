import { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LoginValidation } from '../validations/LoginValidation';
import { login, resetStatus } from '../store/authSlice';

export default function Login() {
  const { isLoading, isError, message, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  useEffect(() => { dispatch(resetStatus()); }, [dispatch]);

  const handleLogin = async (values, { resetForm }) => {
    dispatch(resetStatus());
    const result = await dispatch(login(values));
    if (login.fulfilled.match(result)) {
      resetForm();
      const loggedInUser = result.payload.user;
      navigate(loggedInUser.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-form">
        <h1>Welcome Back</h1>
        <p>Sign in to your account</p>

        <Formik initialValues={{ email: '', password: '' }} validationSchema={LoginValidation} onSubmit={handleLogin}>
          {({ errors, touched }) => (
            <Form noValidate>
              {isError && <div className="alert" role="alert">{message}</div>}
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
                {isLoading ? 'Logging in…' : 'Login'}
              </button>
            </Form>
          )}
        </Formik>
        <p className="auth-switch">Don’t have an account? <Link to="/register">Register</Link></p>
      </div>
      <aside className="auth-side"><img src="/images/DogCat.png" alt="Pets" /><h2>Caring for pets builds a kinder world!</h2></aside>
    </section>
  );
}
