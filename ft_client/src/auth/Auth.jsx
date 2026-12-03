import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useUser } from '../context/userContext';

const Auth = ({ children }) => {
//   const isLoggedin = false;
// const isLoggedin = !!localStorage.getItem("accessJWT");
//   return isLoggedin ? children : <Navigate to="/" replace />
const location = useLocation();
  console.log(location);

  const {user} = useUser();
  return user?._id ? children : <Navigate to="/" replace state = {{from: location}} />
}

export default Auth
