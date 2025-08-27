import logo from '../../../../assets/images/logo1.png';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import 'font-awesome/css/font-awesome.min.css';
import { axiosInstance, USERS_URLS } from '../../../../Services/URLS';
import { EMAIL_VALIDATION, PASSWORD_VALIDATION } from '../../../../Services/Vlidations';
import { useState } from 'react';

export default function Login({ getLoginData }) {
  const { register, formState: { errors, isSubmitting }, handleSubmit } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const togglePassword = () => setShowPassword(prev => !prev);
  const onSubmit = async (data) => {
    try {
      let response = await axiosInstance.post(USERS_URLS.LOGIN, data);
      localStorage.setItem('token', response.data.token);
      toast.success('Login successful');
      getLoginData();
      navigate('/dashboard');
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed. Please try again.';
      toast.error(message);
    }
  };
  return (
    <div className='auth-container bg-success'>
      <div className='container-fluid bg-overlay'>
        <div className='row vh-100 justify-content-center align-items-center'>
          <div className='col-sm-12 col-md-6 col-lg-4 rounded-3 bg-white px-5 py-4'>
            <div>
              <div className='logo-container d-flex justify-content-center align-items-center '>
                <img src={logo} alt='Logo' />
              </div>
              <div className='title'>
                <h4>Log In</h4>
                <p className='text-muted'>
                  Welcome Back! Please enter your details
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)}>
                <div className='input-group mb-3'>
                  <span className='input-group-text' id='email-addon'>
                    <i className='fa fa-envelope' aria-hidden='true'></i>
                  </span>
                  <input
                    {...register('email', EMAIL_VALIDATION)}
                    type='email' className='form-control' placeholder='Enter your E-mail' aria-label='Email' aria-describedby='email-addon'
                  />
                </div>
                {errors.email && (<div className='mb-2 text-danger'>{errors.email.message}</div>)}

                <div className='input-group mb-3'>
                  <span className='input-group-text' id='password-addon'>
                    <i className='fa fa-key' aria-hidden='true'></i>
                  </span>
                  <input
                    {...register('password', PASSWORD_VALIDATION)}
                    type={showPassword ? 'text' : 'password'} className='form-control' placeholder='Enter your Password' aria-label='Password' aria-describedby='password-addon' />
                  <span className='input-group-text' onClick={togglePassword} style={{ cursor: 'pointer' }}>
                    {showPassword ? (
                      <i className='fa fa-eye-slash' aria-hidden='true'></i>
                    ) : (
                      <i className='fa fa-eye' aria-hidden='true'></i>
                    )}
                  </span>
                </div>
                {errors.password && (<div className='mb-2 text-danger'>{errors.password.message}</div>)}

                <div className='links d-flex justify-content-between my-2'>
                  <Link to='/register' className='text-black text-decoration-none'> Register Now? </Link>
                  <Link to='/forget-pass' className='text-success text-decoration-none'> Forget Password? </Link>
                </div>
                <button type='submit' className='btn btn-success w-100' disabled={isSubmitting} >
                  {isSubmitting ? (<i className='fa fa-spinner fa-spin'></i>) : ('Login')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
