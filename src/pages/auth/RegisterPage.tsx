import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { dangKy, dangNhapMXH, trungTenDN, trungEmail } from '../../store/slices/authSlice';

function RegisterPage() {
    const dispatch = useDispatch();
    const nav = useNavigate();
    const auth = useSelector((state: any) => state?.auth);
    const dsTK = auth?.dsTaiKhoan || [];

    const [f, setF] = useState({ hoTen: '', tk: '', email: '', mk: '', nl: '' });
    const [dongY, setDongY] = useState(false);
    const [hien, setHien] = useState(false);
    const [loi, setLoi] = useState<any>({});

    if (auth?.nguoiDung) {
        return <Navigate to="/trang-chu" replace />;
    }

    const doi = (e: any) => {
        setF({ ...f, [e.target.name]: e.target.value });
    };

    const submit = (e: any) => {
        e.preventDefault();
        const l: any = {};
        const tk = f.tk.trim();
        const email = f.email.trim();

        if (!f.hoTen.trim()) l.hoTen = 'Vui lòng nhập họ tên';

        if (!tk) l.tk = 'Vui lòng nhập tên đăng nhập';
        else if (tk.length < 4) l.tk = 'Tên đăng nhập tối thiểu 4 ký tự';
        else if (/\s/.test(tk)) l.tk = 'Tên đăng nhập không được có khoảng trắng';
        else if (trungTenDN(dsTK, tk)) l.tk = 'Tên đăng nhập đã tồn tại';

        // kiem tra email co dang abc@xyz.com
        if (!email) l.email = 'Vui lòng nhập email';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) l.email = 'Email không hợp lệ';
        else if (trungEmail(dsTK, email)) l.email = 'Email đã được sử dụng';

        if (!f.mk) l.mk = 'Vui lòng nhập mật khẩu';
        else if (f.mk.length < 6) l.mk = 'Mật khẩu tối thiểu 6 ký tự';

        if (!f.nl) l.nl = 'Vui lòng nhập lại mật khẩu';
        else if (f.nl !== f.mk) l.nl = 'Mật khẩu nhập lại không khớp';

        if (!dongY) l.dongY = 'Bạn cần đồng ý với điều khoản sử dụng';

        setLoi(l);
        if (Object.keys(l).length > 0) return;

        dispatch(dangKy({ hoTen: f.hoTen.trim(), tenDangNhap: tk, email: email, matKhau: f.mk }));
        nav('/dang-nhap', { state: { msg: 'Đăng ký thành công, mời bạn đăng nhập' } });
    };

    const mxh = (ten: string) => {
        dispatch(dangNhapMXH(ten));
        nav('/trang-chu');
    };

    return (
        <div className="auth-box">
            <div className="card shadow-sm border-0 p-4">
                <h4 className="fw-bold text-danger text-center mb-1">ĐĂNG KÝ</h4>
                <p className="text-center text-muted small mb-3">Tạo tài khoản để mua và bán source code</p>

                <form onSubmit={submit} noValidate>
                    <div className="mb-3">
                        <label className="form-label small fw-bold">Họ và tên</label>
                        <input name="hoTen" type="text" className={loi.hoTen ? 'form-control is-invalid' : 'form-control'} value={f.hoTen} onChange={doi} placeholder="Nguyễn Văn A" />
                        {loi.hoTen && <div className="invalid-feedback">{loi.hoTen}</div>}
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-bold">Tên đăng nhập</label>
                        <input name="tk" type="text" className={loi.tk ? 'form-control is-invalid' : 'form-control'} value={f.tk} onChange={doi} placeholder="Ít nhất 4 ký tự" />
                        {loi.tk && <div className="invalid-feedback">{loi.tk}</div>}
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-bold">Email</label>
                        <input name="email" type="text" className={loi.email ? 'form-control is-invalid' : 'form-control'} value={f.email} onChange={doi} placeholder="email@example.com" />
                        {loi.email && <div className="invalid-feedback">{loi.email}</div>}
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-bold">Mật khẩu</label>
                        <div className="input-group has-validation">
                            <input
                                name="mk"
                                type={hien ? 'text' : 'password'}
                                className={loi.mk ? 'form-control is-invalid' : 'form-control'}
                                value={f.mk}
                                onChange={doi}
                                placeholder="Ít nhất 6 ký tự"
                            />
                            <button type="button" className="btn btn-outline-secondary" onClick={() => setHien(!hien)}>
                                <i className={hien ? 'bi bi-eye-slash' : 'bi bi-eye'}></i>
                            </button>
                            {loi.mk && <div className="invalid-feedback">{loi.mk}</div>}
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-bold">Nhập lại mật khẩu</label>
                        <input name="nl" type={hien ? 'text' : 'password'} className={loi.nl ? 'form-control is-invalid' : 'form-control'} value={f.nl} onChange={doi} placeholder="Nhập lại mật khẩu" />
                        {loi.nl && <div className="invalid-feedback">{loi.nl}</div>}
                    </div>

                    <div className="form-check mb-3">
                        <input className={loi.dongY ? 'form-check-input is-invalid' : 'form-check-input'} type="checkbox" id="dongY" checked={dongY} onChange={(e) => setDongY(e.target.checked)} />
                        <label className="form-check-label small" htmlFor="dongY">Tôi đồng ý với điều khoản sử dụng</label>
                        {loi.dongY && <div className="invalid-feedback">{loi.dongY}</div>}
                    </div>

                    <button type="submit" className="btn btn-danger w-100 fw-bold">ĐĂNG KÝ</button>
                </form>

                <div className="hoac my-3 small text-muted">hoặc</div>

                <button className="btn btn-outline-danger w-100 mb-2" onClick={() => mxh('Google')}>
                    <i className="bi bi-google me-2"></i> Đăng ký bằng Google
                </button>
                <button className="btn btn-primary w-100" onClick={() => mxh('Facebook')}>
                    <i className="bi bi-facebook me-2"></i> Đăng ký bằng Facebook
                </button>

                <div className="text-center small mt-3">
                    Đã có tài khoản? <Link to="/dang-nhap" className="fw-bold text-decoration-none">Đăng nhập</Link>
                </div>
            </div>
        </div>
    );
}

export default RegisterPage;
