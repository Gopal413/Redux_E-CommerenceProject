import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom';

function ProtectedRouter() {

    const isAuthenticated = useSelector((state)=>state.products.isAuthenticated);
    if(!isAuthenticated){
        return <Navigate to="/login"  replace />
    }

    return <Outlet/>;
}

export default ProtectedRouter
