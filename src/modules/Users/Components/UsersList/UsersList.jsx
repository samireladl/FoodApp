import React, { useEffect, useState } from 'react'
import { axiosInstance, baseImgURL, USERS_URLS } from '../../../../Services/URLS';
import NoData from '../../../Shared/Components/NoData/NoData';
import Header from '../../../Shared/Components/Header/Header';
import headerImg from '../../../../assets/images/header.png'
export default function UsersList() {
  const [usersList, setUsersList] = useState([]);
  const [noOfPages, setNoOfPages] = useState([]);
  let getAllUsers = async (pageSize, pageNumber,userName) => {
    let response = await axiosInstance.get(USERS_URLS.GET_USERS, { params: { pageSize, pageNumber,userName } });
    setUsersList(response.data.data);
    let totalPages = Math.ceil(response.data.totalNumberOfRecords / pageSize);
    setNoOfPages(Array.from({ length: totalPages }, (_, i) => i + 1));
  }
    const getNameValue = (input) => {
    getAllUsers(40, 1,input.target.value)
  }
  useEffect(() => {
    getAllUsers(40, 1)
  }, [])
  return (
    <>
      <Header imgPath={headerImg} title='Users List' desc='You can now add your items that any user can order it from the Application and you can edit' />
      <div className="data p-3">
         <input type="text" placeholder='Search by name.....' className="form-control my-3" onChange={getNameValue} />
        <table className="table table-striped">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Image</th>
              <th scope="col">Email</th>
              <th scope="col">Country</th>
              <th scope="col">Phone Number</th>
            </tr>
          </thead>
          <tbody>
            {usersList.length > 0 ? (
              usersList.map((user,index) => (
                <tr key={index}>
                  <td>{user.userName}</td>
                  <td>{user.imagePath?
                    <img className='table-img' src={`${baseImgURL}${user.imagePath}`} alt="" />
                    : <img className='table-img' src={headerImg} alt="" />
                  }</td>
                  <td>{user.email}</td>
                  <td>{user.country}</td>
                  <td>{user.phoneNumber}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">
                  <NoData />
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <nav aria-label="Page navigation example">
          <ul className="pagination">
            <li className="page-item">
              <a className="page-link" aria-label="Previous">
                <span aria-hidden="true">&laquo;</span>
              </a>
            </li>
            {noOfPages.map((pageNo,index) => <li key={index} onClick={() => getAllUsers(40, pageNo)} className="page-item"><a className="page-link">{pageNo}</a></li>)}
            <li className="page-item">
              <a className="page-link" aria-label="Next">
                <span aria-hidden="true">&raquo;</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

    </>
  )
}
