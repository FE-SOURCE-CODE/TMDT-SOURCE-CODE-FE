import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import CodeCard from '../../components/CodeCard';
import { setNgonNgu, setDanhMuc, setTheLoai, setGia, setSao, setSapXep, setTrang, setKieuXem, xoaLoc } from '../../store/slices/categorySlice';

const PG = 6;

function CatalogPage() {
    const dispatch = useDispatch();
    const loc = useLocation();
    const product = useSelector((state: any) => state?.product);
    const category = useSelector((state: any) => state?.category);
    const dsCode = product?.dsCode || [];
    const dsNN = category?.dsNgonNgu || [];
    const dsTL = category?.dsTheLoai || {};
    const dsGia = category?.dsKhoangGia || [];
    const lc = category?.loc;
    const kieu = category?.kieuXem;

    // vao tu trang chu co ?nn= thi loc san theo ngon ngu
    useEffect(() => {
        const nn = new URLSearchParams(loc.search).get('nn');
        if (nn) {
            dispatch(setNgonNgu(nn));
        }
    }, [loc.search, dispatch]);

    const kg = dsGia[lc.gia];

    // loc theo ngon ngu, the loai, khoang gia, sao
    let kq = dsCode.filter((c) => {
        if (lc.ngonNgu && c.ngonNgu !== lc.ngonNgu) return false;
        if (lc.danhMuc && c.danhMuc !== lc.danhMuc) return false;
        if (lc.theLoai && c.theLoai !== lc.theLoai) return false;
        if (c.phiTai < kg.min || c.phiTai > kg.max) return false;
        if (lc.sao > 0 && c.diemSao < lc.sao) return false;
        return true;
    });

    // sap xep ket qua
    kq = [...kq].sort((a, b) => {
        if (lc.sapXep === 'giaTang') return a.phiTai - b.phiTai;
        if (lc.sapXep === 'giaGiam') return b.phiTai - a.phiTai;
        if (lc.sapXep === 'taiNhieu') return b.luotTai - a.luotTai;
        if (lc.sapXep === 'saoCao') return b.diemSao - a.diemSao;
        return a.ngayDang < b.ngayDang ? 1 : -1;
    });

    // phan trang moi trang 6 code
    const tongTrang = Math.max(1, Math.ceil(kq.length / PG));
    const trang = Math.min(lc.trang, tongTrang);
    const hienThi = kq.slice((trang - 1) * PG, trang * PG);

    const dsTrang = [];
    for (let i = 1; i <= tongTrang; i++) {
        dsTrang.push(i);
    }

    return (
        <div className="catalog-page">
        <nav className="mb-3 small">
        <ol className="breadcrumb mb-0">
        <li className="breadcrumb-item">
        <Link to="/trang-chu" className="text-decoration-none text-muted">
    <i className="bi bi-house-door-fill me-1"></i>Trang chủ
        </Link>
        </li>
        <li className="breadcrumb-item active">Kho source code</li>
    </ol>
    </nav>

    <h5 className="fw-bold text-danger text-uppercase mb-3 pb-2 border-bottom">Kho Source Code</h5>

    <div className="row g-3">
    <div className="col-lg-3">
    <div className="card shadow-sm border-0 p-3 small">
    <div className="d-flex justify-content-between align-items-center mb-2">
    <span className="fw-bold text-uppercase">Bộ lọc</span>
    <button className="btn btn-link btn-sm text-danger p-0" onClick={() => dispatch(xoaLoc())}>
    Xóa lọc
    </button>
    </div>

    <div className="fw-bold mb-1">Ngôn ngữ</div>
    <select className="form-select form-select-sm mb-3" value={lc.ngonNgu} onChange={(e) => dispatch(setNgonNgu(e.target.value))}>
    <option value="">Tất cả</option>
    {dsNN.map((nn) => (
        <option key={nn} value={nn}>{nn}</option>
    ))}
    </select>

    <div className="fw-bold mb-1">Thể loại</div>
    {['', 'Website', 'Phần mềm', 'App', 'Game'].map((dm) => (
        <div key={dm} className="form-check">
    <input
        className="form-check-input"
        type="radio"
        name="danhMuc"
        id={'dm' + dm}
        checked={lc.danhMuc === dm}
        onChange={() => dispatch(setDanhMuc(dm))}
        />
        <label className="form-check-label" htmlFor={'dm' + dm}>{dm || 'Tất cả'}</label>
    </div>
    ))}
    {lc.danhMuc && (
        <select className="form-select form-select-sm mt-2" value={lc.theLoai} onChange={(e) => dispatch(setTheLoai(e.target.value))}>
        <option value="">Tất cả {lc.danhMuc}</option>
        {dsTL[lc.danhMuc].map((tl) => (
            <option key={tl} value={tl}>{tl}</option>
        ))}
        </select>
    )}

    <div className="fw-bold mt-3 mb-1">Khoảng giá</div>
    {dsGia.map((g, i) => (
        <div key={i} className="form-check">
    <input
        className="form-check-input"
        type="radio"
        name="gia"
        id={'gia' + i}
        checked={lc.gia === i}
        onChange={() => dispatch(setGia(i))}
        />
        <label className="form-check-label" htmlFor={'gia' + i}>{g.ten}</label>
        </div>
    ))}

    <div className="fw-bold mt-3 mb-1">Đánh giá</div>
    {[0, 4, 5].map((s) => (
        <div key={s} className="form-check">
    <input
        className="form-check-input"
        type="radio"
        name="sao"
        id={'sao' + s}
        checked={lc.sao === s}
        onChange={() => dispatch(setSao(s))}
        />
        <label className="form-check-label" htmlFor={'sao' + s}>
    {s === 0 ? 'Tất cả' : s === 5 ? '5 sao' : 'Từ 4 sao trở lên'}
        </label>
        </div>
    ))}
    </div>
    </div>

    <div className="col-lg-9">
    <div className="card shadow-sm border-0 p-2 mb-3">
    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 small">
        <span>Tìm thấy <b className="text-danger">{kq.length}</b> source code</span>
    <div className="d-flex align-items-center gap-2">
    <select className="form-select form-select-sm" value={lc.sapXep} onChange={(e) => dispatch(setSapXep(e.target.value))}>
    <option value="moi">Sắp xếp: Mới nhất</option>
    <option value="giaTang">Giá từ thấp đến cao</option>
    <option value="giaGiam">Giá từ cao đến thấp</option>
    <option value="taiNhieu">Tải nhiều nhất</option>
    <option value="saoCao">Đánh giá cao nhất</option>
    </select>
    <div className="btn-group btn-group-sm">
    <button className={kieu === 'luoi' ? 'btn btn-danger' : 'btn btn-outline-danger'} onClick={() => dispatch(setKieuXem('luoi'))}>
    <i className="bi bi-grid-fill"></i>
        </button>
        <button className={kieu === 'ds' ? 'btn btn-danger' : 'btn btn-outline-danger'} onClick={() => dispatch(setKieuXem('ds'))}>
    <i className="bi bi-list-ul"></i>
        </button>
        </div>
        </div>
        </div>
        </div>

    {hienThi.length === 0 && (
        <div className="card shadow-sm border-0 text-center text-muted py-5 small">
            Không có source code nào phù hợp bộ lọc
    </div>
    )}

    {kieu === 'luoi' ? (
        <div className="row g-3">
            {hienThi.map((c) => (
                    <div key={c.id} className="col-6 col-xl-4">
                <CodeCard c={c} kieu="luoi" />
                    </div>
    ))}
        </div>
    ) : (
        <div>
            {hienThi.map((c) => (
                    <CodeCard key={c.id} c={c} kieu="ds" />
    ))}
        </div>
    )}

    {kq.length > 0 && (
        <ul className="pagination pagination-sm justify-content-center mt-3">
        <li className={trang === 1 ? 'page-item disabled' : 'page-item'}>
        <button className="page-link" onClick={() => dispatch(setTrang(trang - 1))}>&laquo;</button>
    </li>
        {dsTrang.map((p) => (
            <li key={p} className={p === trang ? 'page-item active' : 'page-item'}>
            <button className="page-link" onClick={() => dispatch(setTrang(p))}>{p}</button>
        </li>
        ))}
        <li className={trang === tongTrang ? 'page-item disabled' : 'page-item'}>
        <button className="page-link" onClick={() => dispatch(setTrang(trang + 1))}>&raquo;</button>
    </li>
    </ul>
    )}
    </div>
    </div>
    </div>
);
}

export default CatalogPage;
