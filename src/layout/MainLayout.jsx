import React from 'react';
import { Outlet, useLocation } from 'react-router';
import Header from '../components/Header';
import Footer from '../components/Footer';

const MainLayout = () => {
    const location = useLocation();
    const hideFooter = ['/signin', '/signup'].includes(location.pathname);

    return (
        <div>
            <Header></Header>
            <Outlet></Outlet>
            {!hideFooter && <Footer></Footer>}
        </div>
    );
};

export default MainLayout;