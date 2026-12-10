import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { doiTrangThaiThanhVien } from '../../store/slices/adminSlice';

function AdminCustomersPage() {
  const dispatch = useDispatch();
  const danhSachThanhVien = useSelector((state: RootState) => state.admin.danhSachThanhVien);

  const [tabDangChon, setTabDangChon] = useState('Tất cả');
  const [tuKhoa, setTuKhoa] = useState('');

  const soHoatDong = danhSachThanhVien.filter((thanhVien) => thanhVien.trangThai === 'Hoạt động').length;
  const soBiKhoa = danhSachThanhVien.filter((thanhVien) => thanhVien.trangThai === 'Bị khóa').length;

  const tuKhoaTim = tuKhoa.trim().toLowerCase();
  const danhSachLoc = danhSachThanhVien.filter((thanhVien) => {
    if (tabDangChon !== 'Tất cả' && thanhVien.trangThai !== tabDangChon) {
      return false;
    }
    const khopTen = thanhVien.hoTen.toLowerCase().includes(tuKhoaTim);
    const khopMa = thanhVien.maThanhVien.toLowerCase().includes(tuKhoaTim);
    return khopTen || khopMa;
  });

  const doiTrangThai = (thanhVien) => {
    // khóa thì hỏi lại vì thành viên sẽ không dùng được tài khoản, mở khóa thì làm luôn
    if (thanhVien.trangThai === 'Hoạt động') {
      const dongY = window.confirm('Khóa tài khoản ' + thanhVien.hoTen + ' (' + thanhVien.maThanhVien + ')?');
      if (!dongY) {
        return;
      }
    }
    dispatch(doiTrangThaiThanhVien(thanhVien.maThanhVien));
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
          <li className="breadcrumb-item active">Quản lý khách hàng</li>
        </ol>
      </nav>

      <div className="card shadow-sm border-0">
        <div className="card-header bg-white d-flex justify-content-between align-items-center py-2">
          <div>
            <span className="fw-bold small text-uppercase">Quản lý khách hàng</span>
            <span className="text-muted small ms-2">Danh sách thành viên</span>
          </div>
          <input
            type="text"
            className="form-control form-control-sm o-tim-kiem"
            placeholder="Tìm tên hoặc ID"
            value={tuKhoa}
            onChange={(e) => setTuKhoa(e.target.value)}
          />
        </div>
        <div className="card-body">
          <ul className="nav nav-tabs small mb-3">
            <li className="nav-item">
              <button
                type="button"
                className={tabDangChon === 'Tất cả' ? 'nav-link active' : 'nav-link'}
                onClick={() => setTabDangChon('Tất cả')}
              >
                Tất cả <span className="badge bg-danger rounded-pill">{danhSachThanhVien.length}</span>
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={tabDangChon === 'Hoạt động' ? 'nav-link active' : 'nav-link'}
                onClick={() => setTabDangChon('Hoạt động')}
              >
                Hoạt động <span className="badge bg-success rounded-pill">{soHoatDong}</span>
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={tabDangChon === 'Bị khóa' ? 'nav-link active' : 'nav-link'}
                onClick={() => setTabDangChon('Bị khóa')}
              >
                Bị khóa <span className="badge bg-danger rounded-pill">{soBiKhoa}</span>
              </button>
            </li>
          </ul>

          <div className="table-responsive">
            <table className="table table-bordered table-hover small align-middle mb-0">
              <thead className="table-light text-uppercase">
                <tr>
                  <th>ID</th>
                  <th>Tên</th>
                  <th>Trạng thái</th>
                  <th className="text-center">
                    <i className="bi bi-gear-fill"></i>
                  </th>
                </tr>
              </thead>
              <tbody>
                {danhSachLoc.map((thanhVien) => (
                  <tr key={thanhVien.maThanhVien}>
                    <td>{thanhVien.maThanhVien}</td>
                    <td className="fw-bold">{thanhVien.hoTen}</td>
                    <td>
                      <span className={thanhVien.trangThai === 'Bị khóa' ? 'badge bg-danger' : 'badge bg-success'}>
                        {thanhVien.trangThai}
                      </span>
                    </td>
                    <td className="text-center text-nowrap">
                      <Link
                        to={'/dashboard/quan-tri/khach-hang/' + thanhVien.maThanhVien}
                        className="btn btn-outline-secondary btn-sm me-1"
                      >
                        Chi tiết
                      </Link>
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
                  </tr>
                ))}

                {danhSachLoc.length === 0 && (
                  <tr>
                    <td colSpan={4} className="text-center text-muted py-4 small">
                      Không tìm thấy thành viên nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="text-muted small mt-2">Tổng số {danhSachLoc.length} THÀNH VIÊN</div>
        </div>
      </div>
    </div>
  );
}

export default AdminCustomersPage;
