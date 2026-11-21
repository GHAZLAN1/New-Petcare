import * as yup from 'yup';

export const RegistrationValidation = yup.object().shape({
  fullName: yup.string().trim().required('name is required..').min(3, 'name must be at least 3 chars'),
  email: yup.string().required('email is required..').email('Enter valid email..'),
  password: yup
    .string()
    .required('enter password..')
    .min(8, 'password must be at least 8 chars')
    .matches(/[A-Za-z]/, 'password needs at least one letter')
    .matches(/\d/, 'password needs at least one number'),
});
