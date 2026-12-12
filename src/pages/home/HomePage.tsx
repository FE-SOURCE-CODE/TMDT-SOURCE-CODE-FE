import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import CodeCard from '../../components/CodeCard';

const banners = [
    { tt: 'CODE - SÀN MÃ NGUỒN SỐ 1', nd: 'Hàng trăm source code, đồ án chất lượng cho sinh viên và lập trình viên', bg: 'bn1' },
    { tt: 'ĐĂNG CODE - NHẬN 70% DOANH THU', nd: 'Mỗi lượt tải bạn nhận 70%, tiền về ví sau 3 - 4 ngày', bg: 'bn2' },
    { tt: 'NẠP TIỀN NHANH QUA VIETQR', nd: 'Chuyển khoản là cộng tiền, tải code ngay không cần chờ', bg: 'bn3' },
];

const camKet = [
    { icon: 'bi-patch-check-fill', tt: 'Code chất lượng', nd: 'Kiểm duyệt trước khi bán' },
    { icon: 'bi-headset', tt: 'Hỗ trợ 24/7', nd: 'Giải đáp mọi lúc' },
    { icon: 'bi-lightning-charge-fill', tt: 'Nạp tiền nhanh', nd: 'Qua VietQR tự động' },
    { icon: 'bi-cash-coin', tt: 'Rút tiền nhanh', nd: 'Về thẳng ngân hàng' },
];

function HomePage() {
    const product = useSelector((state: any) => state?.product);
    const category = useSelector((state: any) => state?.category);
    const dsCode = product?.dsCode || [];
    const dsHD = product?.dsHoatDong || [];
    const dsNN = category?.dsNgonNgu || [];

    const [bn, setBn] = useState(0);
    const [hd, setHd] = useState(0);

    useEffect(() => {
        const t = setInterval(() => {
            setBn((v) => (v + 1) % banners.length);
        }, 4000);
        return () => clearInterval(t);
    }, []);

    // tin hoat dong tu chay, danh sach rong thi khong chay
    useEffect(() => {
        if (dsHD.length === 0) return;
        const t = setInterval(() => {
            setHd((v) => (v + 1) % dsHD.length);
        }, 2500);
        return () => clearInterval(t);
    }, [dsHD.length]);

    // moi nhat theo ngay dang, noi bat theo luot xem
    const moi = [...dsCode].sort((a, b) => (a.ngayDang < b.ngayDang ? 1 : -1)).slice(0, 4);
    const noiBat = [...dsCode].sort((a, b) => b.luotXem - a.luotXem).slice(0, 4);

    // lay 5 tin lien tiep, quay vong khi het danh sach
    const hdHienThi = [];
    if (dsHD.length > 0) {
        for (let i = 0; i < 5; i++) {
            hdHienThi.push(dsHD[(hd + i) % dsHD.length]);
        }
    }

    const iconHD = (loai: string) => {
        if (loai === 'dangKy') return 'bi bi-person-plus-fill text-primary';
        if (loai === 'taiCode') return 'bi bi-download text-success';
        return 'bi bi-cash-coin text-warning';
    };

    return (
        <div className="home-page">
            <div className="row g-3">
                <div className="col-lg-3 order-2 order-lg-1">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-header bg-danger text-white fw-bold small">
                            <i className="bi bi-list me-1"></i> DANH MỤC NGÔN NGỮ
                        </div>
                        <div className="list-group list-group-flush small">
                            {dsNN.map((nn) => (
                                <Link
                                    key={nn}
                                    to={'/kho-code?nn=' + encodeURIComponent(nn)}
                                    className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                                >
                                    {nn}
                                    <i className="bi bi-chevron-right small text-muted"></i>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="col-lg-6 order-1 order-lg-2">
                    <div className={'banner ' + banners[bn].bg}>
                        <h4 className="fw-bold">{banners[bn].tt}</h4>
                        <p className="mb-3">{banners[bn].nd}</p>
                        <Link to="/kho-code" className="btn btn-light btn-sm fw-bold">
                            XEM KHO CODE <i className="bi bi-arrow-right"></i>
                        </Link>
                        <div className="dots">
                            {banners.map((b, i) => (
                                <span key={i} className={i === bn ? 'dot on' : 'dot'} onClick={() => setBn(i)}></span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="col-lg-3 order-3">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-header bg-success text-white fw-bold small">
                            <i className="bi bi-activity me-1"></i> HOẠT ĐỘNG GẦN ĐÂY
                        </div>
                        <ul className="list-group list-group-flush small">
                            {hdHienThi.length === 0 && <li className="list-group-item text-muted">Chưa có hoạt động nào</li>}
                            {hdHienThi.map((h, i) => (
                                <li key={h.id + '-' + i} className="list-group-item hd-item">
                                    <i className={iconHD(h.loai) + ' me-2'}></i>
                                    {h.nd}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <div className="row g-3 mt-1">
                {camKet.map((c) => (
                    <div key={c.tt} className="col-6 col-lg-3">
                        <div className="card shadow-sm border-0 p-3 d-flex flex-row align-items-center">
                            <i className={'bi ' + c.icon + ' fs-2 text-danger me-3'}></i>
                            <div>
                                <div className="fw-bold small">{c.tt}</div>
                                <div className="text-muted sub-small">{c.nd}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="d-flex justify-content-between align-items-center mt-4 mb-2 pb-2 border-bottom">
                <h6 className="fw-bold text-danger mb-0">SOURCE CODE MỚI NHẤT</h6>
                <Link to="/kho-code" className="small text-decoration-none">Xem tất cả &gt;&gt;</Link>
            </div>
            <div className="row g-3">
                {moi.map((c) => (
                    <div key={c.id} className="col-6 col-md-4 col-xl-3">
                        <CodeCard c={c} kieu="luoi" />
                    </div>
                ))}
            </div>

            <div className="d-flex justify-content-between align-items-center mt-4 mb-2 pb-2 border-bottom">
                <h6 className="fw-bold text-danger mb-0">SOURCE CODE NỔI BẬT</h6>
                <Link to="/top-code" className="small text-decoration-none">Xem bảng xếp hạng &gt;&gt;</Link>
            </div>
            <div className="row g-3">
                {noiBat.map((c) => (
                    <div key={c.id} className="col-6 col-md-4 col-xl-3">
                        <CodeCard c={c} kieu="luoi" />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default HomePage;
