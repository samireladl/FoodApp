import logo from '../../../../assets/images/logo1.png'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify';
import 'font-awesome/css/font-awesome.min.css';
import { axiosInstance, USERS_URLS } from '../../../../Services/URLS';
import { EMAIL_VALIDATION, PASSWORD_VALIDATION, SEED_VALIDATION } from '../../../../Services/Vlidations';
import { useState } from 'react';
export default function ResetPass() {
    let { register, formState: { errors, isSubmitting }, handleSubmit, watch } = useForm();
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const togglePassword = () => setShowPassword(prev => !prev);
    const onSubmit = async (data) => {
        try {
            let response = await axiosInstance.post(USERS_URLS.RESET_PASSWORD, data);
            toast.success('Password reset successful. Please login');
            navigate('/login')
        } catch (error) {
            const message = error.response?.data?.message;
            toast.error(message);
        }
    }
    return (
        <div className='auth-container bg-success'>
            <div className='container-fluid bg-overlay'>
                <div className='row vh-100 justify-content-center align-items-center'>
                    <div className="col-sm-12 col-md-6 col-lg-4 rounded-3 bg-white px-5 py-4">
                        <div>
                            <div className='logo-container d-flex justify-content-center align-items-center '>
                                <img src={logo} alt='' />
                            </div>
                            <div className="title">
                                <h4> Reset Password</h4>
                                <p className='text-muted'>Please Enter Your Otp  or Check Your Inbox</p>
                            </div>
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className="input-group mb-3">
                                    <span className="input-group-text" id="basic-addon1">
                                        <i className='fa fa-envelope' aria-hidden='true'></i>
                                    </span>
                                    <input {...register('email', EMAIL_VALIDATION)} type="email" className="form-control" placeholder="Enter your E-mail" aria-label="Email" aria-describedby="basic-addon1" />
                                </div>
                                {errors.email && <div className='mb-2 text-danger'>{errors.email.message}</div>}
                                <div className="input-group mb-3">
                                    <span className="input-group-text" id="basic-addon1">
                                        <i className='fa fa-key' aria-hidden='true'></i>
                                    </span>
                                    <input {...register('seed', SEED_VALIDATION)} type="text" className="form-control" placeholder="OTP" aria-label="OTP" aria-describedby="basic-addon1" />
                                </div>
                                {errors.seed && <div className='mb-2 text-danger'>{errors.seed.message}</div>}
                                <div className="input-group mb-3">
                                    <span className="input-group-text" id="basic-addon1">
                                        <i className='fa fa-key' aria-hidden='true'></i>
                                    </span>
                                    <input {...register('password', PASSWORD_VALIDATION)} type={showPassword ? 'text' : 'password'} className='form-control' placeholder='Enter New Password' aria-label='Password' aria-describedby='password-addon' />
                                    <span className='input-group-text' onClick={togglePassword} style={{ cursor: 'pointer' }}>
                                        {showPassword ? (
                                            <i className='fa fa-eye-slash' aria-hidden='true'></i>
                                        ) : (
                                            <i className='fa fa-eye' aria-hidden='true'></i>
                                        )}
                                    </span>
                                </div>
                                {errors.password && (<div className='mb-2 text-danger'>{errors.password.message}</div>)}
                                <div className="input-group mb-3">
                                    <span className="input-group-text" id="basic-addon1">
                                        <i className='fa fa-key' aria-hidden='true'></i>
                                    </span>
                                    <input {...register('confirmPassword', {
                                        required: 'Please confirm your password',
                                        validate: (value) =>
                                            value === watch('password') || 'Passwords do not match'
                                    })} type={showPassword ? 'text' : 'password'} className="form-control" placeholder="Confirm New Password" aria-label="Confirm Password" aria-describedby="basic-addon1" />
                                     <span className='input-group-text' onClick={togglePassword} style={{ cursor: 'pointer' }}>
                                        {showPassword ? (
                                            <i className='fa fa-eye-slash' aria-hidden='true'></i>
                                        ) : (
                                            <i className='fa fa-eye' aria-hidden='true'></i>
                                        )}
                                    </span>
                                </div>
                                {errors.confirmPassword && <div className='mb-2 text-danger'>{errors.confirmPassword.message}</div>}

                                <button type='submit' className='btn btn-success w-100' disabled={isSubmitting} >
                                    {isSubmitting ? (<i className='fa fa-spinner fa-spin'></i>) : ('Reset Password')} </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
