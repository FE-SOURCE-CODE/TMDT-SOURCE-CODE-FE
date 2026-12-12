import { useState } from 'react';
import { Link, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { dangNhap, dangNhapMXH, loiDangNhap } from '../../store/slices/authSlice';

function LoginPage() {
    const dispatch = useDispatch();
    const nav = useNavigate();
    const loc = useLocation();
    const auth = useSelector((state: any) => state?.auth);
    const dsTK = auth?.dsTaiKhoan || [];

    const [tk, setTk] = useState('');
    const [mk, setMk] = useState('');
    const [hien, setHien] = useState(false);
    const [loi, setLoi] = useState<any>({});

    const msg = (loc.state as any)?.msg;

    if (auth?.nguoiDung) {
        return <Navigate to="/trang-chu" replace />;
    }

    const submit = (e: any) => {
        e.preventDefault();
        const l: any = {};
        if (!tk.trim()) l.tk = 'Vui lòng nhập tên đăng nhập';
        if (!mk) l.mk = 'Vui lòng nhập mật khẩu';
        if (!l.tk && !l.mk) {
            // kiem tra ten dang nhap (hoac email) va mat khau, ham dung chung voi authSlice
            const e2 = loiDangNhap(dsTK, tk, mk);
            if (e2) l.chung = e2;
        }
        setLoi(l);
        if (Object.keys(l).length > 0) return;
        dispatch(dangNhap({ tk: tk.trim(), mk: mk }));
        nav('/trang-chu');
    };

    const mxh = (ten: string) => {
        dispatch(dangNhapMXH(ten));
        nav('/trang-chu');
    };

    return (
        <div className="auth-box">
            <div className="card shadow-sm border-0 p-4">
                <h4 className="fw-bold text-danger text-center mb-1">ĐĂNG NHẬP</h4>
                <p className="text-center text-muted small mb-3">Chào mừng bạn quay lại sàn source code</p>

                {msg && <div className="alert alert-success py-2 small">{msg}</div>}
                {loi.chung && <div className="alert alert-danger py-2 small">{loi.chung}</div>}

                <form onSubmit={submit} noValidate>
                    <div className="mb-3">
                        <label className="form-label small fw-bold">Tên đăng nhập hoặc email</label>
                        <input
                            type="text"
                            className={loi.tk ? 'form-control is-invalid' : 'form-control'}
                            value={tk}
                            onChange={(e) => setTk(e.target.value)}
                            placeholder="Nhập tên đăng nhập"
                        />
                        {loi.tk && <div className="invalid-feedback">{loi.tk}</div>}
                    </div>

                    <div className="mb-2">
                        <label className="form-label small fw-bold">Mật khẩu</label>
                        <div className="input-group has-validation">
                            <input
                                type={hien ? 'text' : 'password'}
                                className={loi.mk ? 'form-control is-invalid' : 'form-control'}
                                value={mk}
                                onChange={(e) => setMk(e.target.value)}
                                placeholder="Nhập mật khẩu"
                            />
                            <button type="button" className="btn btn-outline-secondary" onClick={() => setHien(!hien)}>
                                <i className={hien ? 'bi bi-eye-slash' : 'bi bi-eye'}></i>
                            </button>
                            {loi.mk && <div className="invalid-feedback">{loi.mk}</div>}
                        </div>
                    </div>

                    <div className="text-end mb-3">
                        <Link to="/quen-mat-khau" className="small text-decoration-none">Quên mật khẩu?</Link>
                    </div>

                    <button type="submit" className="btn btn-danger w-100 fw-bold">ĐĂNG NHẬP</button>
                </form>

                <div className="hoac my-3 small text-muted">hoặc</div>

                <button className="btn btn-outline-danger w-100 mb-2" onClick={() => mxh('Google')}>
                    <i className="bi bi-google me-2"></i> Đăng nhập bằng Google
                </button>
                <button className="btn btn-primary w-100" onClick={() => mxh('Facebook')}>
                    <i className="bi bi-facebook me-2"></i> Đăng nhập bằng Facebook
                </button>

                <div className="text-center small mt-3">
                    Chưa có tài khoản? <Link to="/dang-ky" className="fw-bold text-decoration-none">Đăng ký ngay</Link>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;
