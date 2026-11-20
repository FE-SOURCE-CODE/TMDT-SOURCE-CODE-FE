import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { capNhatThongTin } from '../../store/slices/walletSlice';

function ProfilePage() {
  const dispatch = useDispatch();
  const wallet = useSelector((state: any) => state?.wallet);
  const thanhVien = wallet?.thanhVien || {
    hoTen: 'NHÂN TRƯƠNG',
    maThanhVien: 'tco185101',
    email: 'nhannhd1004@gmail.com',
    sdt: '',
  };
  const daCapNhatSdt = wallet?.daCapNhatSdt || false;

  const [hoTen, setHoTen] = useState(thanhVien.hoTen);
  const [sdt, setSdt] = useState(thanhVien.sdt || '');
  const [loiThongTin, setLoiThongTin] = useState('');
  const [okThongTin, setOkThongTin] = useState('');

  // state cho form doi mat khau
  const [mkCu, setMkCu] = useState('');
  const [mkMoi, setMkMoi] = useState('');
  const [mkXacNhan, setMkXacNhan] = useState('');
  const [loiMk, setLoiMk] = useState('');
  const [okMk, setOkMk] = useState('');

  // kiem tra so dien thoai co hop le khong
  const kiemTraSdt = (so: string) => {
    const s = so.trim();
    if (s.length !== 10 || !s.startsWith('0')) {
      return false;
    }
    for (let i = 0; i < s.length; i++) {
      if (s[i] < '0' || s[i] > '9') {
        return false;
      }
    }
    return true;
  };

  // luu thong tin ca nhan vao redux
  const handleLuuThongTin = (e: any) => {
    e.preventDefault();
    setLoiThongTin('');
    setOkThongTin('');

    if (!hoTen.trim()) {
      setLoiThongTin('Vui lòng nhập họ và tên');
      return;
    }

    if (!kiemTraSdt(sdt)) {
      setLoiThongTin('Số điện thoại phải gồm đúng 10 chữ số và bắt đầu bằng số 0');
      return;
    }

    dispatch(
      capNhatThongTin({
        hoTen: hoTen.trim().toUpperCase(),
        sdt: sdt.trim(),
      })
    );

    setOkThongTin('Cập nhật thành công! Thanh cảnh báo SĐT ở Trang Tổng Quan đã tự động ẩn.');
  };

  // xu ly doi mat khau
  const handleDoiMatKhau = (e: any) => {
    e.preventDefault();
    setLoiMk('');
    setOkMk('');

    if (!mkCu || !mkMoi || !mkXacNhan) {
      setLoiMk('Vui lòng nhập đầy đủ thông tin mật khẩu');
      return;
    }

    if (mkMoi.length < 6) {
      setLoiMk('Mật khẩu mới phải có ít nhất 6 ký tự');
      return;
    }

    if (mkMoi !== mkXacNhan) {
      setLoiMk('Mật khẩu xác nhận không khớp với mật khẩu mới');
      return;
    }

    setOkMk('Đổi mật khẩu thành công!');
    setMkCu('');
    setMkMoi('');
    setMkXacNhan('');
  };

  return (
    <div className="profile-page">
      {/* duong dan trang */}
      <nav className="mb-3 small">
        <ol className="breadcrumb mb-0">
          <li className="breadcrumb-item">
            <Link to="/" className="text-decoration-none text-muted">
              <i className="bi bi-house-door-fill me-1"></i>Trang chủ
            </Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/dashboard" className="text-decoration-none text-muted">
              Tổng quan
            </Link>
          </li>
          <li className="breadcrumb-item active">Thông tin cá nhân</li>
        </ol>
      </nav>

      <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
        <h5 className="fw-bold text-danger text-uppercase mb-0">
          Thông Tin Tài Khoản
        </h5>
        <span className={daCapNhatSdt ? 'badge bg-success' : 'badge bg-warning text-dark'}>
          {daCapNhatSdt ? 'Đã xác thực SĐT' : 'Chưa cập nhật SĐT'}
        </span>
      </div>

      <div className="row g-3">
        {/* cot trai thong tin tom tat */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 p-3 text-center">
            <div className="avatar-box bg-light rounded-circle mx-auto mb-2 p-3 d-inline-block">
              <i className="bi bi-person-fill fs-1 text-secondary"></i>
            </div>
            <h6 className="fw-bold text-danger mb-1">{thanhVien.hoTen}</h6>
            <div className="small text-muted mb-2">
              Mã thành viên: <b className="text-success">{thanhVien.maThanhVien}</b>
            </div>
            <div className="small text-start border-top pt-2">
              <div className="mb-1">
                <span className="text-muted">Email: </span>
                <b>{thanhVien.email}</b>
              </div>
              <div>
                <span className="text-muted">Số điện thoại: </span>
                <b>{thanhVien.sdt || '(Chưa cập nhật)'}</b>
              </div>
            </div>
            <div className="mt-3">
              <Link to="/dashboard" className="btn btn-outline-danger btn-sm w-100">
                <i className="bi bi-arrow-left me-1"></i>Về trang Tổng quan
              </Link>
            </div>
          </div>
        </div>

        {/* cot phai 2 form cap nhat */}
        <div className="col-lg-8">
          {/* form thong tin ca nhan */}
          <div className="card shadow-sm border-0 p-3 mb-3">
            <h6 className="fw-bold text-dark mb-3">
              <i className="bi bi-person-lines-fill me-2 text-danger"></i>Cập nhật thông tin cá nhân
            </h6>

            {loiThongTin && (
              <div className="alert alert-danger py-2 small">{loiThongTin}</div>
            )}
            {okThongTin && (
              <div className="alert alert-success py-2 small">{okThongTin}</div>
            )}

            <form onSubmit={handleLuuThongTin} className="small">
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-bold">Họ và tên</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={hoTen}
                    onChange={(e) => setHoTen(e.target.value)}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-bold">Email đăng ký</label>
                  <input
                    type="email"
                    className="form-control form-control-sm bg-light"
                    value={thanhVien.email}
                    disabled
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-bold">
                    Số điện thoại <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="VD: 0912345678"
                    value={sdt}
                    onChange={(e) => setSdt(e.target.value)}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-bold">Mã thành viên</label>
                  <input
                    type="text"
                    className="form-control form-control-sm bg-light"
                    value={thanhVien.maThanhVien}
                    disabled
                  />
                </div>

                <div className="col-12">
                  <button type="submit" className="btn btn-success btn-sm fw-bold px-4">
                    <i className="bi bi-check2-circle me-1"></i>Lưu thông tin
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* form doi mat khau */}
          <div className="card shadow-sm border-0 p-3">
            <h6 className="fw-bold text-dark mb-3">
              <i className="bi bi-shield-lock-fill me-2 text-warning"></i>Đổi mật khẩu
            </h6>

            {loiMk && (
              <div className="alert alert-danger py-2 small">{loiMk}</div>
            )}
            {okMk && (
              <div className="alert alert-success py-2 small">{okMk}</div>
            )}

            <form onSubmit={handleDoiMatKhau} className="small">
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label fw-bold">Mật khẩu hiện tại</label>
                  <input
                    type="password"
                    className="form-control form-control-sm"
                    placeholder="Nhập mật khẩu cũ"
                    value={mkCu}
                    onChange={(e) => setMkCu(e.target.value)}
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-bold">Mật khẩu mới</label>
                  <input
                    type="password"
                    className="form-control form-control-sm"
                    placeholder="Ít nhất 6 ký tự"
                    value={mkMoi}
                    onChange={(e) => setMkMoi(e.target.value)}
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-bold">Nhập lại mật khẩu mới</label>
                  <input
                    type="password"
                    className="form-control form-control-sm"
                    placeholder="Nhập lại mật khẩu mới"
                    value={mkXacNhan}
                    onChange={(e) => setMkXacNhan(e.target.value)}
                  />
                </div>

                <div className="col-12">
                  <button type="submit" className="btn btn-warning btn-sm fw-bold px-4">
                    <i className="bi bi-key-fill me-1"></i>Đổi mật khẩu
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
