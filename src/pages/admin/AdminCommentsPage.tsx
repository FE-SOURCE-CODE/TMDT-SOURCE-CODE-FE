import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function AdminCommentsPage() {
  const wallet = useSelector((state: any) => state?.wallet);
  const codeDaMua = wallet?.codeDaMua || [];

  const [tab, setTab] = useState('binhLuan');
  const [tuKhoa, setTuKhoa] = useState('');
  const [mucCanXoa, setMucCanXoa] = useState<any>(null);

  const [dsBinhLuan, setDsBinhLuan] = useState<any[]>([
    {
      id: 'BL101',
      thoiGian: '2026-11-20 14:30',
      maCode: '107183',
      tenCode: 'Đồ án hệ thống đặt lịch khám cho phòng khám online',
      noiDung: 'Code này có hỗ trợ xuất file Excel không bạn?',
      thanhVien: 'minhquan99',
    },
    {
      id: 'BL102',
      thoiGian: '2026-11-22 09:15',
      maCode: '107182',
      tenCode: 'Website bán hàng điện máy React + NodeJS',
      noiDung: 'Mình đã trả lời hướng dẫn cài đặt ở phần mô tả rồi nhé.',
      thanhVien: 'codedao',
    },
    {
      id: 'BL103',
      thoiGian: '2026-11-25 16:40',
      maCode: '107183',
      tenCode: 'Đồ án hệ thống đặt lịch khám cho phòng khám online',
      noiDung: 'Cài đặt trên XAMPP bản mới nhất có bị lỗi gì không?',
      thanhVien: 'hoangnam',
    },
  ]);

  // tao danh sach danh gia tu du lieu mua code
  const dsDanhGiaMacDinh: any[] = [];
  for (let i = 0; i < codeDaMua.length; i++) {
    if (codeDaMua[i].soSao && codeDaMua[i].soSao > 0) {
      dsDanhGiaMacDinh.push({
        id: codeDaMua[i].id,
        thoiGian: codeDaMua[i].ngayMua,
        maCode: codeDaMua[i].maCode,
        tenCode: codeDaMua[i].tenCode,
        soSao: codeDaMua[i].soSao,
        noiDung: codeDaMua[i].nhanXet || '',
        thanhVien: wallet?.thanhVien?.hoTen || 'NHÂN TRƯƠNG',
      });
    }
  }
  const [dsDanhGia, setDsDanhGia] = useState<any[]>(dsDanhGiaMacDinh);

  // lay danh sach theo tab dang chon
  const danhSach = tab === 'binhLuan' ? dsBinhLuan : dsDanhGia;

  // xoa binh luan hoac danh gia
  const handleXacNhanXoa = () => {
    if (!mucCanXoa) return;
    if (tab === 'binhLuan') {
      setDsBinhLuan(dsBinhLuan.filter((x) => x.id !== mucCanXoa.id));
    } else {
      setDsDanhGia(dsDanhGia.filter((x) => x.id !== mucCanXoa.id));
    }
    setMucCanXoa(null);
  };

  return (
    <div className="admin-page bg-white border rounded p-3">
      <div className="d-flex flex-wrap justify-content-between align-items-center pb-2 mb-3 border-bottom gap-2">
        <div>
          <span className="fw-bold text-uppercase me-2">QUẢN LÝ BÌNH LUẬN - ĐÁNH GIÁ</span>
          <span className="text-muted small">
            Quản lý bình luận và đánh giá của tất cả thành viên
          </span>
        </div>
        <input
          type="text"
          className="form-control form-control-sm"
          style={{ width: '240px' }}
          placeholder="Tìm thành viên, code, nội dung..."
          value={tuKhoa}
          onChange={(e) => setTuKhoa(e.target.value)}
        />
      </div>

      {/* 2 tab: Binh luan & Danh gia */}
      <ul className="nav nav-tabs small mb-0">
        <li className="nav-item">
          <button
            type="button"
            className={'nav-link ' + (tab === 'binhLuan' ? 'active' : 'bg-light')}
            onClick={() => setTab('binhLuan')}
          >
            Bình luận ({dsBinhLuan.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            type="button"
            className={'nav-link ' + (tab === 'danhGia' ? 'active' : 'bg-light')}
            onClick={() => setTab('danhGia')}
          >
            Đánh giá ({dsDanhGia.length})
          </button>
        </li>
      </ul>

      <div className="table-responsive border border-top-0">
        <table className="table table-hover align-middle mb-0 small">
          <thead className="table-light">
            <tr>
              <th>MÃ</th>
              <th>THỜI GIAN</th>
              <th>SOURCE CODE</th>
              <th>THÀNH VIÊN</th>
              {tab === 'danhGia' && <th>SỐ SAO</th>}
              <th>NỘI DUNG</th>
              <th className="text-end">THAO TÁC</th>
            </tr>
          </thead>
          <tbody>
            {danhSach.length === 0 ? (
              <tr>
                <td colSpan={tab === 'danhGia' ? 7 : 6} className="text-center text-muted py-4">
                  Không có dữ liệu
                </td>
              </tr>
            ) : (
              danhSach.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td className="text-muted text-nowrap">{item.thoiGian}</td>
                  <td>
                    <Link to={'/code/' + item.maCode} className="text-decoration-none">
                      {item.tenCode}
                    </Link>
                  </td>
                  <td>{item.thanhVien}</td>
                  {tab === 'danhGia' && (
                    <td className="text-warning text-nowrap">
                      {item.soSao} <i className="bi bi-star-fill"></i>
                    </td>
                  )}
                  <td>{item.noiDung}</td>
                  <td className="text-end text-nowrap">
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm py-0 px-2"
                      onClick={() => setMucCanXoa(item)}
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

      {/* popup xac nhan xoa */}
      <div
        className="modal nen-modal"
        style={{ display: mucCanXoa ? 'flex' : 'none', alignItems: 'center', justifyContent: 'center' }}
      >
        <div className="bg-white rounded p-3 shadow" style={{ maxWidth: '380px', width: '90%' }}>
          <div className="mb-3 small">
            Bạn có muốn xóa mục <strong>{mucCanXoa?.id}</strong> không?
          </div>
          <div className="d-flex justify-content-end gap-2">
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setMucCanXoa(null)}>
              Hủy
            </button>
            <button type="button" className="btn btn-danger btn-sm" onClick={handleXacNhanXoa}>
              Xóa
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminCommentsPage;
