import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

function ShopNav() {
    const nav = useNavigate();
    const [kw, setKw] = useState('');

    const timKiem = (e: any) => {
        e.preventDefault();
        const k = kw.trim();
        if (!k) return;
        const che = /^(tc)?[0-9]+$/i.test(k) ? 'ma' : 'tu-khoa';
        nav('/tim-kiem?q=' + encodeURIComponent(k) + '&che=' + che);
    };

    const cls = ({ isActive }: any) => (isActive ? 'nav-link fw-bold text-danger' : 'nav-link text-dark');

    return (
        <div className="card shadow-sm border-0 mb-3">
            <div className="d-flex flex-wrap align-items-center gap-2 px-3 py-2">
                <ul className="nav small">
                    <li className="nav-item">
                        <NavLink to="/trang-chu" className={cls}>Trang chủ</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/kho-code" className={cls}>Kho code</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/top-code" className={cls}>Top code</NavLink>
                    </li>
                </ul>

                <form className="d-flex flex-grow-1 mx-lg-3" onSubmit={timKiem}>
                    <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Tìm tên hoặc mã code..."
                        value={kw}
                        onChange={(e) => setKw(e.target.value)}
                    />
                    <button className="btn btn-danger btn-sm ms-1" type="submit">
                        <i className="bi bi-search"></i>
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ShopNav;
