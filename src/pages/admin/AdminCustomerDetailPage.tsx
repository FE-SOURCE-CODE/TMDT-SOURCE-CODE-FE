import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';

// người bán nhận 70% mỗi lần bán, web giữ 30% như trang doanh thu
const PHAN_TRAM_NGUOI_BAN_NHAN = 70;

function AdminCustomerDetailPage() {
  const { maThanhVien } = useParams();
  const danhSachThanhVien = useSelector((state: RootState) => state.admin.danhSachThanhVien);
  const tatCaLanBan = useSelector((state: RootState) => state.admin.lichSuBan);

  // giống trang thống kê, chỉ tính những lần bán đã xảy ra tới lúc mở trang
  const [bayGio] = useState(() => new Date().toLocaleString('sv-SE'));
  const lichSuBan = tatCaLanBan.filter((lanBan) => lanBan.ngayBan <= bayGio);

  const thanhVien = danhSachThanhVien.find((item) => item.maThanhVien === maThanhVien);

  if (!thanhVien) {
    return (
      <div className="card shadow-sm border-0 text-center text-muted py-5 small">
        Không tìm thấy thành viên có mã {maThanhVien}
        <div className="mt-2">
          <Link to="/dashboard/quan-tri/khach-hang" className="btn btn-outline-danger btn-sm rounded-pill">
            Về danh sách khách hàng
          </Link>
        </div>
      </div>
    );
  }

  // một lần bán có thể là người mua hoặc người bán nên xét cả hai phía
  let soCodeDaMua = 0;
  let tienDaMua = 0;
  let soCodeDaBan = 0;
  let tienBanDuoc = 0;
  for (let i = 0; i < lichSuBan.length; i++) {
    const lanBan = lichSuBan[i];
    if (lanBan.maNguoiMua === maThanhVien) {
      soCodeDaMua += lanBan.soLuong;
      tienDaMua += lanBan.gia * lanBan.soLuong;
    }
    if (lanBan.maNguoiBan === maThanhVien) {
      soCodeDaBan += lanBan.soLuong;
      tienBanDuoc += lanBan.gia * lanBan.soLuong;
    }
  }
  const tienNhanKhiBan = (tienBanDuoc * PHAN_TRAM_NGUOI_BAN_NHAN) / 100;

  return (
    <div className="dashboard-content admin-page">
      <nav className="mb-3 small">
        <ol className="breadcrumb mb-0">
          <li className="breadcrumb-item">
            <Link to="/" className="text-decoration-none text-muted">
              <i className="bi bi-house-door-fill me-1"></i>Trang chủ
            </Link>
          </li>
          <li className="breadcrumb-item">Quản trị</li>
          <li className="breadcrumb-item">
            <Link to="/dashboard/quan-tri/khach-hang" className="text-decoration-none text-muted">
              Quản lý khách hàng
            </Link>
          </li>
          <li className="breadcrumb-item active">{thanhVien.hoTen}</li>
        </ol>
      </nav>

      <h5 className="fw-bold text-danger mb-3 pb-2 border-bottom">CHI TIẾT KHÁCH HÀNG</h5>

      <div className="row g-3">
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 text-center p-3">
            <h6 className="fw-bold text-danger text-uppercase mb-0">{thanhVien.hoTen}</h6>
            <div className="avatar-large">
              <i className="bi bi-person-fill"></i>
            </div>
            <div className="small text-success">MÃ THÀNH VIÊN</div>
            <div className="fw-bold text-success fs-5 mb-2">{thanhVien.maThanhVien}</div>
            <table className="table table-sm small text-start mb-2">
              <tbody>
                <tr>
                  <td className="text-muted">Email</td>
                  <td>{thanhVien.email}</td>
                </tr>
                <tr>
                  <td className="text-muted">SĐT</td>
                  <td>{thanhVien.sdt || 'Chưa cập nhật'}</td>
                </tr>
                <tr>
                  <td className="text-muted">Ngày tham gia</td>
                  <td>{thanhVien.ngayThamGia}</td>
                </tr>
                <tr>
                  <td className="text-muted">Trạng thái</td>
                  <td>
                    <span className={thanhVien.trangThai === 'Bị khóa' ? 'badge bg-danger' : 'badge bg-success'}>
                      {thanhVien.trangThai}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="row g-2 mb-3">
            <div className="col-md-6">
              <div className="stat-card card-red">
                <i className="bi bi-cart-check-fill fs-1 opacity-75"></i>
                <div className="text-end">
                  <div className="stat-number">{soCodeDaMua}</div>
                  <div className="stat-label">Source code đã mua</div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="stat-card card-red">
                <i className="bi bi-wallet2 fs-1 opacity-75"></i>
                <div className="text-end">
                  <div className="stat-number">{tienDaMua.toLocaleString('vi-VN')}đ</div>
                  <div className="stat-label">Số tiền đã mua</div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="stat-card card-green">
                <i className="bi bi-bag-check-fill fs-1 opacity-75"></i>
                <div className="text-end">
                  <div className="stat-number">{soCodeDaBan}</div>
                  <div className="stat-label">Source code đã bán</div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="stat-card card-green">
                <i className="bi bi-cash-coin fs-1 opacity-75"></i>
                <div className="text-end">
                  <div className="stat-number">{tienNhanKhiBan.toLocaleString('vi-VN')}đ</div>
                  <div className="stat-label">Số tiền nhận khi bán code ({PHAN_TRAM_NGUOI_BAN_NHAN}%)</div>
                </div>
              </div>
            </div>
          </div>

          <Link
            to={'/dashboard/quan-tri/khach-hang/' + thanhVien.maThanhVien + '/code-dang-ban'}
            className="btn btn-outline-danger btn-sm fw-bold"
          >
            <i className="bi bi-list-ul me-1"></i> DANH SÁCH SOURCE CODE ĐĂNG BÁN »
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminCustomerDetailPage;
