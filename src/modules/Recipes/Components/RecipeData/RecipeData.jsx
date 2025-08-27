import axios from 'axios';
import React, { useState } from 'react'
import { useForm } from 'react-hook-form';

export default function RecipeData() {
  const { register, formState: { errors, isSubmitting }, handleSubmit } = useForm();
  const [categoriesList, setcategoriesList] = useState([]);
  const [tagsList, setTagsList] = useState([]);
  const onSubmit = async (data) => {
  }
  let getAllCategories = async () => {
    let response = await axios.get('https://upskilling-egypt.com:3006/api/v1/Category/?pageSize=5&pageNumber=1',
      { headers: { Authorization: localStorage.getItem('token') } });
    setcategoriesList(response.data.data);
  }
  let getAllTags = async () => {
    let response = await axios.get('https://upskilling-egypt.com:3006/api/v1/tag/',
      { headers: { Authorization: localStorage.getItem('token') } });
    setTagsList(response.data);
  }
  useEffect(() => {
    getAllTags();
    getAllCategories();
  }, [])
  return (
    <>
      <form className='w-75 p-5 m-auto' onSubmit={handleSubmit(onSubmit)}>

        <input {...register('name', { required: 'field is required' })}
          type='text' className='form-control my-2' placeholder='' aria-label='name' aria-describedby='name-addon'
        />
        {errors.name && (<div className='mb-2 text-danger'>{errors.name.message}</div>)}

        <select className='form-control my-2'>
          <option value="">1</option>
          <option value="">2</option>
        </select>
        <input {...register('price', { required: 'field is required' })}
          type='number' className='form-control my-2' placeholder='' aria-label='price' aria-describedby='price-addon'
        />
        {errors.price && (<div className='mb-2 text-danger'>{errors.price.message}</div>)}
        
        <select className='form-control my-2'>
          <option value="">1</option>
          <option value="">2</option>
        </select>

        <div className='input-group mb-3'>
          <input
            {...register('password', {
              required: 'Password is required',
            })} type='password' className='form-control'
            placeholder='Enter your Password' aria-label='Password' aria-describedby='password-addon'
          />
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
    </>
  )
}
