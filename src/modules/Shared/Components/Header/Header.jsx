import React from 'react'
import girlPhoto from '../../../../assets/images/girlPhoto.png'
import { useLocation } from 'react-router-dom'
export default function Header({title,desc,imgPath}) {
  const{pathname}=useLocation();
  return (
    <>
    <div className="container-fluid bg-success rounded-5 text-white">
      <div className="row">
        <div className="col-md-8 d-flex align-items-center ">
          <div>
            <h4>{title}</h4>
            <p>{desc}</p>
          </div>
        </div>
        <div className="col-md-4 text-end">
          <img className='img-fluid' src={pathname==='/dashboard' ? girlPhoto : imgPath} alt="" />
        </div>
      </div>
    </div>
    </>
  )
}
