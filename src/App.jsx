import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './App.css'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import AuthLayout from './modules/Shared/Components/AuthLayout/AuthLayout'
import NotFound from './modules/Shared/Components/NotFound/NotFound'
import Login from './modules/Authentication/Components/Login/Login'
import Register from './modules/Authentication/Components/Register/Register'
import ForgetPass from './modules/Authentication/Components/Forget-pass/ForgetPass'
import ResetPass from './modules/Authentication/Components/Reset-pass/ResetPass'
import VerifyAccount from './modules/Authentication/Components/Verify-account/VerifyAccount'
import Dashboard from './modules/Dashboard/Components/Dashboard/Dashboard'
import RecipesList from './modules/Recipes/Components/RecipesList/RecipesList'
import RecipeData from './modules/Recipes/Components/RecipeData/RecipeData'
import CategoriesList from './modules/Categories/Components/CategoriesList/CategoriesList'
import CategoryData from './modules/Categories/Components/CategoryData/CategoryData'
import ProtectedRoute from './modules/Shared/Components/ProtectedRoute/ProtectedRoute'
import MasterLayout from './modules/Shared/Components/MasterLayout/MasterLayout'
import { useState } from 'react'
import { jwtDecode } from 'jwt-decode'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import UsersList from './modules/Users/Components/UsersList/UsersList'

function App() {

  const [loginData, setLoginData] = useState(null);
  const getLoginData = () => {
    let encodedToken = localStorage.getItem('token');
    let decodedToken = jwtDecode(encodedToken);
    setLoginData(decodedToken);
  }
  const logout=()=>{
    localStorage.removeItem('token');
    setLoginData(null);
    <Navigate to='/login' />
  }
  const routes = createBrowserRouter([
    {
      path: '',
      element: <AuthLayout />,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Login getLoginData={getLoginData}/> },
        { path: 'login', element: <Login getLoginData={getLoginData}/> },
        { path: 'register', element: <Register /> },
        { path: 'forget-pass', element: <ForgetPass /> },
        { path: 'reset-pass', element: <ResetPass /> }
      ]
    },
   {
      path: 'dashboard',
      element: <ProtectedRoute loginData={loginData}><MasterLayout loginData={loginData} logout={logout}/></ProtectedRoute>,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Dashboard/> },
        { path: 'recipes', element: <RecipesList/> },
        { path: 'users', element: <UsersList/> },
        { path: 'categories', element: <CategoriesList /> }
      ]
    }

  ])
  return (
    <>
      <RouterProvider router={routes}></RouterProvider>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
    </>
  )
}

export default App
