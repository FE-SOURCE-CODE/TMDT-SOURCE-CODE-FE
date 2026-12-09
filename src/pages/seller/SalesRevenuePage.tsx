import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';

// web giữ lại 30% mỗi lần bán, người bán nhận 70%
const PHAN_TRAM_PHI_WEB = 30;

function SalesRevenuePage() {
  const lichSuBan = useSelector((state: RootState) => state.seller.lichSuBan);

  // mới bán gần đây hiện lên trước
  const danhSachBan = [...lichSuBan].sort((a, b) => b.ngayBan.localeCompare(a.ngayBan));

  let tongDoanhThu = 0;
  let tongPhiWeb = 0;
  for (let i = 0; i < danhSachBan.length; i++) {
    tongDoanhThu += danhSachBan[i].phiTai;
    tongPhiWeb += (danhSachBan[i].phiTai * PHAN_TRAM_PHI_WEB) / 100;
  }
  const tongThucNhan = tongDoanhThu - tongPhiWeb;

  return (
    <div className="sales-revenue">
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
          <li className="breadcrumb-item active">Doanh thu bán code</li>
        </ol>
      </nav>

      <h5 className="fw-bold text-danger mb-3 pb-2 border-bottom">DOANH THU BÁN CODE</h5>

      <div className="row g-2 mb-3">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 p-3 the-do">
            <div className="small text-muted">Tổng doanh thu ({danhSachBan.length} lượt bán)</div>
            <div className="so-tien text-danger">{tongDoanhThu.toLocaleString('vi-VN')}đ</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0 p-3 the-cam">
            <div className="small text-muted">Phí web giữ lại {PHAN_TRAM_PHI_WEB}%</div>
            <div className="so-tien text-warning">{tongPhiWeb.toLocaleString('vi-VN')}đ</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0 p-3 the-xanh">
            <div className="small text-muted">Bạn thực nhận {100 - PHAN_TRAM_PHI_WEB}%</div>
            <div className="so-tien text-success">{tongThucNhan.toLocaleString('vi-VN')}đ</div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-header bg-white py-2">
          <span className="fw-bold small text-uppercase">Lịch sử bán code</span>
        </div>
        <div className="table-responsive">
          <table className="table table-bordered table-hover small align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="text-center">STT</th>
                <th>Ngày bán</th>
                <th>Mã code</th>
                <th>Source code</th>
                <th>Người mua</th>
                <th className="text-end">Phí download</th>
                <th className="text-end">Phí web</th>
                <th className="text-end">Thực nhận</th>
              </tr>
            </thead>
            <tbody>
              {danhSachBan.map((lanBan, index) => {
                const phiWeb = (lanBan.phiTai * PHAN_TRAM_PHI_WEB) / 100;
                return (
                  <tr key={lanBan.id}>
                    <td className="text-center text-muted">{index + 1}</td>
                    <td className="text-muted">{lanBan.ngayBan}</td>
                    <td>{lanBan.maCode}</td>
                    <td className="fw-bold">{lanBan.tenCode}</td>
                    <td>{lanBan.nguoiMua}</td>
                    <td className="text-end">{lanBan.phiTai.toLocaleString('vi-VN')}đ</td>
                    <td className="text-end text-warning">-{phiWeb.toLocaleString('vi-VN')}đ</td>
                    <td className="text-end fw-bold text-success">{(lanBan.phiTai - phiWeb).toLocaleString('vi-VN')}đ</td>
                  </tr>
                );
              })}

              {danhSachBan.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center text-muted py-4 small">
                    Chưa có lượt bán nào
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

export default SalesRevenuePage;
