import React, { useEffect, useState } from 'react'
import Header from '../../../Shared/Components/Header/Header'
import headerImg from '../../../../assets/images/header.png'
import 'font-awesome/css/font-awesome.min.css';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import NoData from '../../../Shared/Components/NoData/NoData';
import nodataImg from '../../../../assets/images/NoData.png';
import { toast } from 'react-toastify';
import { axiosInstance, CATEGORIES_URLS } from '../../../../Services/URLS';

export default function CategoriesList() {

  const [categoriesList, setCategoriesList] = useState([]);
  const [show, setShow] = useState(false);
  const [addShow, setAddShow] = useState(false);
  const [updateShow, setUpdateShow] = useState(false);
  const [categoryName, setCategoryName] = useState('');
  const [noOfPages, setNoOfPages] = useState([]);
  const [itemID, setItemID] = useState(0);
  const handleClose = () => setShow(false);
  const handleAddClose = () => setAddShow(false);
  const handleUpdateClose = () => setUpdateShow(false);
  const handleAddShow = () => {
    setCategoryName('');
    setAddShow(true);
  }
  const handleUpdateShow = (id, name) => {
    setItemID(id);
    setCategoryName(name);
    setUpdateShow(true);
  }
  const handleShow = (id) => {
    setItemID(id);
    setShow(true);
  }
  let deleteCategory = async () => {
    try {
      let response = await axiosInstance.delete(CATEGORIES_URLS.DELETE_CATEGORY(itemID),
        { headers: { Authorization: localStorage.getItem('token') } });
      toast.success('Deleted successful');
      handleClose();
      getAllCategories();
    }
    catch (error) {
      toast.error(error.response?.data?.message);
    }
  }
  const saveCategory = async () => {
    try {
      let response = await axiosInstance.post(CATEGORIES_URLS.INSERT_CATEGORY, { name: categoryName });
      toast.success('Added successful');
      handleAddClose();
      getAllCategories();
    }
    catch (error) {
      toast.error(error.response?.data?.message);
    }
  }
  const updateCategory = async () => {
    try {
      let response = await axiosInstance.put(CATEGORIES_URLS.UPDATE_CATEGORY(itemID), { name: categoryName });
      toast.success('Updated successful');
      handleUpdateClose();
      getAllCategories();
    }
    catch (error) {
      toast.error(error.response?.data?.message);
    }
  }
  let getAllCategories = async (pageSize, pageNumber,name) => {
    let response = await axiosInstance.get(CATEGORIES_URLS.GET_ALL_CATEGORIES, {
      params: { pageSize, pageNumber,name }
    });
    setCategoriesList(response.data.data);
    let totalPages = Math.ceil(response.data.totalNumberOfRecords / pageSize);
    setNoOfPages(Array.from({ length: totalPages }, (_, i) => i + 1));
  };

  const getNameValue = (input) => {
     getAllCategories(5, 1,input.target.value)
  }

  useEffect(() => {
    getAllCategories(5, 1)
  }, [])
  return (
    <div>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>

        </Modal.Header>
        <Modal.Body>
          <div className="text-center">
            <img src={nodataImg} alt="" />
            <h5>Delete This Category ?</h5>
            <p>are you sure you want to delete this item ? if you are sure just click on delete it</p>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={deleteCategory}>
            Delete this item
          </Button>
        </Modal.Footer>
      </Modal>
      <Modal show={addShow} onHide={handleAddClose}>
        <Modal.Header closeButton></Modal.Header>
        <Modal.Body>
          <input
            type="text"
            className="form-control"
            placeholder="Category Name"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="success" onClick={saveCategory}>Save</Button>
        </Modal.Footer>
      </Modal>
      <Modal show={updateShow} onHide={handleUpdateClose}>
        <Modal.Header closeButton></Modal.Header>
        <Modal.Body>
          <input
            type="text"
            className="form-control"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={updateCategory}>Update</Button>
        </Modal.Footer>
      </Modal>
      <Header imgPath={headerImg} title='Categories Item' desc='You can now add your items that any user can order it from the Application and you can edit' />
      <div className="title d-flex justify-content-between p-3 align-items-center">
        <div className="description">
          <h4>Categories Table Details</h4>
          <p>You can check all details</p>
        </div>
        <div className='btn btn-success' onClick={handleAddShow}>Add New Category</div>
      </div>
      <div className="data p-3">
        <input type="text" placeholder='Search by name.....' className="form-control my-3" onChange={getNameValue} />
        <table className="table table-striped">
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Name</th>
              <th scope="col">Creation Date</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categoriesList.length > 0 ? (
              categoriesList.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.creationDate}</td>
                  <td>
                    <i
                      className='fa fa-edit text-warning me-1'
                      aria-hidden='true'
                      onClick={() => handleUpdateShow(item.id, item.name)}
                    ></i>
                    <i
                      className='fa fa-trash text-danger ms-1'
                      onClick={() => handleShow(item.id)}
                      aria-hidden='true'
                    ></i>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">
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
            {noOfPages.map((pageNo,index) => <li key={index} onClick={() => getAllCategories(5, pageNo)} className="page-item"><a className="page-link">{pageNo}</a></li>)}
            <li className="page-item">
              <a className="page-link" aria-label="Next">
                <span aria-hidden="true">&raquo;</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  )
}