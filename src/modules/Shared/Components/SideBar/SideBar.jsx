import React, { useState } from 'react'
import { Sidebar, Menu, MenuItem } from 'react-pro-sidebar';
import { Link } from 'react-router-dom';
import 'font-awesome/css/font-awesome.min.css';
import sideBarLogo from '../../../../assets/images/sideBarLogo.png';
export default function SideBar({logout}) {
    const [isCollapse, setIsCollapse] = useState(false);
    let toggleCollapse = () => {
        setIsCollapse(!isCollapse);
    }
    return (
        <>
            <div className="sidebar-container">
                <Sidebar collapsed={isCollapse}>
                    <Menu>
                        <div className='d-flex justify-content-center align-items-center'>
                        <img src={sideBarLogo} style={{"maxWidth":100}} className='my-4' onClick={toggleCollapse} />
                        </div>
                        <MenuItem icon={<i className='fa fa-home' aria-hidden='true'></i>} component={<Link to="/dashboard" />}> Home </MenuItem>
                        <MenuItem icon={<i className='fa fa-users' aria-hidden='true'></i>} component={<Link to="users" />}> Users </MenuItem>
                        <MenuItem icon={<i className='fa fa-home' aria-hidden='true'></i>} component={<Link to="recipes" />}> Recipes </MenuItem>
                        <MenuItem icon={<i className='fa fa-home' aria-hidden='true'></i>} component={<Link to="categories" />}> Categories </MenuItem>
                        <MenuItem icon={<i className='fa fa-key' aria-hidden='true'></i>} > Change password </MenuItem>
                        <MenuItem icon={<i className='fa fa-home' aria-hidden='true'></i>} onClick={logout}> Logout </MenuItem>
                    </Menu>
                </Sidebar>
            </div>
        </>
    )
}
