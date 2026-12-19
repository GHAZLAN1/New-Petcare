
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Routes, Route } from 'react-router-dom';

import ReportFormPage from './ReportFormPage';
import reportsReducer from '../store/reportsSlice';
import authReducer from '../store/authSlice';
import { api } from '../api/api';

// Mock the API
vi.mock('../api/api', () => ({
  api: vi.fn(),
}));

function renderReportForm() {
  const store = configureStore({
    reducer: {
      reports: reportsReducer,
      auth: authReducer,
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/reports/new']}>
        <Routes>
          <Route path="/reports/new" element={<ReportFormPage />} />
          <Route path="/my-reports" element={<p>My Reports Page</p>} />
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

  // Test 1: Form renders
  it('renders the report form and its main fields', () => {
    renderReportForm();

    expect(screen.getByText('Submit Pet Report')).toBeInTheDocument();
    expect(screen.getByLabelText('Report Type')).toBeInTheDocument();
    expect(screen.getByLabelText('Pet Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Pet Age (years, optional)')).toBeInTheDocument();
    expect(screen.getByLabelText('Location')).toBeInTheDocument();
    expect(screen.getByLabelText('Description')).toBeInTheDocument();
    expect(screen.getByLabelText('Phone Number')).toBeInTheDocument();
  });

  // Test 2: Report type selection
  it('allows the user to select Lost or Found', () => {
    renderReportForm();

    const reportType = screen.getByLabelText('Report Type');

    fireEvent.change(reportType, {
      target: { value: 'Lost' },
    });

    expect(reportType).toHaveValue('Lost');

    fireEvent.change(reportType, {
      target: { value: 'Found' },
    });

    expect(reportType).toHaveValue('Found');
  });

  // Test 3: Pet type selection
  it('allows the user to select a pet type', () => {
    renderReportForm();

    const dogOption = screen.getByLabelText('Dog');

    fireEvent.click(dogOption);

    expect(dogOption).toBeChecked();
  });

  // Test 4: Pet image selection
  it('displays the selected pet image filename', () => {
    renderReportForm();

    const file = new File(['pet image'], 'my-pet.png', {
      type: 'image/png',
    });

    const imageInput = screen.getByLabelText('Pet Image (optional)');

    fireEvent.change(imageInput, {
      target: { files: [file] },
    });

    expect(screen.getByText('Selected: my-pet.png')).toBeInTheDocument();
  });

  // Test 5: Successful GPS location
  it('adds the current coordinates when location is available', async () => {
    const mockPosition = {
      coords: {
        latitude: 23.5880,
        longitude: 58.3829,
      },
    };

    const geolocationMock = vi.fn((success) => {
      success(mockPosition);
    });

    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: {
        getCurrentPosition: geolocationMock,
      },
    });

    renderReportForm();

    fireEvent.click(
      screen.getByRole('button', { name: /Use My Current Location/i })
    );

    expect(
      await screen.findByText(
        'Your current location has been added successfully.'
      )
    ).toBeInTheDocument();

    expect(screen.getByText(/23\.58800, 58\.38290/)).toBeInTheDocument();
  });

  // Test 6: GPS permission denied
  it('displays an error when location permission is denied', async () => {
    const geolocationMock = vi.fn((success, error) => {
      error({ code: 1, PERMISSION_DENIED: 1 });
    });

    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: {
        getCurrentPosition: geolocationMock,
      },
    });

    renderReportForm();

    fireEvent.click(
      screen.getByRole('button', { name: /Use My Current Location/i })
    );

    expect(
      await screen.findByText(
        'Location permission was denied. Please allow location access in your browser.'
      )
    ).toBeInTheDocument();
  });

  // Test 7: Successful report submission
  it('submits the report and redirects to My Reports', async () => {
    api.mockResolvedValue({
      _id: 'report123',
      petName: 'Fluffy',
      reportType: 'Lost',
    });

    renderReportForm();

    fireEvent.change(screen.getByLabelText('Report Type'), {
      target: { value: 'Lost' },
    });

    fireEvent.change(screen.getByLabelText('Pet Name'), {
      target: { value: 'Fluffy' },
    });

    fireEvent.change(screen.getByLabelText('Location'), {
      target: { value: 'Muscat' },
    });

    fireEvent.change(screen.getByLabelText('Date Last seen/Found'), {
      target: { value: '2026-12-18' },
    });

    fireEvent.change(screen.getByLabelText('Description'), {
      target: { value: 'White cat with a small brown spot.' },
    });

    fireEvent.change(screen.getByLabelText('Phone Number'), {
      target: { value: '91234567' },
    });

    fireEvent.click(
      screen.getByRole('button', { name: 'Submit report' })
    );

    expect(
      await screen.findByText('My Reports Page')
    ).toBeInTheDocument();

    expect(api).toHaveBeenCalledWith(
      '/reports',
      expect.objectContaining({
        method: 'POST',
        body: expect.any(FormData),
      })
    );
  });
});
