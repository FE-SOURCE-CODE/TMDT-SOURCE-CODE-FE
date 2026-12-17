import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function CommentsPage() {
  const wallet = useSelector((state: any) => state?.wallet);
  const codeDaMua = wallet?.codeDaMua || [];

  const [tab, setTab] = useState('binhLuanCode');
  const [sapXep, setSapXep] = useState('moiNhat');
  const [dsBinhLuan, setDsBinhLuan] = useState<any[]>([
    {
      maBL: 'BL101',
      thoiGian: '2026-11-20 14:30',
      maCode: '107183',
      tenCode: 'Đồ án hệ thống đặt lịch khám cho phòng khám online',
      noiDung: 'Code này có hỗ trợ xuất file Excel không bạn?',
      thanhVien: 'minhquan99',
      loai: 'binhLuanCode',
      daXem: false,
    },
    {
      maBL: 'BL102',
      thoiGian: '2026-11-22 09:15',
      maCode: '107182',
      tenCode: 'Website bán hàng điện máy React + NodeJS',
      noiDung: 'Mình đã trả lời hướng dẫn cài đặt ở phần mô tả rồi nhé.',
      thanhVien: 'codedao',
      loai: 'traLoiToi',
      daXem: false,
    },
  ]);

  // dem so binh luan chua xem theo tung tab
  let chuaXemCode = 0;
  let chuaXemTraLoi = 0;
  for (let i = 0; i < dsBinhLuan.length; i++) {
    if (!dsBinhLuan[i].daXem) {
      if (dsBinhLuan[i].loai === 'binhLuanCode') {
        chuaXemCode++;
      } else if (dsBinhLuan[i].loai === 'traLoiToi') {
        chuaXemTraLoi++;
      }
    }
  }

  // lay danh sach hien thi theo tab dang chon
  let danhSach: any[] = [];
  if (tab === 'danhGia') {
    for (let i = 0; i < codeDaMua.length; i++) {
      if (codeDaMua[i].soSao && codeDaMua[i].soSao > 0) {
        danhSach.push({
          maBL: codeDaMua[i].id,
          thoiGian: codeDaMua[i].ngayMua,
          maCode: codeDaMua[i].maCode,
          tenCode: codeDaMua[i].tenCode,
          noiDung: codeDaMua[i].soSao + ' sao - ' + (codeDaMua[i].nhanXet || ''),
          thanhVien: wallet?.thanhVien?.hoTen || 'NHÂN TRƯƠNG',
          daXem: true,
        });
      }
    }
  } else {
    for (let i = 0; i < dsBinhLuan.length; i++) {
      if (dsBinhLuan[i].loai === tab) {
        danhSach.push(dsBinhLuan[i]);
      }
    }
  }

  // sap xep moi nhat hoac cu nhat
  danhSach.sort((a, b) => {
    if (sapXep === 'cuNhat') {
      return a.thoiGian.localeCompare(b.thoiGian);
    }
    return b.thoiGian.localeCompare(a.thoiGian);
  });

  // danh dau tat ca la da xem
  const handleDanhDauTatCa = () => {
    const dsMoi = dsBinhLuan.map((item) => ({ ...item, daXem: true }));
    setDsBinhLuan(dsMoi);
  };

  // danh dau 1 dong la da xem
  const handleDanhDauMot = (maBL: string) => {
    const dsMoi = dsBinhLuan.map((item) =>
      item.maBL === maBL ? { ...item, daXem: true } : item
    );
    setDsBinhLuan(dsMoi);
  };

  const tongSo = danhSach.length;
  const batDau = tongSo > 0 ? 1 : 0;

  return (
    <div className="comments-page bg-white border rounded p-3">
      {/* tieu de va nut danh dau tat ca */}
      <div className="d-flex flex-wrap justify-content-between align-items-center pb-2 mb-3 border-bottom gap-2">
        <div>
          <span className="fw-bold text-uppercase me-2">BÌNH LUẬN - ĐÁNH GIÁ</span>
          <span className="text-muted small">
            Quản lý bình luận và đánh giá của thành viên cho code đăng bán
          </span>
        </div>
        <button
          type="button"
          className="btn btn-danger btn-sm fw-semibold"
          onClick={handleDanhDauTatCa}
        >
          <i className="bi bi-eye-fill me-1"></i>Đánh dấu tất cả là &quot;Đã xem&quot;
        </button>
      </div>

      {/* 4 tab giong topcode */}
      <ul className="nav nav-tabs small mb-0">
        <li className="nav-item">
          <button
            type="button"
            className={'nav-link ' + (tab === 'binhLuanCode' ? 'active fw-bold text-dark' : 'text-danger bg-light')}
            onClick={() => setTab('binhLuanCode')}
          >
            Bình luận cho code{' '}
            <span className="badge bg-success rounded-pill ms-1">{chuaXemCode} Chưa xem</span>
          </button>
        </li>
        <li className="nav-item">
          <button
            type="button"
            className={'nav-link ' + (tab === 'traLoiToi' ? 'active fw-bold text-dark' : 'text-danger bg-light')}
            onClick={() => setTab('traLoiToi')}
          >
            Thành viên trả lời tôi{' '}
            <span className="badge bg-success rounded-pill ms-1">{chuaXemTraLoi} Chưa xem</span>
          </button>
        </li>
        <li className="nav-item">
          <button
            type="button"
            className={'nav-link ' + (tab === 'cuaToi' ? 'active fw-bold text-dark' : 'text-danger bg-light')}
            onClick={() => setTab('cuaToi')}
          >
            Bình luận của tôi
          </button>
        </li>
        <li className="nav-item">
          <button
            type="button"
            className={'nav-link ' + (tab === 'danhGia' ? 'active fw-bold text-dark' : 'text-danger bg-light')}
            onClick={() => setTab('danhGia')}
          >
            Đánh giá cho code
          </button>
        </li>
      </ul>

      {/* bang du lieu 7 cot */}
      <div className="table-responsive border border-top-0">
        <table className="table table-hover align-middle mb-0 small">
          <thead className="table-light">
            <tr>
              <th>MÃ BL</th>
              <th>THỜI GIAN</th>
              <th>SOURCE CODE</th>
              <th>BÌNH LUẬN</th>
              <th>THÀNH VIÊN</th>
              <th>LINK BÌNH LUẬN</th>
              <th>ĐÁNH DẤU</th>
            </tr>
          </thead>
          <tbody>
            {danhSach.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center text-muted py-4">
                  Không có dữ liệu
                </td>
              </tr>
            ) : (
              danhSach.map((item) => (
                <tr key={item.maBL} className={!item.daXem ? 'fw-semibold' : ''}>
                  <td>{item.maBL}</td>
                  <td className="text-muted text-nowrap">{item.thoiGian}</td>
                  <td>
                    <Link to={'/code/' + item.maCode} className="text-decoration-none">
                      {item.tenCode}
                    </Link>
                  </td>
                  <td>{item.noiDung}</td>
                  <td>{item.thanhVien}</td>
                  <td>
                    <Link to={'/code/' + item.maCode} className="btn btn-outline-secondary btn-sm py-0 px-2">
                      Xem
                    </Link>
                  </td>
                  <td>
                    {item.daXem ? (
                      <span className="badge bg-secondary">Đã xem</span>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-outline-success btn-sm py-0 px-2"
                        onClick={() => handleDanhDauMot(item.maBL)}
                      >
                        Đã xem
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* dong thong ke va sap xep ben duoi */}
      <div className="d-flex justify-content-between align-items-center mt-2 small">
        <div className="fw-semibold">
          {batDau} - {tongSo} / Tổng số {tongSo}
        </div>
        <select
          className="form-select form-select-sm"
          style={{ width: '130px' }}
          value={sapXep}
          onChange={(e) => setSapXep(e.target.value)}
        >
          <option value="moiNhat">Mới nhất</option>
          <option value="cuNhat">Cũ nhất</option>
        </select>
      </div>
    </div>
  );
}

export default CommentsPage;
