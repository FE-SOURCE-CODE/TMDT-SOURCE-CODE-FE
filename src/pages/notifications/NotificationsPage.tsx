import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { danhDauDaXem, danhDauTatCaDaXem, xoaThongBao } from '../../store/slices/walletSlice';

function NotificationsPage() {
  const dispatch = useDispatch();
  const dsThongBao = useSelector((state: any) => state?.wallet?.dsThongBao || []);
  const [tab, setTab] = useState('tatCa');
  const [idCanXoa, setIdCanXoa] = useState('');

  // dem so thong bao chua xem theo tung tab
  let chuaXemTatCa = 0;
  let chuaXemHeThong = 0;
  let chuaXemGiaoDich = 0;
  for (let i = 0; i < dsThongBao.length; i++) {
    if (!dsThongBao[i].daXem) {
      chuaXemTatCa++;
      if (dsThongBao[i].loai === 'heThong') {
        chuaXemHeThong++;
      } else if (dsThongBao[i].loai === 'giaoDich') {
        chuaXemGiaoDich++;
      }
    }
  }

  // loc danh sach theo tab dang chon
  const danhSach: any[] = [];
  for (let i = 0; i < dsThongBao.length; i++) {
    if (tab === 'tatCa' || dsThongBao[i].loai === tab) {
      danhSach.push(dsThongBao[i]);
    }
  }

  const xacNhanXoa = () => {
    if (idCanXoa) {
      dispatch(xoaThongBao(idCanXoa));
      setIdCanXoa('');
    }
  };

  return (
    <div className="dashboard-content">
      {/* duong dan trang */}
      <nav className="mb-3 small">
        <ol className="breadcrumb mb-0">
          <li className="breadcrumb-item">
            <Link to="/dashboard" className="text-decoration-none text-muted">
              <i className="bi bi-house-door-fill me-1"></i>Trang chủ
            </Link>
          </li>
          <li className="breadcrumb-item active">Thông báo - Tin nhắn</li>
        </ol>
      </nav>

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3 pb-2 border-bottom">
        <div>
          <h5 className="fw-bold text-danger text-uppercase mb-0">Thông báo - Tin nhắn</h5>
          <div className="small text-muted">Tin nhắn từ hệ thống, BQT và lịch sử giao dịch</div>
        </div>
        <button
          type="button"
          className="btn btn-danger btn-sm fw-bold"
          onClick={() => dispatch(danhDauTatCaDaXem())}
          disabled={chuaXemTatCa === 0}
        >
          <i className="bi bi-eye-fill me-1"></i>
          Đánh dấu tất cả là &quot;Đã xem&quot;
        </button>
      </div>

      {/* cac tab loc thong bao */}
      <ul className="nav nav-tabs small mb-3">
        <li className="nav-item">
          <button
            type="button"
            className={'nav-link ' + (tab === 'tatCa' ? 'active fw-bold text-dark' : 'text-danger')}
            onClick={() => setTab('tatCa')}
          >
            Tất cả
            {chuaXemTatCa > 0 && <span className="badge bg-danger rounded-pill ms-1">{chuaXemTatCa}</span>}
          </button>
        </li>
        <li className="nav-item">
          <button
            type="button"
            className={'nav-link ' + (tab === 'heThong' ? 'active fw-bold text-dark' : 'text-danger')}
            onClick={() => setTab('heThong')}
          >
            Hệ thống / BQT
            {chuaXemHeThong > 0 && <span className="badge bg-danger rounded-pill ms-1">{chuaXemHeThong}</span>}
          </button>
        </li>
        <li className="nav-item">
          <button
            type="button"
            className={'nav-link ' + (tab === 'giaoDich' ? 'active fw-bold text-dark' : 'text-danger')}
            onClick={() => setTab('giaoDich')}
          >
            Giao dịch
            {chuaXemGiaoDich > 0 && <span className="badge bg-success rounded-pill ms-1">{chuaXemGiaoDich}</span>}
          </button>
        </li>
      </ul>

      {/* bang danh sach thong bao */}
      <div className="card shadow-sm border-0">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0 small">
            <thead className="table-light">
              <tr>
                <th>THỜI GIAN</th>
                <th>LOẠI</th>
                <th>NỘI DUNG THÔNG BÁO</th>
                <th>TRẠNG THÁI</th>
                <th className="text-end">THAO TÁC</th>
              </tr>
            </thead>
            <tbody>
              {danhSach.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center text-muted py-4">
                    Chưa có thông báo nào
                  </td>
                </tr>
              ) : (
                danhSach.map((tb) => (
                  <tr key={tb.id} className={tb.daXem ? 'text-muted' : 'fw-semibold'}>
                    <td className="text-nowrap">{tb.thoiGian}</td>
                    <td className="text-nowrap">
                      {tb.loai === 'heThong' ? (
                        <span className="badge bg-danger-subtle text-danger">Hệ thống</span>
                      ) : (
                        <span className="badge bg-success-subtle text-success">Giao dịch</span>
                      )}
                    </td>
                    <td>
                      <div
                        role="button"
                        onClick={() => dispatch(danhDauDaXem(tb.id))}
                      >
                        <div className={tb.daXem ? 'text-dark' : 'text-danger fw-bold'}>
                          {!tb.daXem && <i className="bi bi-circle-fill text-danger me-1" style={{ fontSize: '8px' }}></i>}
                          {tb.tieuDe}
                        </div>
                        <div className="text-muted fw-normal">{tb.noiDung}</div>
                      </div>
                      {tb.duongDan && (
                        <Link
                          to={tb.duongDan}
                          className="text-decoration-none small"
                          onClick={() => dispatch(danhDauDaXem(tb.id))}
                        >
                          Xem chi tiết &raquo;
                        </Link>
                      )}
                    </td>
                    <td className="text-nowrap">
                      {tb.daXem ? (
                        <span className="badge bg-secondary-subtle text-secondary">Đã xem</span>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-outline-success btn-sm py-0 px-2"
                          onClick={() => dispatch(danhDauDaXem(tb.id))}
                        >
                          Đã xem
                        </button>
                      )}
                    </td>
                    <td className="text-end text-nowrap">
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm py-0 px-2"
                        onClick={() => setIdCanXoa(tb.id)}
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* popup xac nhan xoa thong bao */}
      {idCanXoa && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 1050 }}
        >
          <div className="bg-white rounded shadow p-3" style={{ maxWidth: '360px', width: '90%' }}>
            <div className="fw-bold mb-2">Xác nhận xóa</div>
            <div className="small text-muted mb-3">Bạn có muốn xóa thông báo này không?</div>
            <div className="d-flex justify-content-end gap-2">
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setIdCanXoa('')}>
                Hủy
              </button>
              <button type="button" className="btn btn-danger btn-sm" onClick={xacNhanXoa}>
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default NotificationsPage;
