import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { rutTien, huyRutTien } from '../../store/slices/walletSlice';

function WithdrawPage() {
  const dispatch = useDispatch();
  const wallet = useSelector((state: any) => state?.wallet);
  const soDu = wallet?.soDu || { taiKhoan: 0, tamGiu: 0, khaDung: 0 };
  const lichSuRutTien = wallet?.lichSuRutTien || [];

  const [nganHang, setNganHang] = useState('MBBank');
  const [soTaiKhoan, setSoTaiKhoan] = useState('');
  const [chuTaiKhoan, setChuTaiKhoan] = useState('');
  const [soTienRut, setSoTienRut] = useState(100000);
  const [loiForm, setLoiForm] = useState('');
  const [thongBaoOk, setThongBaoOk] = useState('');

  const dsNganHang = [
    'MBBank',
    'Vietcombank',
    'Techcombank',
    'ACB',
    'BIDV',
    'VietinBank',
    'TPBank',
  ];

  // tinh tong tien da rut khong tinh don da huy
  let tongDaRut = 0;
  for (let i = 0; i < lichSuRutTien.length; i++) {
    if (lichSuRutTien[i].trangThai !== 'Đã hủy') {
      tongDaRut += Number(lichSuRutTien[i].soTien);
    }
  }

  // xu ly gui yeu cau rut tien
  const handleGuiYeuCau = (e: any) => {
    e.preventDefault();
    setLoiForm('');
    setThongBaoOk('');

    if (!soTaiKhoan.trim()) {
      setLoiForm('Vui lòng nhập số tài khoản ngân hàng nhận tiền');
      return;
    }

    if (!chuTaiKhoan.trim()) {
      setLoiForm('Vui lòng nhập tên chủ tài khoản ngân hàng');
      return;
    }

    const tien = Number(soTienRut);
    if (isNaN(tien) || tien < 50000) {
      setLoiForm('Số tiền rút tối thiểu là 50.000đ');
      return;
    }

    // kiem tra khong duoc rut vuot qua so du kha dung
    if (tien > Number(soDu.khaDung)) {
      setLoiForm('Số dư khả dụng không đủ! Tiền đang tạm giữ không thể rút.');
      return;
    }

    dispatch(
      rutTien({
        nganHang: nganHang,
        soTaiKhoan: soTaiKhoan.trim(),
        chuTaiKhoan: chuTaiKhoan.trim().toUpperCase(),
        soTien: tien,
      })
    );

    setThongBaoOk('Đã gửi yêu cầu rút ' + tien.toLocaleString() + 'đ thành công! Đang chờ duyệt.');
    setSoTaiKhoan('');
    setChuTaiKhoan('');
  };

  // huy don rut tien dang cho duyet
  const handleHuyRut = (id: string) => {
    dispatch(huyRutTien(id));
  };

  return (
    <div className="withdraw-page">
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
          <li className="breadcrumb-item active">Rút tiền</li>
        </ol>
      </nav>

      <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
        <h5 className="fw-bold text-danger text-uppercase mb-0">
          Rút Tiền Về Tài Khoản Ngân Hàng
        </h5>
        <span className="badge bg-success">
          Khả dụng: {Number(soDu.khaDung).toLocaleString()}đ
        </span>
      </div>

      {/* 3 o thong ke so du */}
      <div className="row g-2 mb-3">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 p-3">
            <div className="small text-muted">Số dư khả dụng (Được rút)</div>
            <div className="fs-5 fw-bold text-success">
              {Number(soDu.khaDung).toLocaleString()}đ
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 p-3">
            <div className="small text-muted">Tiền đang tạm giữ (Chưa rút được)</div>
            <div className="fs-5 fw-bold text-warning">
              {Number(soDu.tamGiu).toLocaleString()}đ
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 p-3">
            <div className="small text-muted">Tổng tiền đã yêu cầu rút</div>
            <div className="fs-5 fw-bold text-danger">
              {Number(tongDaRut).toLocaleString()}đ
            </div>
          </div>
        </div>
      </div>

      {/* form nhap thong tin rut tien */}
      <div className="card shadow-sm border-0 p-3 mb-4">
        <h6 className="fw-bold text-dark mb-3">
          <i className="bi bi-bank me-2 text-danger"></i>Tạo lệnh rút tiền ATM / Ngân hàng
        </h6>

        {loiForm && (
          <div className="alert alert-danger py-2 small">{loiForm}</div>
        )}
        {thongBaoOk && (
          <div className="alert alert-success py-2 small">{thongBaoOk}</div>
        )}

        <form onSubmit={handleGuiYeuCau}>
          <div className="row g-3 small">
            <div className="col-md-4">
              <label className="form-label fw-bold">Ngân hàng nhận tiền</label>
              <select
                className="form-select form-select-sm"
                value={nganHang}
                onChange={(e) => setNganHang(e.target.value)}
              >
                {dsNganHang.map((nh) => (
                  <option key={nh} value={nh}>
                    {nh}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label fw-bold">Số tài khoản</label>
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Nhập số tài khoản ngân hàng..."
                value={soTaiKhoan}
                onChange={(e) => setSoTaiKhoan(e.target.value)}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-bold">Tên chủ tài khoản</label>
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="VD: TRUONG TRONG NHAN"
                value={chuTaiKhoan}
                onChange={(e) => setChuTaiKhoan(e.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold">Số tiền muốn rút (VNĐ)</label>
              <input
                type="number"
                className="form-control form-control-sm"
                value={soTienRut}
                onChange={(e) => setSoTienRut(Number(e.target.value))}
              />
              <div className="d-flex flex-wrap gap-1 mt-2">
                {[50000, 100000, 200000].map((muc) => (
                  <button
                    key={muc}
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => setSoTienRut(muc)}
                  >
                    {muc.toLocaleString()}đ
                  </button>
                ))}
                <button
                  type="button"
                  className="btn btn-outline-success btn-sm"
                  onClick={() => setSoTienRut(Number(soDu.khaDung))}
                >
                  Rút hết khả dụng
                </button>
              </div>
            </div>

            <div className="col-md-6 d-flex align-items-end">
              <div className="alert alert-warning py-2 px-3 mb-0 w-100 small">
                <i className="bi bi-info-circle-fill me-1 text-warning"></i>
                Chỉ được rút trong phạm vi <b>Số dư khả dụng</b>. Số tiền rút tối thiểu <b>50.000đ</b>, xử lý trong 24h.
              </div>
            </div>

            <div className="col-12">
              <button type="submit" className="btn btn-danger btn-sm fw-bold px-4">
                <i className="bi bi-send-fill me-1"></i>Gửi yêu cầu rút tiền
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* bang lich su rut tien */}
      <div className="card shadow-sm border-0">
        <div className="card-header bg-white py-2 fw-bold small text-uppercase">
          Lịch sử rút tiền
        </div>
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0 small">
            <thead className="table-light">
              <tr>
                <th className="text-center">STT</th>
                <th>Mã GD</th>
                <th>Ngày yêu cầu</th>
                <th>Thông tin ngân hàng</th>
                <th className="text-end">Số tiền</th>
                <th className="text-center">Trạng thái</th>
                <th className="text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {lichSuRutTien.map((item: any, index: number) => (
                <tr key={item.id}>
                  <td className="text-center text-muted">{index + 1}</td>
                  <td className="fw-bold">{item.id}</td>
                  <td className="text-muted">{item.ngay}</td>
                  <td>
                    <div className="fw-bold">{item.nganHang} - {item.soTaiKhoan}</div>
                    <div className="text-muted">{item.chuTaiKhoan}</div>
                  </td>
                  <td className="text-end fw-bold text-danger">
                    -{Number(item.soTien).toLocaleString()}đ
                  </td>
                  <td className="text-center">
                    <span
                      className={
                        item.trangThai === 'Đã chuyển khoản'
                          ? 'badge bg-success'
                          : item.trangThai === 'Chờ duyệt'
                          ? 'badge bg-warning text-dark'
                          : 'badge bg-secondary'
                      }
                    >
                      {item.trangThai}
                    </span>
                  </td>
                  <td className="text-center">
                    {item.trangThai === 'Chờ duyệt' ? (
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleHuyRut(item.id)}
                      >
                        Hủy yêu cầu
                      </button>
                    ) : (
                      <span className="text-muted">-</span>
                    )}
                  </td>
                </tr>
              ))}

              {lichSuRutTien.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-4 text-muted">
                    Chưa có giao dịch rút tiền nào
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default WithdrawPage;
