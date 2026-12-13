import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

function DashboardSidebar() {
  const location = useLocation();
  const [moMenu, setMoMenu] = useState(false);

  const wallet = useSelector((state: any) => state?.wallet);
  const nguoiDung = useSelector((state: any) => state?.auth?.nguoiDung);
  const thanhVien = wallet?.thanhVien || { hoTen: 'NHÂN TRƯƠNG' };
  const soDu = wallet?.soDu || { taiKhoan: 0, tamGiu: 0, khaDung: 0 };
  const badges = wallet?.badges || { thongBao: 0, binhLuan: 0 };

  // kiem tra muc menu dang chon
  const isActive = (duongDan: string) => {
    if (location.pathname === duongDan) {
      return ' active-menu';
    }
    return '';
  };

  return (
    <div className="dashboard-sidebar border p-2 mb-3">
      {/* avatar va ten user */}
      <div className="text-center p-3 border-bottom">
        <div className="avatar-box">
          <i className="bi bi-person-fill"></i>
        </div>
        <h6 className="fw-bold mb-1 text-danger">{nguoiDung?.hoTen || thanhVien.hoTen}</h6>
        <div className="small text-start mt-2 px-2">
          <div className="d-flex justify-content-between">
            <span className="text-muted">Tài khoản:</span>
            <span className="text-danger fw-bold">{Number(soDu.taiKhoan || 0).toLocaleString()}đ</span>
          </div>
          <div className="d-flex justify-content-between">
            <span className="text-muted">Tạm giữ:</span>
            <span className="text-warning fw-bold">{Number(soDu.tamGiu || 0).toLocaleString()}đ</span>
          </div>
          <div className="d-flex justify-content-between">
            <span className="text-muted">Khả dụng:</span>
            <span className="text-success fw-bold">{Number(soDu.khaDung || 0).toLocaleString()}đ</span>
          </div>
        </div>

        {/* nut mo menu tren dien thoai va tablet */}
        <button
          type="button"
          className="btn btn-outline-danger btn-sm w-100 mt-3 d-lg-none"
          onClick={() => setMoMenu(!moMenu)}
        >
          <i className="bi bi-list me-1"></i>
          {moMenu ? 'Thu gọn menu quản lý' : 'Mở menu quản lý'}
        </button>
      </div>

      {/* danh sach menu - luon hien tren may tinh, thu gon tren mobile */}
      <div className={moMenu ? 'd-block' : 'd-none d-lg-block'}>
        {/* thong bao */}
        <div className="mt-3">
          <div className="text-muted small fw-bold px-2 mb-2 text-uppercase">
            Thông báo
          </div>
          <div className="list-group list-group-flush small">
            <Link
              to="/dashboard/thong-bao"
              className={'list-group-item list-group-item-action d-flex align-items-center justify-content-between border-0 px-2 py-2' + isActive('/dashboard/thong-bao')}
              onClick={() => setMoMenu(false)}
            >
              <div className="d-flex align-items-center">
                <i className="bi bi-bell-fill text-danger me-2 fs-5"></i>
                <div>
                  <div className="fw-semibold">Thông báo - Tin nhắn</div>
                  <div className="sub-text">Tin từ hệ thống và BQT</div>
                </div>
              </div>
              <span className="badge bg-danger rounded-pill">{badges.thongBao}</span>
            </Link>

            <Link
              to="/dashboard/binh-luan"
              className={'list-group-item list-group-item-action d-flex align-items-center justify-content-between border-0 px-2 py-2' + isActive('/dashboard/binh-luan')}
              onClick={() => setMoMenu(false)}
            >
              <div className="d-flex align-items-center">
                <i className="bi bi-chat-dots-fill text-success me-2 fs-5"></i>
                <div>
                  <div className="fw-semibold">Bình luận - Đánh giá</div>
                  <div className="sub-text">Bình luận & đánh giá cho code</div>
                </div>
              </div>
              <span className="badge bg-success rounded-pill">{badges.binhLuan}</span>
            </Link>
          </div>
        </div>

        {/* quan ly cac muc */}
        <div className="mt-3">
          <div className="text-muted small fw-bold px-2 mb-2 text-uppercase">
            Quản lý
          </div>
          <div className="list-group list-group-flush small">
            <Link
              to="/dashboard/code-upload"
              className="list-group-item list-group-item-action d-flex align-items-center border-0 px-2 py-2"
              onClick={() => setMoMenu(false)}
            >
              <i className="bi bi-cloud-arrow-up-fill text-info me-2 fs-5"></i>
              <div>
                <div className="fw-semibold">Code upload</div>
                <div className="sub-text">Danh sách code đăng bán</div>
              </div>
            </Link>

            <Link
              to="/dashboard/code-da-mua"
              className={'list-group-item list-group-item-action d-flex align-items-center border-0 px-2 py-2' + isActive('/dashboard/code-da-mua')}
              onClick={() => setMoMenu(false)}
            >
              <i className="bi bi-download text-warning me-2 fs-5"></i>
              <div>
                <div className="fw-semibold">Code đã mua</div>
                <div className="sub-text">Code có phí đã download</div>
              </div>
            </Link>

            <Link
              to="/dashboard/yeu-thich"
              className={'list-group-item list-group-item-action d-flex align-items-center border-0 px-2 py-2' + isActive('/dashboard/yeu-thich')}
              onClick={() => setMoMenu(false)}
            >
              <i className="bi bi-heart-fill text-success me-2 fs-5"></i>
              <div>
                <div className="fw-semibold">Code yêu thích</div>
                <div className="sub-text">Code yêu thích đã lưu lại</div>
              </div>
            </Link>

            <Link
              to="/dashboard/doanh-thu"
              className="list-group-item list-group-item-action d-flex align-items-center border-0 px-2 py-2"
              onClick={() => setMoMenu(false)}
            >
              <i className="bi bi-graph-up-arrow text-danger me-2 fs-5"></i>
              <div>
                <div className="fw-semibold">Doanh thu bán code</div>
                <div className="sub-text">Lịch sử và thống kê bán code</div>
              </div>
            </Link>

            <Link
              to="/dashboard/lich-su-nap"
              className={'list-group-item list-group-item-action d-flex align-items-center border-0 px-2 py-2' + isActive('/dashboard/lich-su-nap')}
              onClick={() => setMoMenu(false)}
            >
              <i className="bi bi-credit-card-2-front-fill text-primary me-2 fs-5"></i>
              <div>
                <div className="fw-semibold">Lịch sử nạp tiền</div>
                <div className="sub-text">Lịch sử giao dịch nạp tiền</div>
              </div>
            </Link>

            <Link
              to="/dashboard/rut-tien"
              className={'list-group-item list-group-item-action d-flex align-items-center border-0 px-2 py-2' + isActive('/dashboard/rut-tien')}
              onClick={() => setMoMenu(false)}
            >
              <i className="bi bi-cash-stack text-warning me-2 fs-5"></i>
              <div>
                <div className="fw-semibold">Rút tiền</div>
                <div className="sub-text">Về tài khoản ngân hàng</div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* quan tri danh cho admin */}
      {nguoiDung?.vaiTro === 'admin' && (
        <div className="mt-3">
          <div className="text-muted small fw-bold px-2 mb-2 text-uppercase">
            Quản trị
          </div>
          <div className="list-group list-group-flush small">
            <Link to="/dashboard/quan-tri/thong-ke" className="list-group-item list-group-item-action d-flex align-items-center border-0 px-2 py-2">
              <i className="bi bi-bar-chart-fill text-danger me-2 fs-5"></i>
              <div>
                <div className="fw-semibold">Thống kê bán hàng</div>
                <div className="sub-text">Số lượng bán và doanh thu</div>
              </div>
            </Link>

            <Link to="/dashboard/quan-tri/san-pham" className="list-group-item list-group-item-action d-flex align-items-center border-0 px-2 py-2">
              <i className="bi bi-box-seam-fill text-primary me-2 fs-5"></i>
              <div>
                <div className="fw-semibold">Quản lý sản phẩm</div>
                <div className="sub-text">Duyệt và danh sách source code</div>
              </div>
            </Link>

          <Link to="/dashboard/quan-tri/khach-hang" className="list-group-item list-group-item-action d-flex align-items-center border-0 px-2 py-2">
            <i className="bi bi-people-fill text-success me-2 fs-5"></i>
            <div>
              <div className="fw-semibold">Quản lý khách hàng</div>
              <div className="sub-text">Thành viên của web</div>
            </div>
          </Link>

          <Link
            to="/dashboard/quan-tri/binh-luan"
            className={'list-group-item list-group-item-action d-flex align-items-center border-0 px-2 py-2' + isActive('/dashboard/quan-tri/binh-luan')}
            onClick={() => setMoMenu(false)}
          >
            <i className="bi bi-chat-square-text-fill text-warning me-2 fs-5"></i>
            <div>
              <div className="fw-semibold">Quản lý bình luận - đánh giá</div>
              <div className="sub-text">Bình luận &amp; đánh giá trên web</div>
            </div>
          </Link>
        </div>
        </div>
      )}
    </div>
  );
}

export default DashboardSidebar;
