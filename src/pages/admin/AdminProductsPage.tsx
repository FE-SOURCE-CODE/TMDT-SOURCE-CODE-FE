import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { duyetCodeUpload, doiTrangThaiUpload } from '../../store/slices/sellerSlice';
import { doiTrangThaiCode } from '../../store/slices/detailSlice';

function AdminProductsPage() {
  const dispatch = useDispatch();
  const danhSachCode = useSelector((state: RootState) => state.detail.danhSachCode);
  const danhSachUpload = useSelector((state: RootState) => state.seller.danhSachUpload);
  const danhSachThanhVien = useSelector((state: RootState) => state.admin.danhSachThanhVien);

  const [tabDangChon, setTabDangChon] = useState('Tất cả');
  const [tuKhoa, setTuKhoa] = useState('');
  const [trangHienTai, setTrangHienTai] = useState(1);
  const [codeCanHuy, setCodeCanHuy] = useState<any>(null);
  const soDongMoiTrang = 10;

  // code thành viên chỉ lưu mã người bán, tìm tên trong danh sách thành viên
  const tenThanhVien = (maThanhVien) => {
    const thanhVien = danhSachThanhVien.find((item) => item.maThanhVien === maThanhVien);
    return thanhVien ? thanhVien.hoTen : maThanhVien;
  };

  // mục 1: code thành viên mới gửi lên
  const danhSachChoDuyet = danhSachUpload.filter((code) => code.trangThai === 'Đang chờ duyệt');

  // mục 2: gộp code cào từ topcode và code thành viên đã được duyệt
  const danhSachSanPham = [];
  for (const code of danhSachCode) {
    danhSachSanPham.push({
      ...code,
      nguoiUpload: code.nguoiBan || '',
      // code cào về chưa có trạng thái thì xem như đang đăng bán
      trangThai: (code as any).trangThai || 'Đang đăng bán',
      laCodeThanhVien: false,
    });
  }
  for (const code of danhSachUpload) {
    if (code.trangThai === 'Đang đăng bán' || code.trangThai === 'Bị hủy') {
      danhSachSanPham.push({ ...code, nguoiUpload: tenThanhVien(code.maNguoiBan), laCodeThanhVien: true });
    }
  }

  const soDangBan = danhSachSanPham.filter((code) => code.trangThai === 'Đang đăng bán').length;
  const soBiHuy = danhSachSanPham.filter((code) => code.trangThai === 'Bị hủy').length;

  const tuKhoaTim = tuKhoa.trim().toLowerCase();
  const danhSachLoc = danhSachSanPham.filter((code) => {
    if (tabDangChon !== 'Tất cả' && code.trangThai !== tabDangChon) {
      return false;
    }
    const khopTen = code.tenCode.toLowerCase().includes(tuKhoaTim);
    const khopMa = code.maCode.toLowerCase().includes(tuKhoaTim);
    const khopNguoiUpload = code.nguoiUpload.toLowerCase().includes(tuKhoaTim);
    return khopTen || khopMa || khopNguoiUpload;
  });
  danhSachLoc.sort((a, b) => b.ngayDang.localeCompare(a.ngayDang));

  const tongSoTrang = Math.ceil(danhSachLoc.length / soDongMoiTrang) || 1;
  const trang = trangHienTai > tongSoTrang ? 1 : trangHienTai;
  const viTriDau = (trang - 1) * soDongMoiTrang;
  const danhSachTrang = danhSachLoc.slice(viTriDau, viTriDau + soDongMoiTrang);

  const chonTab = (tab) => {
    setTabDangChon(tab);
    setTrangHienTai(1);
  };

  const doiTrangThai = (code, trangThaiMoi) => {
    if (trangThaiMoi === 'Bị hủy') {
      setCodeCanHuy(code);
      return;
    }
    // code cào từ topcode nằm ở detailSlice, code thành viên nằm ở sellerSlice
    if (code.laCodeThanhVien) {
      dispatch(doiTrangThaiUpload({ maCode: code.maCode, trangThai: trangThaiMoi }));
    } else {
      dispatch(doiTrangThaiCode({ maCode: code.maCode, trangThai: trangThaiMoi }));
    }
  };

  const xacNhanHuyCode = () => {
    if (!codeCanHuy) return;
    if (codeCanHuy.laCodeThanhVien) {
      dispatch(doiTrangThaiUpload({ maCode: codeCanHuy.maCode, trangThai: 'Bị hủy' }));
    } else {
      dispatch(doiTrangThaiCode({ maCode: codeCanHuy.maCode, trangThai: 'Bị hủy' }));
    }
    setCodeCanHuy(null);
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
          <li className="breadcrumb-item active">Quản lý sản phẩm</li>
        </ol>
      </nav>

      <div className="card shadow-sm border-0 mb-3">
        <div className="card-header bg-white py-2">
          <span className="fw-bold small text-uppercase">Duyệt sản phẩm</span>
          <span className="text-muted small ms-2">Code thành viên gửi lên đang chờ duyệt</span>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered table-hover small align-middle mb-0">
              <thead className="table-light text-uppercase">
                <tr>
                  <th>Ngày upload</th>
                  <th>Mã code</th>
                  <th>Ảnh</th>
                  <th>Source code</th>
                  <th>Người upload</th>
                  <th className="text-end">Phí download</th>
                  <th className="text-center">Duyệt</th>
                </tr>
              </thead>
              <tbody>
                {danhSachChoDuyet.map((code) => (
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
                      <div className="text-muted">{code.moTaNgan}</div>
                    </td>
                    <td>{tenThanhVien(code.maNguoiBan)}</td>
                    <td className="text-end text-danger fw-bold">{code.phiTai.toLocaleString('vi-VN')}đ</td>
                    <td className="text-center text-nowrap">
                      <button
                        type="button"
                        className="btn btn-success btn-sm"
                        onClick={() => dispatch(duyetCodeUpload(code.maCode))}
                      >
                        <i className="bi bi-check-lg"></i> Duyệt
                      </button>
                    </td>
                  </tr>
                ))}

                {danhSachChoDuyet.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center text-muted py-4 small">
                      Chưa có code nào chờ duyệt
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="text-muted small mt-2">Tổng số {danhSachChoDuyet.length} CODE chờ duyệt</div>
        </div>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-header bg-white d-flex justify-content-between align-items-center py-2">
          <div>
            <span className="fw-bold small text-uppercase">Danh sách sản phẩm</span>
            <span className="text-muted small ms-2">Toàn bộ source code trên web</span>
          </div>
          <input
            type="text"
            className="form-control form-control-sm o-tim-kiem"
            placeholder="Tìm tên, mã code, người upload"
            value={tuKhoa}
            onChange={(e) => {
              setTuKhoa(e.target.value);
              setTrangHienTai(1);
            }}
          />
        </div>
        <div className="card-body">
          <ul className="nav nav-tabs small mb-3">
            <li className="nav-item">
              <button
                type="button"
                className={tabDangChon === 'Tất cả' ? 'nav-link active' : 'nav-link'}
                onClick={() => chonTab('Tất cả')}
              >
                Tất cả <span className="badge bg-danger rounded-pill">{danhSachSanPham.length}</span>
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={tabDangChon === 'Đang đăng bán' ? 'nav-link active' : 'nav-link'}
                onClick={() => chonTab('Đang đăng bán')}
              >
                Đang đăng bán <span className="badge bg-success rounded-pill">{soDangBan}</span>
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={tabDangChon === 'Bị hủy' ? 'nav-link active' : 'nav-link'}
                onClick={() => chonTab('Bị hủy')}
              >
                Bị hủy <span className="badge bg-danger rounded-pill">{soBiHuy}</span>
              </button>
            </li>
          </ul>

          <div className="table-responsive">
            <table className="table table-bordered table-hover small align-middle mb-0">
              <thead className="table-light text-uppercase">
                <tr>
                  <th>Ngày upload</th>
                  <th>Mã code</th>
                  <th>Ảnh</th>
                  <th>Source code</th>
                  <th>Người upload</th>
                  <th className="text-end">Phí download</th>
                  <th className="text-center">Lượt xem</th>
                  <th>Trạng thái</th>
                  <th className="text-center">
                    <i className="bi bi-gear-fill"></i>
                  </th>
                </tr>
              </thead>
              <tbody>
                {danhSachTrang.map((code) => (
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
                    <td>{code.nguoiUpload}</td>
                    <td className="text-end text-danger fw-bold">{code.phiTai.toLocaleString('vi-VN')}đ</td>
                    <td className="text-center">{code.luotXem || 0}</td>
                    <td>
                      <span className={code.trangThai === 'Bị hủy' ? 'badge bg-danger' : 'badge bg-success'}>
                        {code.trangThai}
                      </span>
                    </td>
                    <td className="text-center text-nowrap">
                      {code.trangThai === 'Bị hủy' ? (
                        <button
                          type="button"
                          className="btn btn-outline-success btn-sm"
                          onClick={() => doiTrangThai(code, 'Đang đăng bán')}
                        >
                          Mở lại
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => doiTrangThai(code, 'Bị hủy')}
                        >
                          Hủy
                        </button>
                      )}
                    </td>
                  </tr>
                ))}

                {danhSachTrang.length === 0 && (
                  <tr>
                    <td colSpan={9} className="text-center text-muted py-4 small">
                      Không tìm thấy code nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-2 small">
            <div className="text-muted">
              {danhSachLoc.length === 0 ? 0 : viTriDau + 1} - {viTriDau + danhSachTrang.length} / Tổng số{' '}
              {danhSachLoc.length} CODE
            </div>
            <div>
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm me-1"
                disabled={trang === 1}
                onClick={() => setTrangHienTai(trang - 1)}
              >
                Trước
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                disabled={trang === tongSoTrang}
                onClick={() => setTrangHienTai(trang + 1)}
              >
                Sau
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* popup xac nhan huy code */}
      <div
        className="modal nen-modal"
        style={{ display: codeCanHuy ? 'flex' : 'none', alignItems: 'center', justifyContent: 'center' }}
      >
        <div className="bg-white rounded p-3 shadow" style={{ maxWidth: '380px', width: '90%' }}>
          <div className="mb-3 small">
            Bạn có muốn hủy code <strong>{codeCanHuy?.maCode}</strong> không?
          </div>
          <div className="d-flex justify-content-end gap-2">
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setCodeCanHuy(null)}>
              Đóng
            </button>
            <button type="button" className="btn btn-danger btn-sm" onClick={xacNhanHuyCode}>
              Hủy code
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminProductsPage;
