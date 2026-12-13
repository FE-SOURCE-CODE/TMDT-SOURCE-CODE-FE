import { Outlet, useLocation } from 'react-router-dom';
import ShopNav from './ShopNav';

function ShopLayout() {
    const location = useLocation();
    const laTrangAuth = location.pathname === '/dang-nhap' || location.pathname === '/dang-ky' || location.pathname === '/quen-mat-khau';

    return (
        <div className="shop-root">
            {!laTrangAuth && <ShopNav />}
            <Outlet />
        </div>
    );
}

export default ShopLayout;
