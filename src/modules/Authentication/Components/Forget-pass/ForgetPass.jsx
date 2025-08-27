import logo from '../../../../assets/images/logo1.png'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify';
import 'font-awesome/css/font-awesome.min.css';
import { axiosInstance, USERS_URLS } from '../../../../Services/URLS';
import { EMAIL_VALIDATION } from '../../../../Services/Vlidations';
export default function ForgetPass() {
    let { register, formState: { errors, isSubmitting }, handleSubmit } = useForm();
    let navigate = useNavigate();
    const onSubmit = async (data) => {
        try {
            let response = await axiosInstance.post(USERS_URLS.FORGET_PASSWORD, data);
             toast.success('Verification code sent to your email');
             navigate('/reset-pass')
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
                                <h4>Forgot Your Password? </h4>
                                <p className='text-muted'>No worries! Please enter your email and we will send a password reset link </p>
                            </div>
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className="input-group mb-3">
                                    <span className="input-group-text" id="basic-addon1">
                                        <i className='fa fa-envelope' aria-hidden='true'></i>
                                    </span>
                                    <input {...register('email',EMAIL_VALIDATION)} type="email" className="form-control" placeholder="Enter your E-mail" aria-label="Email" aria-describedby="basic-addon1" />
                                </div>
                                {errors.email && <div className='mb-2 text-danger'>{errors.email.message}</div>}

                                <button type='submit' className='btn btn-success w-100' disabled={isSubmitting} >
                                    {isSubmitting ? (<i className='fa fa-spinner fa-spin'></i>) : ('Submit')}</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

