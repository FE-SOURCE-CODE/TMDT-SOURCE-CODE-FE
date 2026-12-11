import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';

function AdminCustomerCodesPage() {
  const { maThanhVien } = useParams();
  const danhSachThanhVien = useSelector((state: RootState) => state.admin.danhSachThanhVien);
  const danhSachUpload = useSelector((state: RootState) => state.seller.danhSachUpload);

  const [tabDangChon, setTabDangChon] = useState('Tất cả');

  const thanhVien = danhSachThanhVien.find((item) => item.maThanhVien === maThanhVien);
  const tenThanhVien = thanhVien ? thanhVien.hoTen : maThanhVien;

  // giống bảng Code upload nhưng lấy code của thành viên đang xem
  const codeCuaThanhVien = danhSachUpload.filter((code) => code.maNguoiBan === maThanhVien);
  const cacTab = ['Tất cả', 'Đang đăng bán', 'Đang chờ duyệt', 'Bị từ chối', 'Bị hủy'];

  const demTheoTab = (tab) => {
    if (tab === 'Tất cả') {
      return codeCuaThanhVien.length;
    }
    return codeCuaThanhVien.filter((code) => code.trangThai === tab).length;
  };

  const danhSachHienThi = codeCuaThanhVien
    .filter((code) => tabDangChon === 'Tất cả' || code.trangThai === tabDangChon)
    .sort((a, b) => b.ngayDang.localeCompare(a.ngayDang));

  const mauTrangThai = (trangThai) => {
    if (trangThai === 'Đang đăng bán') {
      return 'badge bg-success';
    }
    if (trangThai === 'Đang chờ duyệt') {
      return 'badge bg-warning text-dark';
    }
    return 'badge bg-danger';
  };

  return (
    <div className="admin-page">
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
          <li className="breadcrumb-item">
            <Link to={'/dashboard/quan-tri/khach-hang/' + maThanhVien} className="text-decoration-none text-muted">
              {tenThanhVien}
            </Link>
          </li>
          <li className="breadcrumb-item active">Code đăng bán</li>
        </ol>
      </nav>

      <div className="card shadow-sm border-0">
        <div className="card-header bg-white py-2">
          <span className="fw-bold small text-uppercase">Code đăng bán</span>
          <span className="text-muted small ms-2">
            của {tenThanhVien} ({maThanhVien})
          </span>
        </div>
        <div className="card-body">
          <ul className="nav nav-tabs small mb-3">
            {cacTab.map((tab) => (
              <li className="nav-item" key={tab}>
                <button
                  type="button"
                  className={tabDangChon === tab ? 'nav-link active' : 'nav-link'}
                  onClick={() => setTabDangChon(tab)}
                >
                  {tab} <span className="badge bg-danger rounded-pill">{demTheoTab(tab)}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="table-responsive">
            <table className="table table-bordered table-hover small align-middle mb-0">
              <thead className="table-light text-uppercase">
                <tr>
                  <th>Ngày upload</th>
                  <th>Mã code</th>
                  <th>Ảnh</th>
                  <th>Source code</th>
                  <th>Thông báo</th>
                  <th>Trạng thái</th>
                  <th className="text-end">Phí download</th>
                  <th className="text-center">Download</th>
                  <th className="text-center">Lượt xem</th>
                </tr>
              </thead>
              <tbody>
                {danhSachHienThi.map((code) => (
                  <tr key={code.maCode}>
                    <td className="text-muted">{code.ngayDang}</td>
                    <td>{code.maCode}</td>
                    <td>
                      <img src={code.anh || '/favicon.png'} alt={code.tenCode} className="anh-nho" />
                    </td>
                    <td>
                      <Link to={'/code/' + code.maCode} className="fw-bold text-decoration-none">
                        {code.tenCode}
                      </Link>
                    </td>
                    <td className="text-danger">{code.lyDoTuChoi}</td>
                    <td>
                      <span className={mauTrangThai(code.trangThai)}>{code.trangThai}</span>
                    </td>
                    <td className="text-end fw-bold text-danger">{code.phiTai.toLocaleString('vi-VN')}đ</td>
                    <td className="text-center">{code.luotTai || 0}</td>
                    <td className="text-center">{code.luotXem || 0}</td>
                  </tr>
                ))}

                {danhSachHienThi.length === 0 && (
                  <tr>
                    <td colSpan={9} className="text-center text-muted py-4 small">
                      Chưa có code nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="text-muted small mt-2">Tổng số {danhSachHienThi.length} CODE</div>
        </div>
      </div>
    </div>
  );
}

export default AdminCustomerCodesPage;
