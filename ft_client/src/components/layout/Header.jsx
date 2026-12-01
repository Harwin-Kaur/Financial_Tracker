import React, { useContext } from 'react'

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { ImExit } from "react-icons/im";
import { TbLogin } from "react-icons/tb";
import { IoIosCreate } from "react-icons/io";
import { AiFillDashboard } from "react-icons/ai";
import { BsBank } from "react-icons/bs";
import { useUser, UserContext } from "../../context/userContext";


export const Header = () => {
    
  const {user, setUser} = useUser();
  const handleOnLogOut = () => {
      //On Logout click, delete 'accessJWT' token from the 'local storage'
      localStorage.removeItem("accessJWT");

      // reset user object form the state
      setUser({});
      //Redirect user to login page
  }
   
    
  return (
    <Navbar expand="lg" variant="dark" className="bg-body-dark">
      <Container>
        <Navbar.Brand href="#home">FT</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {
              user?._id ? (
                <>
                <Link className="nav-link" to="/dashboard"> <AiFillDashboard /> Dashboard</Link>
            <Link className="nav-link" to="/transaction"> <BsBank /> Transaction</Link>
            <Link onClick={handleOnLogOut} className="nav-link" to="/"> <ImExit /> Logout</Link>
                </>
              ) : (
                <>
                <Link className="nav-link" to="/signup"> <IoIosCreate /> Sign Up</Link>
                <Link className="nav-link" to="/"> <TbLogin /> Login</Link>
                </>
              )
            }
            
            
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
