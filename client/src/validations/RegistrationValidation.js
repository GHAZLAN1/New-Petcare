
import * as yup from 'yup';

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

export const RegistrationValidation = yup.object().shape({
  firstName: yup
    .string()
    .trim()
    .required('First name is required')
    .min(2, 'First name must be at least 2 characters'),

  lastName: yup
    .string()
    .trim()
    .required('Last name is required')
    .min(2, 'Last name must be at least 2 characters'),

  phoneNumber: yup
    .string()
    .required('Phone number is required')
    .matches(/^[0-9+ ]{8,15}$/, 'Enter a valid phone number'),

  email: yup
    .string()
    .trim()
    .required('Email is required')
    .email('Enter a valid email address'),

  location: yup
    .string()
    .required('Please select your governorate')
    .oneOf(locations, 'Please select a valid governorate'),

  password: yup
    .string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters')
    .matches(/[A-Za-z]/, 'Password must contain at least one letter')
    .matches(/\d/, 'Password must contain at least one number'),

  confirmPassword: yup
    .string()
    .required('Please confirm your password')
    .oneOf([yup.ref('password')], 'Passwords do not match')
});
