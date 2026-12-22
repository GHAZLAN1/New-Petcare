
import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  render,
  screen,
  fireEvent,
} from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import axios from 'axios';

import ReportFormPage from './ReportFormPage';
import reportsReducer from '../store/reportsSlice';
import authReducer from '../store/authSlice';

vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}));

function renderReportForm() {
  const store = configureStore({
    reducer: {
      reports: reportsReducer,
      auth: authReducer,
    },
    preloadedState: {
      auth: {
        user: { _id: 'user123', role: 'user' },
        token: 'test-token',
        isLoading: false,
        isSuccess: false,
        isError: false,
        message: '',
      },
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/reports/new']}>
        <Routes>
          <Route
            path="/reports/new"
            element={<ReportFormPage />}
          />

          <Route
            path="/my-reports"
            element={<p>My Reports Page</p>}
          />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe('PetCare Report Form Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  // Test 1: Display the report form
  it('renders the report form and main fields', () => {
    renderReportForm();

    expect(
      screen.getByRole('heading', {
        name: 'Submit Pet Report',
      })
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/Pet Name/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/Location/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/Description/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/Phone Number/i)
    ).toBeInTheDocument();
  });

  // Test 2: Select Lost or Found
  it('allows selecting Lost or Found report type', () => {
    renderReportForm();

    fireEvent.change(
      screen.getByLabelText('Report Type'),
      {
        target: { value: 'Lost' },
      }
    );

    expect(
      screen.getByLabelText('Report Type').value
    ).toBe('Lost');
  });

  // Test 3: Select pet type
  it('allows selecting a pet type', () => {
    renderReportForm();

    fireEvent.click(
      screen.getByLabelText('Dog')
    );

    expect(
      screen.getByLabelText('Dog')
    ).toBeChecked();
  });

  // Test 4: Select pet image
  it('shows the selected image filename', () => {
    renderReportForm();

    const file = new File(
      ['pet image'],
      'fluffy.jpg',
      { type: 'image/jpeg' }
    );

    fireEvent.change(
      screen.getByLabelText(/Pet Image/i),
      {
        target: { files: [file] },
      }
    );

    expect(
      screen.getByText(/Selected: fluffy.jpg/i)
    ).toBeInTheDocument();
  });

  // Test 5: Successfully get current location
  it('gets the current location successfully', async () => {
    const originalGeolocation = navigator.geolocation;

    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: {
        getCurrentPosition: vi.fn((success) => {
          success({
            coords: {
              latitude: 23.5880,
              longitude: 58.3829,
            },
          });
        }),
      },
    });

    renderReportForm();

    fireEvent.click(
      screen.getByRole('button', {
        name: /Use My Current Location/i,
      })
    );

    expect(
      await screen.findByText(
        /Your current location has been added successfully/i
      )
    ).toBeInTheDocument();

    expect(
      screen.getByText(/23\.58800,\s*58\.38290/)
    ).toBeInTheDocument();

    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: originalGeolocation,
    });
  });

  // Test 6: Handle denied location permission
  it('shows an error when location permission is denied', async () => {
    const originalGeolocation = navigator.geolocation;

    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: {
        getCurrentPosition: vi.fn((success, error) => {
          error({
            code: 1,
            PERMISSION_DENIED: 1,
            POSITION_UNAVAILABLE: 2,
            TIMEOUT: 3,
          });
        }),
      },
    });

    renderReportForm();

    fireEvent.click(
      screen.getByRole('button', {
        name: /Use My Current Location/i,
      })
    );

    expect(
      await screen.findByText(
        /Location permission was denied/i
      )
    ).toBeInTheDocument();

    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: originalGeolocation,
    });
  });

  // Test 7: Submit report successfully
  it('submits the report and redirects to My Reports', async () => {
    axios.post.mockResolvedValue({
      data: {
        _id: 'report123',
        petName: 'Fluffy',
        reportType: 'Lost',
      },
    });

    renderReportForm();

    fireEvent.change(
      screen.getByLabelText('Report Type'),
      {
        target: { value: 'Lost' },
      }
    );

    fireEvent.change(
      screen.getByLabelText(/Pet Name/i),
      {
        target: { value: 'Fluffy' },
      }
    );

    fireEvent.change(
      screen.getByLabelText(/Location/i),
      {
        target: { value: 'Muscat' },
      }
    );

    fireEvent.change(
      screen.getByLabelText(/Date Last seen\/Found/i),
      {
        target: { value: '2026-12-18' },
      }
    );

    fireEvent.change(
      screen.getByLabelText(/Description/i),
      {
        target: {
          value: 'Small white cat with blue eyes',
        },
      }
    );

    fireEvent.change(
      screen.getByLabelText(/Phone Number/i),
      {
        target: { value: '91234567' },
      }
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: /Submit report/i,
      })
    );

    expect(
      await screen.findByText('My Reports Page')
    ).toBeInTheDocument();

    expect(axios.post).toHaveBeenCalledWith(
      expect.stringContaining('/api/reports'),
      expect.any(FormData),
      expect.objectContaining({
        headers: {
          Authorization: 'Bearer test-token',
        },
      })
    );
  });
});
