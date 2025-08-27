import React, { useState } from 'react'
import Header from '../../../Shared/Components/Header/Header'
import headerImg from '../../../../assets/images/header.png'
import axios from 'axios';
import nodataImg from '../../../../assets/images/NoData.png'
import { Navigate } from 'react-router-dom';

export default function RecipesList() {
  
  const [recipesList, setRecipesList] = useState([]);

  let getAllData = async () => {
    let response = await axios.get('https://upskilling-egypt.com:3006/api/v1/Recipe/?pageSize=5&pageNumber=1',
      { headers: { Authorization: localStorage.getItem('token') } });
    setRecipesList(response.data.data);
  }
  useEffect(() => {
    getAllData()
  }, [])
  return (
    <div>
   
      <Header imgPath={headerImg} title='Recipe Items!' desc='You can now add your items that any user can order it from the Application and you can edit' />
      <div className="title d-flex justify-content-between p-3 align-items-center">
        <div className="description">
          <h4>Recipe Table Details</h4>
          <p>You can check all details</p>
        </div>
        <div className='btn btn-success' onClick={()=>Navigate('/dashboard/recipe-data')}>Add New Item</div>
      </div>
      <div className="data p-3">
        {recipesList.length > 0 ?
          <table className="table table-striped">
            <thead>
              <tr>
                <th scope="col">Item Name</th>
                <th scope="col">Image</th>
                <th scope="col">Price</th>
                <th scope="col">Description</th>
                <th scope="col">Tag</th>
                <th scope="col">Category</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recipesList.map((item) =>
                <tr>
                  <td>{item.name}</td>
                  <td><img className='table-img' src={`https://upskilling-egypt.com:3006/${item.imagePath}`} alt="" /></td>
                  <td>{item.price}</td>
                  <td>{item.description}</td>
                  <td>{item.tag.name}</td>
                  <td>{item.category.name}</td>
                  <td>
                    <i className='fa fa-edit text-warning' aria-hidden='true'></i>
                    <i className='fa fa-trash text-danger' aria-hidden='true'></i>
                  </td>
                </tr>
              )}

            </tbody>
          </table>
          : <NoData />
        }
      </div>
    </div>
 
  )
}
