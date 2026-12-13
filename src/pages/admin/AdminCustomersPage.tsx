import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { doiTrangThaiThanhVien } from '../../store/slices/adminSlice';

function AdminCustomersPage() {
  const dispatch = useDispatch();
  const danhSachThanhVien = useSelector((state: RootState) => state.admin.danhSachThanhVien);
  const tatCaLanBan = useSelector((state: RootState) => state.admin.lichSuBan);
  const danhSachUpload = useSelector((state: RootState) => state.seller.danhSachUpload);

  const [tabDangChon, setTabDangChon] = useState('Tất cả');
  // thành viên đang xem chi tiết, null là đang đóng popup
  const [thanhVienDangXem, setThanhVienDangXem] = useState(null);
  // thành viên đang chờ xác nhận khóa, null là đang đóng popup
  const [thanhVienCanKhoa, setThanhVienCanKhoa] = useState(null);

  const [bayGio] = useState(() => new Date().toLocaleString('sv-SE'));
  const lichSuBan = tatCaLanBan.filter((lanBan) => lanBan.ngayBan <= bayGio);

  const soHoatDong = danhSachThanhVien.filter((thanhVien) => thanhVien.trangThai === 'Hoạt động').length;
  const soBiKhoa = danhSachThanhVien.filter((thanhVien) => thanhVien.trangThai === 'Bị khóa').length;

  const danhSachLoc = danhSachThanhVien.filter((thanhVien) => {
    if (tabDangChon === 'Tất cả') {
      return true;
    }
    return thanhVien.trangThai === tabDangChon;
  });

  const doiTrangThai = (thanhVien) => {
    if (thanhVien.trangThai === 'Hoạt động') {
      setThanhVienCanKhoa(thanhVien);
      return;
    }
    dispatch(doiTrangThaiThanhVien(thanhVien.maThanhVien));
  };

  const xacNhanKhoa = () => {
    dispatch(doiTrangThaiThanhVien(thanhVienCanKhoa.maThanhVien));
    setThanhVienCanKhoa(null);
  };

  let soCodeDaMua = 0;
  let tienDaMua = 0;
  let soCodeDaBan = 0;
  let soCodeDangBan = 0;
  if (thanhVienDangXem) {
    for (let i = 0; i < lichSuBan.length; i++) {
      const lanBan = lichSuBan[i];
      if (lanBan.maNguoiMua === thanhVienDangXem.maThanhVien) {
        soCodeDaMua += lanBan.soLuong;
        tienDaMua += lanBan.gia * lanBan.soLuong;
      }
      if (lanBan.maNguoiBan === thanhVienDangXem.maThanhVien) {
        soCodeDaBan += lanBan.soLuong;
      }
    }
    soCodeDangBan = danhSachUpload.filter(
      (code) => code.maNguoiBan === thanhVienDangXem.maThanhVien && code.trangThai === 'Đang đăng bán'
    ).length;
  }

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
          <li className="breadcrumb-item active">Quản lý khách hàng</li>
        </ol>
      </nav>

      <div className="card shadow-sm border-0">
        <div className="card-header bg-white d-flex justify-content-between align-items-center py-2">
          <div>
            <span className="fw-bold small text-uppercase">Quản lý khách hàng</span>
            <span className="text-muted small ms-2">Quản lý tài khoản của tất cả thành viên</span>
          </div>
          <input
            type="text"
            className="form-control form-control-sm w-auto rounded-0"
            placeholder="Tìm tên, mã, email, SĐT..."
          />
        </div>
        <div className="card-body">
          <ul className="nav nav-tabs small">
            <li className="nav-item">
              <button
                type="button"
                className={tabDangChon === 'Tất cả' ? 'nav-link active' : 'nav-link bg-light'}
                onClick={() => setTabDangChon('Tất cả')}
              >
                Tất cả ({danhSachThanhVien.length})
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={tabDangChon === 'Hoạt động' ? 'nav-link active' : 'nav-link bg-light'}
                onClick={() => setTabDangChon('Hoạt động')}
              >
                Hoạt động ({soHoatDong})
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={tabDangChon === 'Bị khóa' ? 'nav-link active' : 'nav-link bg-light'}
                onClick={() => setTabDangChon('Bị khóa')}
              >
                Bị khóa ({soBiKhoa})
              </button>
            </li>
          </ul>

          <div className="table-responsive">
            <table className="table table-bordered table-hover small align-middle mb-0">
              <thead className="table-light text-uppercase">
                <tr>
                  <th>Mã</th>
                  <th>Họ tên</th>
                  <th>Email</th>
                  <th>SĐT</th>
                  <th>Ngày tham gia</th>
                  <th>Trạng thái</th>
                  <th className="text-center">Thao tác</th>
                  <th className="text-center">Chi tiết</th>
                </tr>
              </thead>
              <tbody>
                {danhSachLoc.map((thanhVien) => (
                  <tr key={thanhVien.maThanhVien}>
                    <td>{thanhVien.maThanhVien}</td>
                    <td className="fw-bold">{thanhVien.hoTen}</td>
                    <td>{thanhVien.email}</td>
                    <td>{thanhVien.sdt || 'Chưa cập nhật'}</td>
                    <td className="text-muted">{thanhVien.ngayThamGia}</td>
                    <td>
                      <span className={thanhVien.trangThai === 'Bị khóa' ? 'badge bg-danger' : 'badge bg-success'}>
                        {thanhVien.trangThai}
                      </span>
                    </td>
                    <td className="text-center text-nowrap">
                      <button
                        type="button"
                        className={thanhVien.trangThai === 'Bị khóa' ? 'btn btn-outline-success btn-sm' : 'btn btn-outline-danger btn-sm'}
                        onClick={() => doiTrangThai(thanhVien)}
                      >
                        {thanhVien.trangThai === 'Bị khóa' ? (
                          <span>
                            <i className="bi bi-unlock-fill"></i> Mở khóa
                          </span>
                        ) : (
                          <span>
                            <i className="bi bi-lock-fill"></i> Khóa
                          </span>
                        )}
                      </button>
                    </td>
                    <td className="text-center">
                      <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => setThanhVienDangXem(thanhVien)}
                      >
                        <i className="bi bi-eye"></i> Chi tiết
                      </button>
                    </td>
                  </tr>
                ))}

                {danhSachLoc.length === 0 && (
                  <tr>
                    <td colSpan={8} className="text-center text-muted py-4 small">
                      Chưa có thành viên nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="text-muted small mt-2">Tổng số {danhSachLoc.length} THÀNH VIÊN</div>
        </div>
      </div>

      {thanhVienDangXem && (
        <div className="modal d-block nen-modal" onClick={() => setThanhVienDangXem(null)}>
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header py-2">
                <h6 className="modal-title fw-bold text-danger">THÔNG TIN KHÁCH HÀNG</h6>
                <button type="button" className="btn-close" onClick={() => setThanhVienDangXem(null)}></button>
              </div>
              <div className="modal-body small">
                <div className="text-center mb-3">
                  <div className="avatar-large">
                    <i className="bi bi-person-fill"></i>
                  </div>
                  <div className="fw-bold text-danger text-uppercase">{thanhVienDangXem.hoTen}</div>
                  <div className="text-success fw-bold">{thanhVienDangXem.maThanhVien}</div>
                </div>

                <table className="table table-sm small mb-3">
                  <tbody>
                    <tr>
                      <td className="text-muted">Email</td>
                      <td>{thanhVienDangXem.email}</td>
                    </tr>
                    <tr>
                      <td className="text-muted">SĐT</td>
                      <td>{thanhVienDangXem.sdt || 'Chưa cập nhật'}</td>
                    </tr>
                    <tr>
                      <td className="text-muted">Ngày tham gia</td>
                      <td>{thanhVienDangXem.ngayThamGia}</td>
                    </tr>
                    <tr>
                      <td className="text-muted">Trạng thái</td>
                      <td>
                        <span className={thanhVienDangXem.trangThai === 'Bị khóa' ? 'badge bg-danger' : 'badge bg-success'}>
                          {thanhVienDangXem.trangThai}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>

                <div className="row g-2 text-center">
                  <div className="col-6">
                    <div className="o-doanh-thu">
                      <div className="text-muted">Code đã mua</div>
                      <div className="fw-bold text-danger fs-5">{soCodeDaMua}</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="o-doanh-thu">
                      <div className="text-muted">Tiền đã mua</div>
                      <div className="fw-bold text-danger fs-5">{tienDaMua.toLocaleString('vi-VN')}đ</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="o-doanh-thu">
                      <div className="text-muted">Code đã bán</div>
                      <div className="fw-bold text-success fs-5">{soCodeDaBan}</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="o-doanh-thu">
                      <div className="text-muted">Code đang đăng bán</div>
                      <div className="fw-bold text-success fs-5">{soCodeDangBan}</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer py-2">
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setThanhVienDangXem(null)}>
                  Đóng
                </button>
                <Link
                  to={'/dashboard/quan-tri/khach-hang/' + thanhVienDangXem.maThanhVien}
                  className="btn btn-danger btn-sm fw-bold"
                >
                  XEM TRANG CHI TIẾT
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {thanhVienCanKhoa && (
        <div className="modal d-block nen-modal" onClick={() => setThanhVienCanKhoa(null)}>
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header py-2">
                <h6 className="modal-title fw-bold text-danger">XÁC NHẬN KHÓA</h6>
                <button type="button" className="btn-close" onClick={() => setThanhVienCanKhoa(null)}></button>
              </div>
              <div className="modal-body small">
                Bạn có muốn khóa tài khoản <b>{thanhVienCanKhoa.hoTen}</b> ({thanhVienCanKhoa.maThanhVien}) không?
              </div>
              <div className="modal-footer py-2">
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setThanhVienCanKhoa(null)}>
                  Hủy
                </button>
                <button type="button" className="btn btn-danger btn-sm fw-bold" onClick={xacNhanKhoa}>
                  KHÓA
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminCustomersPage;
