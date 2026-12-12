import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

const dsMH = [
    { k: 'pc', ten: 'PC', icon: 'bi-laptop', w: '100%' },
    { k: 'tab', ten: 'Tablet', icon: 'bi-tablet', w: '768px' },
    { k: 'mob', ten: 'Mobile', icon: 'bi-phone', w: '375px' },
];

function LiveDemoPage() {
    const { maCode } = useParams();
    const [mh, setMh] = useState('pc');
    const product = useSelector((state: any) => state?.product);
    const dsCode = product?.dsCode || [];
    const code = dsCode.find((c) => c.maCode === maCode);

    if (!code) {
        return (
            <div className="card shadow-sm border-0 text-center text-muted py-5 small">
                Không tìm thấy source code có mã {maCode}
                <div className="mt-2">
                    <Link to="/kho-code" className="btn btn-outline-danger btn-sm rounded-pill">Về kho code</Link>
                </div>
            </div>
        );
    }

    const cur = dsMH.find((m) => m.k === mh);

    return (
        <div className="demo-page">
            <nav className="mb-3 small">
                <ol className="breadcrumb mb-0">
                    <li className="breadcrumb-item">
                        <Link to="/trang-chu" className="text-decoration-none text-muted">
                            <i className="bi bi-house-door-fill me-1"></i>Trang chủ
                        </Link>
                    </li>
                    <li className="breadcrumb-item">
                        <Link to={'/code/' + code.maCode} className="text-decoration-none text-muted">{code.maCode}</Link>
                    </li>
                    <li className="breadcrumb-item active">Live demo</li>
                </ol>
            </nav>

            <div className="card shadow-sm border-0 p-2 mb-3">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                    <div className="fw-bold small text-danger">{code.tenCode}</div>

                    <div className="btn-group btn-group-sm">
                        {dsMH.map((m) => (
                            <button key={m.k} className={mh === m.k ? 'btn btn-danger' : 'btn btn-outline-danger'} onClick={() => setMh(m.k)}>
                                <i className={'bi ' + m.icon + ' me-1'}></i>
                                {m.ten}
                            </button>
                        ))}
                    </div>

                    <div className="d-flex gap-2">
                        {code.linkDemo && (
                            <a href={code.linkDemo} target="_blank" className="btn btn-outline-secondary btn-sm">
                                <i className="bi bi-box-arrow-up-right me-1"></i> Mở tab mới
                            </a>
                        )}
                        <Link to={'/code/' + code.maCode} className="btn btn-success btn-sm fw-bold">
                            <i className="bi bi-cart-check me-1"></i> Mua ngay
                        </Link>
                    </div>
                </div>
            </div>

            {code.linkDemo ? (
                <div className="demo-wrap">
                    <div className="text-center small text-muted mb-2">Đang xem ở chế độ {cur.ten} ({cur.w})</div>
                    <iframe src={code.linkDemo} title={code.maCode} className="demo-frame" style={{ width: cur.w }}></iframe>
                </div>
            ) : (
                <div className="card shadow-sm border-0 text-center text-muted py-5 small">
                    Source code này chưa có link live demo
                    <div className="mt-2">
                        <Link to={'/code/' + code.maCode} className="btn btn-outline-danger btn-sm rounded-pill">Xem chi tiết</Link>
                    </div>
                </div>
            )}
        </div>
    );
}

export default LiveDemoPage;
