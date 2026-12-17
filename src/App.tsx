import { useState } from 'react';
import { Routes, Route, Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { dangXuat } from './store/slices/authSlice';
import DashboardSidebar from './components/DashboardSidebar';
import DashboardPage from './pages/dashboard/DashboardPage';
import DepositHistoryPage from './pages/deposit/DepositHistoryPage';
import PurchasedCodesPage from './pages/purchased/PurchasedCodesPage';
import WithdrawPage from './pages/withdraw/WithdrawPage';
import ProfilePage from './pages/profile/ProfilePage';
import FavoriteCodesPage from './pages/favorite/FavoriteCodesPage';
import CommentsPage from './pages/comments/CommentsPage';
import NotificationsPage from './pages/notifications/NotificationsPage';
import DepositQrModal from './components/DepositQrModal';
import ProductDetailPage from './pages/product/ProductDetailPage';
import UploadCodePage from './pages/seller/UploadCodePage';
import MyUploadsPage from './pages/seller/MyUploadsPage';
import SalesRevenuePage from './pages/seller/SalesRevenuePage';
import AdminStatsPage from './pages/admin/AdminStatsPage';
import AdminProductsPage from './pages/admin/AdminProductsPage';
import AdminCustomersPage from './pages/admin/AdminCustomersPage';
import AdminCustomerDetailPage from './pages/admin/AdminCustomerDetailPage';
import AdminCustomerCodesPage from './pages/admin/AdminCustomerCodesPage';
import AdminCommentsPage from './pages/admin/AdminCommentsPage';
import MemberProfilePage from './pages/member/MemberProfilePage';
import { shopRoutes } from './routes/shopRoutes';

const dsTrangCongKhai = [
  '/trang-chu',
  '/kho-code',
  '/tim-kiem',
  '/top-code',
  '/live-demo',
  '/dang-nhap',
  '/dang-ky',
  '/quen-mat-khau',
  '/thanh-vien',
  '/code/',
  '/detail/',
];

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [moMenuUser, setMoMenuUser] = useState(false);
  const wallet = useSelector((state: any) => state?.wallet);
  const badges = wallet?.badges || { thongBao: 0, binhLuan: 0 };
  const hoTen = wallet?.thanhVien?.hoTen || 'Nhân Trương';

  // an sidebar o trang ban code ngoai san, trang dang nhap va xem chi tiet
  let laTrangCongKhai = false;
  for (let i = 0; i < dsTrangCongKhai.length; i++) {
    if (location.pathname.startsWith(dsTrangCongKhai[i])) {
      laTrangCongKhai = true;
      break;
    }
  }

  // chi tai khoan admin moi vao duoc cac trang quan tri
  const nguoiDung = useSelector((state: any) => state?.auth?.nguoiDung);
  const laAdmin = nguoiDung?.vaiTro === 'admin';

  // dang xuat va chuyen ra trang dang nhap
  const handleThoat = () => {
    dispatch(dangXuat());
    navigate('/dang-nhap');
  };

  return (
      <div className="app-container bg-light min-vh-100">
        {/* thanh header chinh */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-white border-bottom shadow-sm py-2 sticky-top">
          <div className="container-fluid px-3 px-md-4">
            {/* logo code */}
            <Link to="/trang-chu" className="navbar-brand d-flex align-items-center me-4">
              <img src="/favicon.png" alt="Logo" width="32" height="32" className="me-2 rounded" />
              <span className="fw-bold fs-4 text-danger">CODE</span>
            </Link>

            {/* 2 nut nap tien va upload */}
            <div className="d-flex align-items-center gap-2">
              <button
                  className="btn btn-success btn-sm fw-bold px-3"
                  onClick={() => setShowDepositModal(true)}
              >
                <i className="bi bi-wallet2 me-1"></i> NẠP TIỀN
              </button>
              <Link to="/dashboard/dang-ban" className="btn btn-danger btn-sm fw-bold px-3">
                <i className="bi bi-cloud-arrow-up-fill me-1"></i> UPLOAD
              </Link>
            </div>

            <div className="d-flex align-items-center ms-auto gap-3">
              {nguoiDung ? (
                <>
                  <Link to="/dashboard/thong-bao" className="text-decoration-none text-muted small d-none d-md-flex align-items-center">
                    <i className="bi bi-bell-fill text-secondary me-1"></i> Thông báo
                    <span className="badge bg-danger rounded-pill ms-1">{badges.thongBao}</span>
                  </Link>

                  <Link to="/dashboard/binh-luan" className="text-decoration-none text-muted small d-none d-md-flex align-items-center">
                    <i className="bi bi-chat-dots-fill text-secondary me-1"></i> Bình luận
                    <span className="badge bg-success rounded-pill ms-1">{badges.binhLuan}</span>
                  </Link>

                  <div className="d-flex align-items-center gap-2 border-start ps-3">
                    <div
                      className="position-relative d-flex align-items-center gap-2"
                      role="button"
                      onMouseEnter={() => setMoMenuUser(true)}
                      onMouseLeave={() => setMoMenuUser(false)}
                    >
                      <span className="fw-bold text-dark small d-none d-sm-inline">
                        {nguoiDung.hoTen || hoTen}
                      </span>
                      <div className="avatar-small">
                        <i className="bi bi-person text-secondary"></i>
                      </div>

                      {moMenuUser && (
                        <div
                          className="position-absolute end-0 bg-white border rounded shadow-sm py-1"
                          style={{ top: '100%', minWidth: '180px', zIndex: 1050 }}
                        >
                          <Link
                            to="/dashboard"
                            className="dropdown-item small py-2 px-3"
                            onClick={() => setMoMenuUser(false)}
                          >
                            <i className="bi bi-speedometer2 me-2"></i>Dashboard
                          </Link>
                          <Link
                            to="/dashboard/thong-tin"
                            className="dropdown-item small py-2 px-3"
                            onClick={() => setMoMenuUser(false)}
                          >
                            <i className="bi bi-person-lines-fill me-2"></i>Thông tin cá nhân
                          </Link>
                        </div>
                      )}
                    </div>
                    <span className="text-danger small ms-1" role="button" onClick={handleThoat}>[Thoát]</span>
                  </div>
                </>
              ) : (
                <div className="d-flex align-items-center gap-2">
                  <Link to="/dang-nhap" className="btn btn-outline-danger btn-sm fw-bold">Đăng nhập</Link>
                  <Link to="/dang-ky" className="btn btn-danger btn-sm fw-bold">Đăng ký</Link>
                </div>
              )}
            </div>
          </div>
        </nav>

      {/* chia 2 cot: sidebar trai va noi dung phai (trang cong khai an sidebar) */}
      <div className="container-fluid px-3 px-md-4 py-3">
        <div className="row g-3">
          {!laTrangCongKhai && (
            <div className="col-lg-3 col-xl-2">
              <DashboardSidebar />
            </div>
          )}

          <div className={laTrangCongKhai ? 'col-12' : 'col-lg-9 col-xl-10'}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              {shopRoutes}
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/dashboard/lich-su-nap" element={<DepositHistoryPage />} />
              <Route path="/dashboard/code-da-mua" element={<PurchasedCodesPage />} />
              <Route path="/dashboard/rut-tien" element={<WithdrawPage />} />
              <Route path="/dashboard/thong-tin" element={<ProfilePage />} />
              <Route path="/dashboard/yeu-thich" element={<FavoriteCodesPage />} />
              <Route path="/dashboard/binh-luan" element={<CommentsPage />} />
              <Route path="/dashboard/thong-bao" element={<NotificationsPage />} />
              <Route path="/code/:maCode" element={<ProductDetailPage />} />
              <Route path="/detail/:maCode" element={<ProductDetailPage />} />
              <Route path="/dashboard/dang-ban" element={<UploadCodePage />} />
              <Route path="/dashboard/code-upload" element={<MyUploadsPage />} />
              <Route path="/dashboard/doanh-thu" element={<SalesRevenuePage />} />
              <Route path="/dashboard/quan-tri/thong-ke" element={laAdmin ? <AdminStatsPage /> : <Navigate to="/dang-nhap" replace />} />
              <Route path="/dashboard/quan-tri/san-pham" element={laAdmin ? <AdminProductsPage /> : <Navigate to="/dang-nhap" replace />} />
              <Route path="/dashboard/quan-tri/binh-luan" element={laAdmin ? <AdminCommentsPage /> : <Navigate to="/dang-nhap" replace />} />
              <Route path="/dashboard/quan-tri/khach-hang" element={laAdmin ? <AdminCustomersPage /> : <Navigate to="/dang-nhap" replace />} />
              <Route path="/dashboard/quan-tri/khach-hang/:maThanhVien" element={laAdmin ? <AdminCustomerDetailPage /> : <Navigate to="/dang-nhap" replace />} />
              <Route path="/dashboard/quan-tri/khach-hang/:maThanhVien/code-dang-ban" element={laAdmin ? <AdminCustomerCodesPage /> : <Navigate to="/dang-nhap" replace />} />
              <Route path="/thanh-vien/:maThanhVien" element={<MemberProfilePage />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </div>
        </div>
      </div>

      {/* modal nap tien vietqr */}
      <DepositQrModal
          isOpen={showDepositModal}
          onClose={() => setShowDepositModal(false)}
      />
      </div>
  );
}

export default App;