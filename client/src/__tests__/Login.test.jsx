import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, useLocation } from 'react-router-dom';
import axios from 'axios';
 
import Login from '../pages/Login';
import authReducer from '../store/authSlice';
 
vi.mock('axios', () => ({
  default: {
    post: vi.fn(),
  },
}));
 
function LocationDisplay() {
  const location = useLocation();
  return <div data-testid="current-route">{location.pathname}</div>;
}
 
function renderLogin() {
  const store = configureStore({
    reducer: {
      auth: authReducer,
    },
    preloadedState: {
      auth: {
        user: null,
        token: null,
        isLoading: false,
        isSuccess: false,
        isError: false,
        message: '',
      },
    },
  });
 
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/login']}>
        <Login />
        <LocationDisplay />
      </MemoryRouter>
    </Provider>
  );
}
 
describe('Login Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });
 
  it('displays the login form', () => {
    renderLogin();
 
    expect(screen.getByRole('heading', { name: 'Welcome Back' })).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument();
  });
 
  it('shows validation errors when fields are empty', async () => {
    renderLogin();
 
    fireEvent.click(screen.getByRole('button', { name: 'Login' }));
 
    expect(await screen.findByText('Email is required..')).toBeInTheDocument();
    expect(await screen.findByText('Enter Password..')).toBeInTheDocument();
 
    expect(axios.post).not.toHaveBeenCalled();
  });
 
  it('shows an error for an invalid email address', async () => {
    renderLogin();
 
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'invalid-email' },
    });
 
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'password123' },
    });
 
    fireEvent.click(screen.getByRole('button', { name: 'Login' }));
 
    expect(await screen.findByText('Enter valid email..')).toBeInTheDocument();
    expect(axios.post).not.toHaveBeenCalled();
  });
 
  it('shows and hides the password', () => {
    renderLogin();
 
    const passwordInput = screen.getByLabelText('Password');
 
    expect(passwordInput).toHaveAttribute('type', 'password');
 
    fireEvent.click(screen.getByRole('button', { name: 'Show' }));
 
    expect(passwordInput).toHaveAttribute('type', 'text');
 
    fireEvent.click(screen.getByRole('button', { name: 'Hide' }));
 
    expect(passwordInput).toHaveAttribute('type', 'password');
  });
 
  it('redirects a user to the user dashboard after successful login', async () => {
    axios.post.mockResolvedValue({
      data: {
        user: { role: 'user' },
        token: 'test-token',
        message: 'Login successful',
      },
    });
 
    renderLogin();
 
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'user@example.com' },
    });
 
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'password123' },
    });
 
    fireEvent.click(screen.getByRole('button', { name: 'Login' }));
 
    await waitFor(() => {
      expect(screen.getByTestId('current-route')).toHaveTextContent('/dashboard');
    });
 
    expect(axios.post).toHaveBeenCalledWith('/api/auth/login', {
      email: 'user@example.com',
      password: 'password123',
    });
  });
 
  it('redirects an admin to the admin dashboard after successful login', async () => {
    axios.post.mockResolvedValue({
      data: {
        user: { role: 'admin' },
        token: 'admin-token',
        message: 'Login successful',
      },
    });
 
    renderLogin();
 
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'admin@example.com' },
    });
 
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'password123' },
    });
 
    fireEvent.click(screen.getByRole('button', { name: 'Login' }));
 
    await waitFor(() => {
      expect(screen.getByTestId('current-route')).toHaveTextContent('/admin');
    });
  });
 
  it('displays an error message when login fails', async () => {
    axios.post.mockRejectedValue({
      response: {
        data: {
          message: 'Invalid Credentials',
        },
      },
    });
 
    renderLogin();
 
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'wrong@example.com' },
    });
 
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'wrongpassword' },
    });
 
    fireEvent.click(screen.getByRole('button', { name: 'Login' }));
 
    expect(await screen.findByRole('alert')).toHaveTextContent('Invalid Credentials');
  });
});