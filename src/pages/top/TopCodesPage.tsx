import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { boDau, fmtGia, sao } from '../../utils/text';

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


        </div>
    );
}

export default TopCodesPage;
