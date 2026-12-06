import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';

// hoa hồng web giữ lại trên mỗi lần bán, giống trang doanh thu của người bán
const PHAN_TRAM_HOA_HONG = 30;

function AdminStatsPage() {
  const tatCaLanBan = useSelector((state: RootState) => state.admin.lichSuBan);
  const [trangHienTai, setTrangHienTai] = useState(1);
  const soDongMoiTrang = 10;

  // lấy giờ một lần lúc mở trang, ngayBan có dạng 2026-11-25 09:15:30 nên chỉ cần so phần đầu của chuỗi
  const [bayGio] = useState(() => new Date().toLocaleString('sv-SE'));
  const homNay = bayGio.slice(0, 10);
  const thangNay = bayGio.slice(0, 7);
  const namNay = bayGio.slice(0, 4);

  // dữ liệu mẫu có sẵn tới giữa tháng 12 nên chỉ tính những lần bán đã xảy ra tới lúc này
  const lichSuBan = tatCaLanBan.filter((lanBan) => lanBan.ngayBan <= bayGio);

  let banHomNay = 0;
  let banThangNay = 0;
  let banNamNay = 0;
  let tongTienBan = 0;
  for (let i = 0; i < lichSuBan.length; i++) {
    const lanBan = lichSuBan[i];
    if (lanBan.ngayBan.startsWith(homNay)) {
      banHomNay += lanBan.soLuong;
    }
    if (lanBan.ngayBan.startsWith(thangNay)) {
      banThangNay += lanBan.soLuong;
    }
    if (lanBan.ngayBan.startsWith(namNay)) {
      banNamNay += lanBan.soLuong;
    }
    tongTienBan += lanBan.gia * lanBan.soLuong;
  }
  const tienHoaHong = (tongTienBan * PHAN_TRAM_HOA_HONG) / 100;

  // bảng hiện lần bán mới nhất lên đầu
  const danhSachBan = [...lichSuBan].sort((a, b) => b.ngayBan.localeCompare(a.ngayBan));
  const tongSoTrang = Math.ceil(danhSachBan.length / soDongMoiTrang) || 1;
  const viTriDau = (trangHienTai - 1) * soDongMoiTrang;
  const danhSachTrang = danhSachBan.slice(viTriDau, viTriDau + soDongMoiTrang);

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
          <li className="breadcrumb-item active">Thống kê bán hàng</li>
        </ol>
      </nav>

      <h5 className="fw-bold text-danger mb-3 pb-2 border-bottom">THỐNG KÊ BÁN HÀNG</h5>

      {/* dùng lại kiểu ô màu của trang Tổng quan */}
      <div className="row g-2 mb-3">
        <div className="col-md-4">
          <div className="stat-card card-red">
            <i className="bi bi-cart-check-fill fs-1 opacity-75"></i>
            <div className="text-end">
              <div className="stat-number">{banHomNay}</div>
              <div className="stat-label">Code bán hôm nay</div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card card-green">
            <i className="bi bi-calendar-check fs-1 opacity-75"></i>
            <div className="text-end">
              <div className="stat-number">{banThangNay}</div>
              <div className="stat-label">
                Code bán tháng {thangNay.slice(5)}/{namNay}
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card card-orange">
            <i className="bi bi-graph-up-arrow fs-1 opacity-75"></i>
            <div className="text-end">
              <div className="stat-number">{banNamNay}</div>
              <div className="stat-label">Code bán năm {namNay}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm border-0 mb-3">
        <div className="card-header bg-white py-2">
          <span className="fw-bold small text-uppercase">Doanh thu</span>
        </div>
        <div className="card-body">
          <div className="row g-2">
            <div className="col-md-6">
              <div className="o-doanh-thu">
                <div className="small text-muted">Tổng số tiền bán code</div>
                <div className="so-lon text-danger">{tongTienBan.toLocaleString('vi-VN')}đ</div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="o-doanh-thu">
                <div className="small text-muted">Hoa hồng web nhận được ({PHAN_TRAM_HOA_HONG}% mỗi code bán ra)</div>
                <div className="so-lon text-success">{tienHoaHong.toLocaleString('vi-VN')}đ</div>
              </div>
            </div>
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
                <th>Tên người bán</th>
                <th>Ngày bán</th>
                <th>Tên source code</th>
                <th className="text-end">Giá</th>
                <th className="text-center">Số lượng</th>
              </tr>
            </thead>
            <tbody>
              {danhSachTrang.map((lanBan, index) => (
                <tr key={lanBan.id}>
                  <td className="text-center text-muted">{viTriDau + index + 1}</td>
                  <td>{lanBan.tenNguoiBan}</td>
                  <td className="text-muted">{lanBan.ngayBan}</td>
                  <td className="fw-bold">{lanBan.tenCode}</td>
                  <td className="text-end text-danger">{lanBan.gia.toLocaleString('vi-VN')}đ</td>
                  <td className="text-center">{lanBan.soLuong}</td>
                </tr>
              ))}

              {danhSachTrang.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center text-muted py-4 small">
                    Chưa có lượt bán nào
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="card-footer bg-white d-flex justify-content-between align-items-center py-2 small">
          <span className="text-muted">
            Trang {trangHienTai} / {tongSoTrang} · Tổng số {danhSachBan.length} lượt bán
          </span>
          <div>
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm me-1"
              disabled={trangHienTai === 1}
              onClick={() => setTrangHienTai(trangHienTai - 1)}
            >
              Trước
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              disabled={trangHienTai === tongSoTrang}
              onClick={() => setTrangHienTai(trangHienTai + 1)}
            >
              Sau
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminStatsPage;
