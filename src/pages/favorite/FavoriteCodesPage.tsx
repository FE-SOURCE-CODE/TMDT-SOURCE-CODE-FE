import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { boYeuThich } from '../../store/slices/walletSlice';
import { doiYeuThich } from '../../store/slices/detailSlice';

function FavoriteCodesPage() {
  const dispatch = useDispatch();
  const wallet = useSelector((state: any) => state?.wallet);
  const detail = useSelector((state: any) => state?.detail);

  const codeYeuThichWallet = wallet?.codeYeuThich || [];
  const maYeuThichDetail = detail?.danhSachYeuThich || [];
  const tatCaCodeDetail = detail?.danhSachCode || [];

  const [tuKhoa, setTuKhoa] = useState('');

  // gop danh sach yeu thich tu wallet va detailSlice, tranh trung lap
  const danhSachGop: any[] = [];
  for (let i = 0; i < codeYeuThichWallet.length; i++) {
    danhSachGop.push(codeYeuThichWallet[i]);
  }

  for (let i = 0; i < maYeuThichDetail.length; i++) {
    const ma = maYeuThichDetail[i];
    let daCo = false;
    for (let j = 0; j < danhSachGop.length; j++) {
      if (danhSachGop[j].maCode === ma) {
        daCo = true;
        break;
      }
    }
    if (!daCo) {
      for (let k = 0; k < tatCaCodeDetail.length; k++) {
        if (tatCaCodeDetail[k].maCode === ma) {
          danhSachGop.push(tatCaCodeDetail[k]);
          break;
        }
      }
    }
  }

  // loc theo tu khoa tim kiem
  const key = tuKhoa.toLowerCase().trim();
  const danhSachHienThi: any[] = [];
  for (let i = 0; i < danhSachGop.length; i++) {
    const item = danhSachGop[i];
    const khopTen = (item.tenCode || '').toLowerCase().includes(key);
    const khopMa = (item.maCode || '').toLowerCase().includes(key);
    if (khopTen || khopMa) {
      danhSachHienThi.push(item);
    }
  }

  // xu ly bo thich code
  const handleBoThich = (maCode: string) => {
    dispatch(boYeuThich(maCode));
    if (maYeuThichDetail.includes(maCode)) {
      dispatch(doiYeuThich(maCode));
    }
  };

  return (
    <div className="favorite-codes">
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
          <li className="breadcrumb-item active">Code yêu thích</li>
        </ol>
      </nav>

      <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
        <h5 className="fw-bold text-danger text-uppercase mb-0">
          Danh Sách Code Yêu Thích
        </h5>
        <span className="badge bg-success">
          Đã lưu: {danhSachGop.length} code
        </span>
      </div>

      {/* thanh tim kiem */}
      <div className="card shadow-sm border-0 p-3 mb-3">
        <div className="row g-2 align-items-center">
          <div className="col-md-7 small text-muted">
            Lưu lại những mã nguồn bạn quan tâm để xem lại hoặc tải về sau.
          </div>
          <div className="col-md-5">
            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="Tìm tên source code hoặc mã code..."
              value={tuKhoa}
              onChange={(e) => setTuKhoa(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* danh sach the code yeu thich */}
      <div className="row g-3">
        {danhSachHienThi.map((item: any) => (
          <div key={item.maCode} className="col-md-6 col-lg-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body d-flex flex-column justify-content-between p-3">
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="badge bg-secondary">{item.maCode}</span>
                    <span className="small text-muted">
                      {item.ngonNgu || item.danhMuc}
                    </span>
                  </div>

                  <div className="d-flex gap-2 mb-2">
                    <img
                      src={item.anh || '/favicon.png'}
                      alt={item.tenCode}
                      className="anh-code-nho"
                    />
                    <Link
                      to={'/code/' + item.maCode}
                      className="fw-bold text-dark text-decoration-none small"
                    >
                      {item.tenCode}
                    </Link>
                  </div>

                  <div className="small text-muted mb-2">
                    Người bán: <b>{item.nguoiBan || 'CODE VN'}</b>
                  </div>
                </div>

                <div className="border-top pt-2 d-flex justify-content-between align-items-center">
                  <span className="fw-bold text-danger">
                    {Number(item.phiTai) === 0
                      ? 'Miễn phí'
                      : Number(item.phiTai).toLocaleString() + 'đ'}
                  </span>

                  <div className="d-flex gap-1">
                    <Link
                      to={'/code/' + item.maCode}
                      className="btn btn-success btn-sm"
                    >
                      Chi tiết
                    </Link>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleBoThich(item.maCode)}
                    >
                      <i className="bi bi-heartbreak-fill me-1"></i>Bỏ thích
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {danhSachHienThi.length === 0 && (
          <div className="col-12">
            <div className="card shadow-sm border-0 p-4 text-center text-muted small">
              <i className="bi bi-heart fs-1 text-secondary mb-2"></i>
              <div>Chưa có mã nguồn nào trong danh sách yêu thích</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default FavoriteCodesPage;
