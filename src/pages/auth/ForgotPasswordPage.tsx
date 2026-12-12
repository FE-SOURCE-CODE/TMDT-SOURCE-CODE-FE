import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { datLaiMatKhau, trungEmail } from '../../store/slices/authSlice';

function ForgotPasswordPage() {
    const dispatch = useDispatch();
    const nav = useNavigate();
    const auth = useSelector((state: any) => state?.auth);
    const dsTK = auth?.dsTaiKhoan || [];

    const [buoc, setBuoc] = useState(1);
    const [email, setEmail] = useState('');
    const [ma, setMa] = useState('');
    const [nhapMa, setNhapMa] = useState('');
    const [mk, setMk] = useState('');
    const [nl, setNl] = useState('');
    const [loi, setLoi] = useState<any>({});

    if (auth?.nguoiDung) {
        return <Navigate to="/trang-chu" replace />;
    }

    // tao ma xac nhan gia lap 6 so, khong co be nen hien thang len man hinh
    const guiMa = () => {
        setMa(String(Math.floor(100000 + Math.random() * 900000)));
    };

    const buoc1 = (e: any) => {
        e.preventDefault();
        const l: any = {};
        const em = email.trim();
        if (!em) l.email = 'Vui lòng nhập email';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) l.email = 'Email không hợp lệ';
        else if (!trungEmail(dsTK, em)) l.email = 'Không tìm thấy tài khoản dùng email này';
        setLoi(l);
        if (Object.keys(l).length > 0) return;
        guiMa();
        setBuoc(2);
    };

    const buoc2 = (e: any) => {
        e.preventDefault();
        const l: any = {};
        if (!nhapMa.trim()) l.ma = 'Vui lòng nhập mã xác nhận';
        else if (nhapMa.trim() !== ma) l.ma = 'Mã xác nhận không đúng';

        if (!mk) l.mk = 'Vui lòng nhập mật khẩu mới';
        else if (mk.length < 6) l.mk = 'Mật khẩu tối thiểu 6 ký tự';

        if (!nl) l.nl = 'Vui lòng nhập lại mật khẩu mới';
        else if (nl !== mk) l.nl = 'Mật khẩu nhập lại không khớp';

        setLoi(l);
        if (Object.keys(l).length > 0) return;
        dispatch(datLaiMatKhau({ email: email.trim(), matKhau: mk }));
        nav('/dang-nhap', { state: { msg: 'Đặt lại mật khẩu thành công, mời bạn đăng nhập' } });
    };

    return (
        <div className="auth-box">
            <div className="card shadow-sm border-0 p-4">
                <h4 className="fw-bold text-danger text-center mb-1">QUÊN MẬT KHẨU</h4>
                <p className="text-center text-muted small mb-3">
                    {buoc === 1 ? 'Nhập email đã đăng ký để nhận mã xác nhận' : 'Nhập mã xác nhận và mật khẩu mới'}
                </p>

                {buoc === 1 && (
                    <form onSubmit={buoc1} noValidate>
                        <div className="mb-3">
                            <label className="form-label small fw-bold">Email</label>
                            <input
                                type="text"
                                className={loi.email ? 'form-control is-invalid' : 'form-control'}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="email@example.com"
                            />
                            {loi.email && <div className="invalid-feedback">{loi.email}</div>}
                        </div>
                        <button type="submit" className="btn btn-danger w-100 fw-bold">GỬI MÃ XÁC NHẬN</button>
                    </form>
                )}

                {buoc === 2 && (
                    <form onSubmit={buoc2} noValidate>
                        <div className="alert alert-info py-2 small">
                            Mã xác nhận (giả lập): <b className="fs-6">{ma}</b>
                            <button type="button" className="btn btn-link btn-sm p-0 ms-2" onClick={guiMa}>Gửi lại</button>
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-bold">Mã xác nhận</label>
                            <input
                                type="text"
                                className={loi.ma ? 'form-control is-invalid' : 'form-control'}
                                value={nhapMa}
                                onChange={(e) => setNhapMa(e.target.value)}
                                placeholder="Nhập mã 6 số"
                            />
                            {loi.ma && <div className="invalid-feedback">{loi.ma}</div>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-bold">Mật khẩu mới</label>
                            <input
                                type="password"
                                className={loi.mk ? 'form-control is-invalid' : 'form-control'}
                                value={mk}
                                onChange={(e) => setMk(e.target.value)}
                                placeholder="Ít nhất 6 ký tự"
                            />
                            {loi.mk && <div className="invalid-feedback">{loi.mk}</div>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-bold">Nhập lại mật khẩu mới</label>
                            <input
                                type="password"
                                className={loi.nl ? 'form-control is-invalid' : 'form-control'}
                                value={nl}
                                onChange={(e) => setNl(e.target.value)}
                                placeholder="Nhập lại mật khẩu mới"
                            />
                            {loi.nl && <div className="invalid-feedback">{loi.nl}</div>}
                        </div>

                        <button type="submit" className="btn btn-danger w-100 fw-bold">ĐẶT LẠI MẬT KHẨU</button>
                    </form>
                )}

                <div className="text-center small mt-3">
                    <Link to="/dang-nhap" className="text-decoration-none">
                        <i className="bi bi-arrow-left me-1"></i>Quay lại đăng nhập
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default ForgotPasswordPage;
