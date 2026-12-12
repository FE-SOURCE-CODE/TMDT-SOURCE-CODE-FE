import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { doiGiaCode, xoaCodeUpload } from '../../store/slices/sellerSlice';

function MyUploadsPage() {
  const dispatch = useDispatch();
  const maThanhVien = useSelector((state: RootState) => state.wallet.thanhVien.maThanhVien);
  const tatCaUpload = useSelector((state: RootState) => state.seller.danhSachUpload);
  // danh sách có cả code của thành viên khác nên chỉ lấy code của mình
  const danhSachUpload = tatCaUpload.filter((code) => code.maNguoiBan === maThanhVien);

  const [tabDangChon, setTabDangChon] = useState('Tất cả');
  const [tuKhoa, setTuKhoa] = useState('');
  const [sapXep, setSapXep] = useState('moiNhat');
  const [trangHienTai, setTrangHienTai] = useState(1);
  const soDongMoiTrang = 5;

  // code đang được đổi giá, null là đang đóng popup
  const [codeDoiGia, setCodeDoiGia] = useState(null);
  const [giaMoi, setGiaMoi] = useState('');
  const [loiGia, setLoiGia] = useState('');
  const [codeCanXoa, setCodeCanXoa] = useState<any>(null);

  const cacTab = ['Tất cả', 'Đang đăng bán', 'Đang chờ duyệt', 'Bị từ chối', 'Bị hủy'];

  // đếm số code của từng tab để hiện lên nút tab
  const demTheoTab = (tab) => {
    if (tab === 'Tất cả') {
      return danhSachUpload.length;
    }
    return danhSachUpload.filter((code) => code.trangThai === tab).length;
  };

  // lọc theo tab trước rồi mới lọc theo từ khóa
  const tuKhoaTim = tuKhoa.trim().toLowerCase();
  const danhSachLoc = danhSachUpload.filter((code) => {
    if (tabDangChon !== 'Tất cả' && code.trangThai !== tabDangChon) {
      return false;
    }
    const khopTen = code.tenCode.toLowerCase().includes(tuKhoaTim);
    const khopMa = code.maCode.toLowerCase().includes(tuKhoaTim);
    return khopTen || khopMa;
  });

  // sort làm thay đổi mảng nên chép ra mảng mới trước
  const danhSachSapXep = [...danhSachLoc].sort((a, b) => {
    if (sapXep === 'cuNhat') {
      return a.ngayDang.localeCompare(b.ngayDang);
    }
    if (sapXep === 'phiCao') {
      return b.phiTai - a.phiTai;
    }
    if (sapXep === 'phiThap') {
      return a.phiTai - b.phiTai;
    }
    return b.ngayDang.localeCompare(a.ngayDang);
  });

  let tongSoTrang = Math.ceil(danhSachSapXep.length / soDongMoiTrang);
  if (tongSoTrang < 1) {
    tongSoTrang = 1;
  }
  // khi lọc làm số trang ít đi thì quay về trang 1
  const trang = trangHienTai > tongSoTrang ? 1 : trangHienTai;
  const viTriDau = (trang - 1) * soDongMoiTrang;
  const danhSachTrang = danhSachSapXep.slice(viTriDau, viTriDau + soDongMoiTrang);

  const cacSoTrang = [];
  for (let i = 1; i <= tongSoTrang; i++) {
    cacSoTrang.push(i);
  }

  const moDoiGia = (code) => {
    setCodeDoiGia(code);
    setGiaMoi(String(code.phiTai));
    setLoiGia('');
  };

  const luuGiaMoi = () => {
    if (giaMoi.trim() === '') {
      setLoiGia('Bạn chưa nhập phí download mới');
      return;
    }
    // giữ cùng quy định với form đăng bán
    if (Number(giaMoi) < 0 || Number(giaMoi) % 1000 !== 0) {
      setLoiGia('Phí download phải từ 0đ trở lên và chẵn nghìn');
      return;
    }
    if (Number(giaMoi) === codeDoiGia.phiTai) {
      setLoiGia('Phí mới đang giống phí cũ');
      return;
    }

    dispatch(doiGiaCode({ maCode: codeDoiGia.maCode, phiTai: Number(giaMoi) }));
    setCodeDoiGia(null);
  };

  const xoaCode = (code) => {
    // mo popup xac nhan xoa
    setCodeCanXoa(code);
  };

  const xacNhanXoaCode = () => {
    if (!codeCanXoa) return;
    dispatch(xoaCodeUpload(codeCanXoa.maCode));
    setCodeCanXoa(null);
  };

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
    <div className="my-uploads">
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
          <li className="breadcrumb-item active">Code upload</li>
        </ol>
      </nav>

      <div className="card shadow-sm border-0">
        <div className="card-header bg-white d-flex justify-content-between align-items-center py-2">
          <div>
            <span className="fw-bold small text-uppercase">Code upload</span>
            <span className="text-muted small ms-2">Danh sách code đăng bán của tôi</span>
          </div>
          <input
            type="text"
            className="form-control form-control-sm o-tim-kiem"
            placeholder="Tìm tên hoặc mã code"
            value={tuKhoa}
            onChange={(e) => {
              setTuKhoa(e.target.value);
              setTrangHienTai(1);
            }}
          />
        </div>

        <div className="card-body">
          <ul className="nav nav-tabs small mb-3">
            {cacTab.map((tab) => (
              <li className="nav-item" key={tab}>
                <button
                  type="button"
                  className={tabDangChon === tab ? 'nav-link active' : 'nav-link'}
                  onClick={() => {
                    setTabDangChon(tab);
                    setTrangHienTai(1);
                  }}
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
                    <td className="fw-bold">{code.tenCode}</td>
                    <td className="text-danger">{code.lyDoTuChoi}</td>
                    <td>
                      <span className={mauTrangThai(code.trangThai)}>{code.trangThai}</span>
                    </td>
                    <td className="text-end fw-bold text-danger">
                      {code.phiTai === 0 ? 'Miễn phí' : code.phiTai.toLocaleString('vi-VN') + 'đ'}
                    </td>
                    <td className="text-center">{code.luotTai || 0}</td>
                    <td className="text-center">{code.luotXem || 0}</td>
                    <td className="text-center text-nowrap">
                      <button type="button" className="btn btn-outline-secondary btn-sm me-1" onClick={() => moDoiGia(code)}>
                        <i className="bi bi-pencil-fill"></i> Đổi giá
                      </button>
                      <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => xoaCode(code)}>
                        <i className="bi bi-trash-fill"></i> Xóa
                      </button>
                    </td>
                  </tr>
                ))}

                {danhSachTrang.length === 0 && (
                  <tr>
                    <td colSpan={10} className="text-center text-muted py-4 small">
                      Chưa có code nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-2 small">
            <div className="text-muted">
              {danhSachSapXep.length === 0 ? 0 : viTriDau + 1} - {viTriDau + danhSachTrang.length} / Tổng số{' '}
              {danhSachSapXep.length} CODE
            </div>

            <div className="d-flex align-items-center gap-2">
              <select
                className="form-select form-select-sm o-sap-xep"
                value={sapXep}
                onChange={(e) => setSapXep(e.target.value)}
              >
                <option value="moiNhat">Mới nhất</option>
                <option value="cuNhat">Cũ nhất</option>
                <option value="phiCao">Phí cao đến thấp</option>
                <option value="phiThap">Phí thấp đến cao</option>
              </select>

              <ul className="pagination pagination-sm mb-0">
                {cacSoTrang.map((so) => (
                  <li key={so} className={so === trang ? 'page-item active' : 'page-item'}>
                    <button type="button" className="page-link" onClick={() => setTrangHienTai(so)}>
                      {so}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {codeDoiGia && (
        <div className="modal d-block nen-modal" onClick={() => setCodeDoiGia(null)}>
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header py-2">
                <h6 className="modal-title fw-bold text-danger">ĐỔI PHÍ DOWNLOAD</h6>
                <button type="button" className="btn-close" onClick={() => setCodeDoiGia(null)}></button>
              </div>
              <div className="modal-body small">
                <div className="mb-2">
                  <span className="text-muted">Code:</span> <b>{codeDoiGia.maCode}</b> - {codeDoiGia.tenCode}
                </div>
                <div className="mb-2">
                  <span className="text-muted">Phí hiện tại:</span>{' '}
                  <b className="text-danger">{codeDoiGia.phiTai.toLocaleString('vi-VN')}đ</b>
                </div>
                <label className="form-label">Phí download mới (đ)</label>
                <input
                  type="number"
                  className={loiGia ? 'form-control is-invalid' : 'form-control'}
                  value={giaMoi}
                  onChange={(e) => {
                    setGiaMoi(e.target.value);
                    setLoiGia('');
                  }}
                />
                {loiGia && <div className="invalid-feedback">{loiGia}</div>}
              </div>
              <div className="modal-footer py-2">
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setCodeDoiGia(null)}>
                  Hủy
                </button>
                <button type="button" className="btn btn-danger btn-sm fw-bold" onClick={luuGiaMoi}>
                  LƯU PHÍ MỚI
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* popup xac nhan xoa code */}
      <div
        className="modal nen-modal"
        style={{ display: codeCanXoa ? 'flex' : 'none', alignItems: 'center', justifyContent: 'center' }}
      >
        <div className="bg-white rounded p-3 shadow" style={{ maxWidth: '380px', width: '90%' }}>
          <div className="mb-3 small">
            Bạn có muốn xóa code <strong>{codeCanXoa?.maCode}</strong> không?
          </div>
          <div className="d-flex justify-content-end gap-2">
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setCodeCanXoa(null)}>
              Hủy
            </button>
            <button type="button" className="btn btn-danger btn-sm" onClick={xacNhanXoaCode}>
              Xóa
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyUploadsPage;
