import { Route } from 'react-router-dom';
import ShopLayout from '../components/ShopLayout';
import HomePage from '../pages/home/HomePage';
import CatalogPage from '../pages/catalog/CatalogPage';
import SearchPage from '../pages/search/SearchPage';
import TopCodesPage from '../pages/top/TopCodesPage';
import LiveDemoPage from '../pages/demo/LiveDemoPage';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import '../assets/shop.scss';

export const shopRoutes = (
    <Route element={<ShopLayout />}>
            <Route path="/trang-chu" element={<HomePage />} />
            <Route path="/kho-code" element={<CatalogPage />} />
            <Route path="/tim-kiem" element={<SearchPage />} />
            <Route path="/top-code" element={<TopCodesPage />} />
            <Route path="/live-demo/:maCode" element={<LiveDemoPage />} />
            <Route path="/dang-nhap" element={<LoginPage />} />
            <Route path="/dang-ky" element={<RegisterPage />} />
            <Route path="/quen-mat-khau" element={<ForgotPasswordPage />} />
    </Route>
);
