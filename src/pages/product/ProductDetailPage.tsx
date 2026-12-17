import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { doiYeuThich } from '../../store/slices/detailSlice';
import DownloadModal from '../../components/DownloadModal';

function ProductDetailPage() {
  const { maCode } = useParams();
  const dispatch = useDispatch();
  const [tab, setTab] = useState('moTa');
  const [anhDangXem, setAnhDangXem] = useState(0);
  const [moPopup, setMoPopup] = useState(false);

  const detail = useSelector((state: any) => state?.detail);
  const danhSachCode = detail?.danhSachCode || [];
  const danhSachYeuThich = detail?.danhSachYeuThich || [];

  const danhSachUpload = useSelector((state: any) => state?.seller?.danhSachUpload) || [];
  const danhSachThanhVien = useSelector((state: any) => state?.admin?.danhSachThanhVien) || [];

  // tim code theo ma tren duong dan, code thanh vien dang ban khong co trong products.json nen tim them o sellerSlice
  const code =
    danhSachCode.find((item) => item.maCode === maCode) || danhSachUpload.find((item) => item.maCode === maCode);
  const daYeuThich = danhSachYeuThich.includes(maCode);

  // khong tim thay code
  if (!code) {
    return (
      <div className="card shadow-sm border-0 text-center text-muted py-5 small">
        Không tìm thấy source code có mã {maCode}
        <div className="mt-2">
          <Link to="/" className="btn btn-outline-danger btn-sm rounded-pill">Về trang chủ</Link>
        </div>
      </div>
    );
  }

  // code cao tu topcode chi co ten, anh, mo ta, nen cac danh sach ben duoi co the khong co
  const anhDemo = code.anhDemo || [];
  const chucNang = code.chucNang || [];
  const huongDanCaiDat = code.huongDanCaiDat || [];
  const camKet = code.camKet || [];
  const danhGia = code.danhGia || [];

  const cacAnh = anhDemo.length > 0 ? anhDemo : [code.anh];
  const soSao = Math.round(code.soSao || 0);

  const nguoiBan = danhSachThanhVien.find((thanhVien) => thanhVien.maThanhVien === code.maNguoiBan);

  let tenNguoiBan = code.nguoiBan;
  let soCodeNguoiBan = danhSachCode.filter((item) => item.nguoiBan === code.nguoiBan).length;
  if (nguoiBan) {
    tenNguoiBan = nguoiBan.hoTen;
    soCodeNguoiBan = danhSachUpload.filter((item) => item.maNguoiBan === code.maNguoiBan).length;
  }

  const codeNoiBat = danhSachCode
    .filter((item) => item.maCode !== code.maCode && item.trangThai !== 'Bị hủy')
    .sort((a, b) => {
      if (a.ngonNgu === code.ngonNgu && b.ngonNgu !== code.ngonNgu) {
        return -1;
      }
      if (a.ngonNgu !== code.ngonNgu && b.ngonNgu === code.ngonNgu) {
        return 1;
      }
      return b.luotXem - a.luotXem;
    })
    .slice(0, 5);

  const moCodeKhac = () => {
    setAnhDangXem(0);
    setTab('moTa');
    window.scrollTo(0, 0);
  };

  return (
    <div className="product-detail">
      {/* duong dan trang */}
      <nav className="mb-3 small">
        <ol className="breadcrumb mb-0">
          <li className="breadcrumb-item">
            <Link to="/" className="text-decoration-none text-muted">
              <i className="bi bi-house-door-fill me-1"></i>Trang chủ
            </Link>
          </li>
          <li className="breadcrumb-item">Code</li>
          <li className="breadcrumb-item active">{code.maCode}</li>
        </ol>
      </nav>

      {code.trangThai && code.trangThai !== 'Đang đăng bán' && (
        <div className="alert alert-warning py-2 small">
          Code này đang ở trạng thái <b>{code.trangThai}</b>, chưa được hiển thị bán
        </div>
      )}

      <div className="row g-3">
        <div className="col-lg-9">
          <div className="card shadow-sm border-0 p-3 mb-3">
            <div className="row g-3">
              {/* anh demo va nut xem live demo */}
              <div className="col-md-5">
                <img src={cacAnh[anhDangXem]} alt={code.tenCode} className="anh-chinh" />
                <div className="text-center text-danger small fw-bold my-2">Ảnh demo ({cacAnh.length})</div>

                <div className="d-flex align-items-center gap-2">
                  <button
                    type="button"
                    className="btn btn-light btn-sm border"
                    disabled={anhDangXem === 0}
                    onClick={() => setAnhDangXem(anhDangXem - 1)}
                  >
                    <i className="bi bi-chevron-left"></i>
                  </button>
                  <div className="d-flex gap-2 flex-grow-1 overflow-hidden">
                    {cacAnh.map((anh, index) => (
                      <img
                        key={index}
                        src={anh}
                        alt={'Ảnh ' + (index + 1)}
                        className={index === anhDangXem ? 'anh-nho active' : 'anh-nho'}
                        onClick={() => setAnhDangXem(index)}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn btn-light btn-sm border"
                    disabled={anhDangXem === cacAnh.length - 1}
                    onClick={() => setAnhDangXem(anhDangXem + 1)}
                  >
                    <i className="bi bi-chevron-right"></i>
                  </button>
                </div>

                {code.linkDemo && (
                  <div className="text-center mt-3">
                    <a href={code.linkDemo} target="_blank" className="btn btn-danger fw-bold px-4">
                      <i className="bi bi-display me-1"></i> Xem LIVE DEMO
                    </a>
                  </div>
                )}
              </div>

              {/* ten code, danh gia va thong so */}
              <div className="col-md-7">
                <h5 className="fw-bold mb-2">
                  <span className="text-danger">[Mã code {code.maCode}]</span> {code.tenCode}
                </h5>

                <div className="d-flex align-items-center gap-3 small mb-3">
                  <span>
                    <span className="text-warning">{'★'.repeat(soSao)}</span>
                    <span className="text-black-50">{'★'.repeat(5 - soSao)}</span>
                    <span className="text-muted ms-1">({code.soDanhGia || 0} Đánh giá)</span>
                  </span>
                  <span className="text-muted ms-auto">
                    <i className="bi bi-download me-1"></i>
                    {code.luotTai || 0}
                  </span>
                  <span className="text-muted">
                    <i className="bi bi-eye me-1"></i>
                    {code.luotXem || 0}
                  </span>
                </div>

                <p className="small pb-3 border-bottom">{code.moTaNgan || code.moTa}</p>

                <table className="table table-borderless table-sm small mb-3">
                  <tbody>
                    <tr>
                      <th className="text-muted fw-normal">Danh mục</th>
                      <td className="text-danger">{code.ngonNgu}</td>
                    </tr>
                    <tr>
                      <th className="text-muted fw-normal">Thể loại</th>
                      <td className="text-danger">{code.danhMuc}</td>
                    </tr>
                    <tr>
                      <th className="text-muted fw-normal">Ngày đăng</th>
                      <td>{code.ngayDang}</td>
                    </tr>
                    <tr>
                      <th className="text-muted fw-normal">Loại file</th>
                      <td>{code.loaiFile || 'Full code'}</td>
                    </tr>
                    {code.dungLuong && (
                      <tr>
                        <th className="text-muted fw-normal">Dung lượng</th>
                        <td>{code.dungLuong}</td>
                      </tr>
                    )}
                    {code.coSoDuLieu && (
                      <tr>
                        <th className="text-muted fw-normal">Cơ sở dữ liệu</th>
                        <td>{code.coSoDuLieu}</td>
                      </tr>
                    )}
                  </tbody>
                </table>

                {code.linkGoc && (
                  <div className="small mb-3">
                    <span className="text-muted">Nguồn: </span>
                    <a href={code.linkGoc} target="_blank" className="text-decoration-none">
                      topcode.vn
                    </a>
                  </div>
                )}

                {camKet.length > 0 && (
                  <div className="hop-cam-ket">
                    <div className="fw-bold text-danger small mb-2">CAM KẾT TỪ NGƯỜI BÁN</div>
                    {camKet.map((item, index) => (
                      <div key={index} className="small mb-1">
                        <i className="bi bi-hand-thumbs-up-fill text-warning me-2"></i>
                        {item}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* thong tin nguoi ban */}
          <div className="card shadow-sm border-0 p-3 mb-3">
            <div className="row g-3 align-items-center text-center">
              <div className="col-md-4 d-flex align-items-center gap-3 text-start">
                <div className="avatar-nguoi-ban">
                  <i className="bi bi-person-fill"></i>
                </div>
                <div>
                  <div className="fw-bold">{tenNguoiBan}</div>
                  <div className="text-muted small">Người bán</div>
                  {code.maNguoiBan && (
                    <Link to={'/thanh-vien/' + code.maNguoiBan} className="btn btn-outline-danger btn-sm mt-1 py-0 px-2">
                      Xem trang
                    </Link>
                  )}
                </div>
              </div>
              <div className="col-4 col-md-2 border-start">
                <div className="text-muted small">Source code</div>
                <div className="fw-bold text-danger">{soCodeNguoiBan}</div>
              </div>
              <div className="col-4 col-md-3 border-start">
                <div className="text-muted small">Đánh giá ({code.soDanhGia || 0})</div>
                <div className="fw-bold text-danger">{code.soSao ? code.soSao + '/5' : 'Chưa có'}</div>
              </div>
              <div className="col-4 col-md-3 border-start">
                <div className="text-muted small">Ngày tham gia</div>
                <div className="fw-bold text-danger">{nguoiBan ? nguoiBan.ngayThamGia : '---'}</div>
              </div>
            </div>
          </div>

          {/* 4 tab noi dung */}
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white pb-0">
              <ul className="nav nav-tabs card-header-tabs small">
                <li className="nav-item">
                  <button className={tab === 'moTa' ? 'nav-link active fw-bold' : 'nav-link'} onClick={() => setTab('moTa')}>
                    Mô tả chi tiết
                  </button>
                </li>
                <li className="nav-item">
                  <button className={tab === 'caiDat' ? 'nav-link active fw-bold' : 'nav-link'} onClick={() => setTab('caiDat')}>
                    Hướng dẫn cài đặt
                  </button>
                </li>
                <li className="nav-item">
                  <button className={tab === 'binhLuan' ? 'nav-link active fw-bold' : 'nav-link'} onClick={() => setTab('binhLuan')}>
                    Bình luận (0)
                  </button>
                </li>
                <li className="nav-item">
                  <button className={tab === 'danhGia' ? 'nav-link active fw-bold' : 'nav-link'} onClick={() => setTab('danhGia')}>
                    Đánh giá ({danhGia.length})
                  </button>
                </li>
              </ul>
            </div>

            <div className="card-body small">
              {/* tab mo ta */}
              {tab === 'moTa' && (
                <div>
                  <p>{code.moTa}</p>
                  {chucNang.length > 0 && (
                    <ul>
                      {chucNang.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* tab huong dan cai dat */}
              {tab === 'caiDat' && huongDanCaiDat.length > 0 && (
                <ol>
                  {huongDanCaiDat.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ol>
              )}

              {tab === 'caiDat' && huongDanCaiDat.length === 0 && (
                <div className="text-center text-muted py-4">
                  Người bán gửi hướng dẫn cài đặt kèm file sau khi mua
                </div>
              )}

              {/* tab binh luan */}
              {tab === 'binhLuan' && (
                <div className="text-center text-muted py-4">
                  Chưa có bình luận nào
                </div>
              )}

              {/* tab danh gia */}
              {tab === 'danhGia' && danhGia.length === 0 && (
                <div className="text-center text-muted py-4">
                  Chưa có đánh giá nào
                </div>
              )}

              {tab === 'danhGia' && danhGia.map((item) => (
                <div key={item.id} className="border-bottom pb-2 mb-2">
                  <div className="d-flex justify-content-between">
                    <span className="fw-bold">{item.nguoiDanhGia}</span>
                    <span className="text-muted">{item.ngay}</span>
                  </div>
                  <div className="text-warning">{'★'.repeat(item.soSao)}</div>
                  <div>{item.noiDung}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* cot phai: gia ban, cac nut va code noi bat */}
        <div className="col-lg-3">
          <div className="card shadow-sm border-0 border-top border-danger border-3 p-3 mb-3 text-center">
            <div className="fw-bold">Phí download</div>
            <div className="gia-tien mb-2">
              {code.phiTai > 0 ? Number(code.phiTai).toLocaleString('vi-VN') + 'đ' : 'Miễn phí'}
            </div>
            <div className="text-muted small fst-italic mb-3">
              <b>Chú ý:</b> EMAIL và SĐT của người bán sẽ hiển thị sau khi download
            </div>

            <div className="d-grid gap-2">
              <button className="btn btn-success fw-bold py-2" onClick={() => setMoPopup(true)}>
                <i className="bi bi-download me-1"></i> DOWNLOAD NGAY
              </button>
              <Link to="/dashboard/dang-ban" className="btn btn-danger fw-bold py-2">
                <div className="small fw-normal">Bạn có code hay</div>
                <i className="bi bi-cloud-arrow-up-fill me-1"></i> ĐĂNG BÁN NGAY
              </Link>
              <button
                className={daYeuThich ? 'btn btn-danger btn-sm' : 'btn btn-light btn-sm border'}
                onClick={() => dispatch(doiYeuThich(code.maCode))}
              >
                <i className={daYeuThich ? 'bi bi-heart-fill me-1' : 'bi bi-heart me-1'}></i>
                {daYeuThich ? 'ĐÃ LƯU YÊU THÍCH' : 'LƯU VÀO YÊU THÍCH'}
              </button>
            </div>
          </div>

          {codeNoiBat.length > 0 && (
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white py-2">
                <span className="fw-bold small text-uppercase text-danger">
                  <i className="bi bi-star-fill me-1"></i> Code nổi bật
                </span>
              </div>
              <div className="list-group list-group-flush small">
                {codeNoiBat.map((item) => (
                  <Link
                    key={item.maCode}
                    to={'/code/' + item.maCode}
                    className="list-group-item list-group-item-action d-flex gap-2"
                    onClick={moCodeKhac}
                  >
                    <img src={item.anh} alt={item.tenCode} className="anh-noi-bat" />
                    <div className="flex-grow-1">
                      <div className="ten-noi-bat fw-bold">{item.tenCode}</div>
                      <div className="text-danger fw-bold">
                        {item.phiTai > 0 ? item.phiTai.toLocaleString('vi-VN') + 'đ' : 'Miễn phí'}
                      </div>
                      <div className="d-flex justify-content-between gap-2">
                        <span className="text-success">{item.ngonNgu}</span>
                        <span className="text-muted text-nowrap">
                          {item.luotXem} <i className="bi bi-eye"></i>
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {moPopup && <DownloadModal code={code} onClose={() => setMoPopup(false)} />}
    </div>
  );
}

export default ProductDetailPage;
