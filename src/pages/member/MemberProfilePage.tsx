import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

function MemberProfilePage() {
  const { maThanhVien } = useParams();
  const wallet = useSelector((state: any) => state?.wallet);
  const seller = useSelector((state: any) => state?.seller);
  const detail = useSelector((state: any) => state?.detail);
  const admin = useSelector((state: any) => state?.admin);

  const [tuKhoa, setTuKhoa] = useState('');
  const [sapXep, setSapXep] = useState('moiNhat');
  const [locGia, setLocGia] = useState('all');

  // tim thong tin thanh vien theo ma tren url hoac lay mac dinh cua wallet
  const dsThanhVien = admin?.danhSachThanhVien || [];
  let thanhVien: any = null;
  for (let i = 0; i < dsThanhVien.length; i++) {
    if (dsThanhVien[i].maThanhVien === maThanhVien) {
      thanhVien = dsThanhVien[i];
      break;
    }
  }
  if (!thanhVien) {
    thanhVien = wallet?.thanhVien || {
      maThanhVien: maThanhVien || 'tco185101',
      hoTen: 'NHÂN TRƯƠNG',
      ngayThamGia: '2026-10-20',
    };
  }

  // lay danh sach code cua thanh vien tu sellerSlice va detailSlice
  const tatCaUpload = seller?.danhSachUpload || [];
  const tatCaCode = detail?.danhSachCode || [];
  const dsCodeGoc: any[] = [];

  for (let i = 0; i < tatCaUpload.length; i++) {
    if (!maThanhVien || tatCaUpload[i].maNguoiBan === maThanhVien || tatCaUpload[i].maNguoiBan === thanhVien.maThanhVien) {
      dsCodeGoc.push(tatCaUpload[i]);
    }
  }
  if (dsCodeGoc.length === 0) {
    for (let i = 0; i < tatCaCode.length && i < 6; i++) {
      dsCodeGoc.push(tatCaCode[i]);
    }
  }

  // loc theo tu khoa va gia
  const key = tuKhoa.toLowerCase().trim();
  const dsHienThi: any[] = [];
  for (let i = 0; i < dsCodeGoc.length; i++) {
    const item = dsCodeGoc[i];
    const khopTen = !key || (item.tenCode || '').toLowerCase().includes(key);
    let khopGia = true;
    const gia = Number(item.phiTai || 0);
    if (locGia === 'mienPhi') {
      khopGia = gia === 0;
    } else if (locGia === 'duoi200') {
      khopGia = gia > 0 && gia < 200000;
    } else if (locGia === 'tu200') {
      khopGia = gia >= 200000;
    }
    if (khopTen && khopGia) {
      dsHienThi.push(item);
    }
  }

  // sap xep danh sach
  dsHienThi.sort((a, b) => {
    if (sapXep === 'taiNhieu') {
      return Number(b.luotTai || 0) - Number(a.luotTai || 0);
    }
    if (sapXep === 'xemNhieu') {
      return Number(b.luotXem || 0) - Number(a.luotXem || 0);
    }
    return String(b.maCode || '').localeCompare(String(a.maCode || ''));
  });

  // lay 2 code noi bat cho cot trai
  const dsNoiBat: any[] = [];
  for (let i = 0; i < tatCaCode.length && i < 2; i++) {
    dsNoiBat.push(tatCaCode[i]);
  }

  return (
    <div className="member-profile-page">
      {/* thong tin thanh vien phia tren */}
      <div className="card shadow-sm border-0 mb-3">
        <div className="card-body">
          <div className="row align-items-center g-3">
            <div className="col-md-5 d-flex align-items-center gap-3">
              <div
                className="bg-light border rounded d-flex align-items-center justify-content-center"
                style={{ width: '68px', height: '68px' }}
              >
                <i className="bi bi-person-fill fs-1 text-secondary"></i>
              </div>
              <div>
                <div className="fw-bold text-danger">
                  {thanhVien.maThanhVien} - <span className="text-dark">{thanhVien.hoTen}</span>
                </div>
                <div className="small text-success fst-italic">(Thành viên tích cực)</div>
              </div>
            </div>

            <div className="col-md-7">
              <div className="row text-center g-2 small">
                <div className="col-3 border-start">
                  <div className="text-muted"><i className="bi bi-code-slash"></i> Source code</div>
                  <div className="fw-bold text-danger fs-6">{dsCodeGoc.length}</div>
                </div>
                <div className="col-3 border-start">
                  <div className="text-muted"><i className="bi bi-star-fill"></i> Đánh giá</div>
                  <div className="fw-bold text-danger fs-6">5/5</div>
                </div>
                <div className="col-3 border-start">
                  <div className="text-muted"><i className="bi bi-chat-dots-fill"></i> Tỉ lệ phản hồi</div>
                  <div className="fw-bold text-danger fs-6">96%</div>
                </div>
                <div className="col-3 border-start">
                  <div className="text-muted"><i className="bi bi-calendar-check"></i> Ngày tham gia</div>
                  <div className="fw-bold text-danger">{thanhVien.ngayThamGia || '2026-10-20'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* duong dan trang */}
      <nav className="mb-3 small">
        <ol className="breadcrumb mb-0">
          <li className="breadcrumb-item">
            <Link to="/" className="text-decoration-none text-muted">Trang chủ</Link>
          </li>
          <li className="breadcrumb-item text-muted">Thành viên</li>
          <li className="breadcrumb-item active">{thanhVien.maThanhVien}</li>
        </ol>
      </nav>

      <div className="row g-3">
        {/* cot trai: tim kiem, danh muc, code noi bat */}
        <div className="col-lg-3">
          <div className="card shadow-sm border-0 mb-3">
            <div className="card-body">
              <input
                type="text"
                className="form-control form-control-sm mb-3"
                placeholder="Tìm source code"
                value={tuKhoa}
                onChange={(e) => setTuKhoa(e.target.value)}
              />
              <div className="fw-bold small text-uppercase mb-2">Danh mục</div>
              <div className="small text-muted mb-3">Tất cả ({dsCodeGoc.length})</div>
              <div className="fw-bold small text-uppercase mb-2">Thể loại</div>
              <div className="small text-muted">Full source code</div>
            </div>
          </div>

          <div className="card shadow-sm border-0">
            <div className="card-header bg-white fw-bold text-danger small">
              <i className="bi bi-star-fill me-1"></i>CODE NỔI BẬT
            </div>
            <div className="card-body p-2">
              {dsNoiBat.map((item) => (
                <div key={item.maCode} className="d-flex gap-2 mb-2 pb-2 border-bottom small">
                  <img
                    src={item.anh}
                    alt={item.tenCode}
                    style={{ width: '64px', height: '48px', objectFit: 'cover' }}
                    className="rounded border"
                  />
                  <div>
                    <Link to={'/code/' + item.maCode} className="text-decoration-none text-dark fw-semibold d-block">
                      {item.tenCode}
                    </Link>
                    <span className="text-danger fw-bold">
                      {Number(item.phiTai || 0).toLocaleString()}đ
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* cot phai: thanh sap xep va luoi code upload */}
        <div className="col-lg-9">
          <div className="d-flex align-items-center gap-2 mb-2">
            <h6 className="fw-bold mb-0 text-uppercase">CODE UPLOAD</h6>
            <span className="text-muted small">({dsHienThi.length} Source code)</span>
          </div>

          <div className="bg-light border rounded p-2 mb-3 d-flex flex-wrap align-items-center gap-2 small">
            <span className="text-muted">Sắp xếp</span>
            <button
              type="button"
              className={'btn btn-sm ' + (sapXep === 'moiNhat' ? 'btn-danger' : 'btn-white border')}
              onClick={() => setSapXep('moiNhat')}
            >
              Mới nhất
            </button>
            <button
              type="button"
              className={'btn btn-sm ' + (sapXep === 'taiNhieu' ? 'btn-danger' : 'btn-white border')}
              onClick={() => setSapXep('taiNhieu')}
            >
              Tải nhiều
            </button>
            <button
              type="button"
              className={'btn btn-sm ' + (sapXep === 'xemNhieu' ? 'btn-danger' : 'btn-white border')}
              onClick={() => setSapXep('xemNhieu')}
            >
              Xem nhiều
            </button>
            <select
              className="form-select form-select-sm"
              style={{ width: '140px' }}
              value={locGia}
              onChange={(e) => setLocGia(e.target.value)}
            >
              <option value="all">Chọn giá...</option>
              <option value="mienPhi">Miễn phí</option>
              <option value="duoi200">Dưới 200.000đ</option>
              <option value="tu200">Từ 200.000đ</option>
            </select>
          </div>

          <div className="row g-3">
            {dsHienThi.length === 0 ? (
              <div className="col-12 text-center text-muted py-4 small">
                Không có source code nào phù hợp
              </div>
            ) : (
              dsHienThi.map((item) => (
                <div key={item.maCode} className="col-md-4">
                  <div className="card shadow-sm border-0 h-100">
                    <Link to={'/code/' + item.maCode}>
                      <img
                        src={item.anh}
                        alt={item.tenCode}
                        className="card-img-top"
                        style={{ height: '150px', objectFit: 'cover' }}
                      />
                    </Link>
                    <div className="card-body p-2 small">
                      <div className="text-success fst-italic mb-1">{item.ngonNgu || 'Source code'}</div>
                      <Link to={'/code/' + item.maCode} className="fw-semibold text-dark text-decoration-none d-block mb-2">
                        {item.tenCode}
                      </Link>
                      <div className="text-danger fw-bold mb-1">
                        {Number(item.phiTai || 0).toLocaleString()}đ
                      </div>
                      <div className="d-flex justify-content-between text-muted">
                        <span className="text-warning">
                          <i className="bi bi-star-fill"></i> {item.soSao || 5}
                        </span>
                        <span>
                          <i className="bi bi-eye"></i> {item.luotXem || 0}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MemberProfilePage;
