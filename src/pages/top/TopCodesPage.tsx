import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { boDau, fmtGia, sao, anhLoi } from '../../utils/text';

function TopCodesPage() {
    const product = useSelector((state: any) => state?.product);
    const dsCode = product?.dsCode || [];

    const [kw, setKw] = useState('');
    const [key, setKey] = useState('luotTai');
    const [dir, setDir] = useState('giam');
    const [size, setSize] = useState(10);
    const [pg, setPg] = useState(1);

    // lay top 20 theo luot tai, giu nguyen hang du sau do sap xep lai
    const top = [...dsCode].sort((a, b) => b.luotTai - a.luotTai).slice(0, 20);
    const dsHang = top.map((c, i) => ({ ...c, hang: i + 1 }));

    let rows = dsHang.filter((c) => {
        const k = boDau(kw.trim());
        return boDau(c.tenCode + ' ' + c.maCode + ' ' + c.ngonNgu).includes(k);
    });

    // sap xep theo cot dang chon
    rows = [...rows].sort((a, b) => {
        const x = a[key];
        const y = b[key];
        if (x === y) return 0;
        if (dir === 'tang') return x > y ? 1 : -1;
        return x < y ? 1 : -1;
    });

    const tong = rows.length;
    const tongTrang = Math.max(1, Math.ceil(tong / size));
    const trang = Math.min(pg, tongTrang);
    const bd = (trang - 1) * size;
    const hienThi = rows.slice(bd, bd + size);

    const dsTrang = [];
    for (let i = 1; i <= tongTrang; i++) {
        dsTrang.push(i);
    }

    // bam cung 1 cot thi dao chieu, doi cot thi sap giam dan
    const bamCot = (k: string) => {
        if (key === k) {
            setDir(dir === 'tang' ? 'giam' : 'tang');
        } else {
            setKey(k);
            setDir('giam');
        }
        setPg(1);
    };

    const mui = (k: string) => {
        if (key !== k) return <i className="bi bi-arrow-down-up ms-1 text-muted"></i>;
        return dir === 'tang' ? <i className="bi bi-sort-up ms-1"></i> : <i className="bi bi-sort-down ms-1"></i>;
    };

    return (
        <div className="top-page">
            <nav className="mb-3 small">
                <ol className="breadcrumb mb-0">
                    <li className="breadcrumb-item">
                        <Link to="/trang-chu" className="text-decoration-none text-muted">
                            <i className="bi bi-house-door-fill me-1"></i>Trang chủ
                        </Link>
                    </li>
                    <li className="breadcrumb-item active">Bảng xếp hạng TOP CODE</li>
                </ol>
            </nav>
            <h5 className="fw-bold text-danger text-uppercase mb-3 pb-2 border-bottom">
                <i className="bi bi-trophy-fill me-2"></i>Top 20 code tải nhiều nhất tháng
            </h5>

            <div className="card shadow-sm border-0 p-3">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3 small">
                    <div className="d-flex align-items-center gap-2">
                        Hiển thị
                        <select
                            className="form-select form-select-sm w-auto"
                            value={size}
                            onChange={(e) => {
                                setSize(Number(e.target.value));
                                setPg(1);
                            }}
                        >
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={20}>20</option>
                        </select>
                        mục
                    </div>
                    <div className="d-flex align-items-center gap-2">
                        Tìm kiếm:
                        <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Tên, mã code, ngôn ngữ..."
                            value={kw}
                            onChange={(e) => {
                                setKw(e.target.value);
                                setPg(1);
                            }}
                        />
                    </div>
                </div>
                <div className="table-responsive">
                    <table className="table table-bordered table-hover align-middle small tbl-top">
                        <thead className="table-light">
                        <tr>
                            <th className="text-center">Hạng</th>
                            <th>Ảnh</th>
                            <th>Mã code</th>
                            <th>Tên source code</th>
                            <th>Ngôn ngữ</th>
                            <th className="sortable" onClick={() => bamCot('luotTai')}>Lượt tải{mui('luotTai')}</th>
                            <th className="sortable" onClick={() => bamCot('phiTai')}>Giá bán{mui('phiTai')}</th>
                            <th className="sortable" onClick={() => bamCot('diemSao')}>Điểm sao{mui('diemSao')}</th>
                        </tr>
                        </thead>
                        <tbody>
                        {hienThi.map((c) => (
                            <tr key={c.id}>
                                <td className="text-center">
                                    <span className={c.hang <= 3 ? 'badge bg-danger' : 'badge bg-secondary'}>{c.hang}</span>
                                </td>
                                <td>
                                    <img src={c.anh} alt={c.maCode} className="anh-bang" onError={anhLoi} />
                                </td>
                                <td className="fw-bold text-success">{c.maCode}</td>
                                <td>
                                    <Link to={'/code/' + c.maCode} className="text-dark text-decoration-none fw-bold">
                                        {c.tenCode}
                                    </Link>
                                </td>
                                <td>{c.ngonNgu}</td>
                                <td className="fw-bold">{c.luotTai}</td>
                                <td className="text-danger fw-bold">{fmtGia(c.phiTai)}</td>
                                <td className="text-warning">
                                    {sao(c.diemSao)} <span className="text-muted">{c.diemSao}</span>
                                </td>
                            </tr>
                        ))}
                        {hienThi.length === 0 && (
                            <tr>
                                <td colSpan={8} className="text-center text-muted py-4">Không tìm thấy dữ liệu phù hợp</td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
                <div className="d-flex flex-wrap justify-content-between align-items-center small">
          <span>
            Hiển thị {tong === 0 ? 0 : bd + 1} đến {Math.min(bd + size, tong)} trong {tong} mục
          </span>
                    <ul className="pagination pagination-sm mb-0">
                        <li className={trang === 1 ? 'page-item disabled' : 'page-item'}>
                            <button className="page-link" onClick={() => setPg(trang - 1)}>Trước</button>
                        </li>
                        {dsTrang.map((p) => (
                            <li key={p} className={p === trang ? 'page-item active' : 'page-item'}>
                                <button className="page-link" onClick={() => setPg(p)}>{p}</button>
                            </li>
                        ))}
                        <li className={trang === tongTrang ? 'page-item disabled' : 'page-item'}>
                            <button className="page-link" onClick={() => setPg(trang + 1)}>Sau</button>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default TopCodesPage;
