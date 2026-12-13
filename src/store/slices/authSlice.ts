import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// khong co backend nen tai khoan chi luu tam o localStorage de demo, mat khau khong ma hoa
const docLS = (k: string, md: any) => {
    try {
        const s = localStorage.getItem(k);
        return s ? JSON.parse(s) : md;
    } catch {
        return md;
    }
};

const ghiLS = (k: string, v: any) => {
    try {
        localStorage.setItem(k, JSON.stringify(v));
    } catch {
        console.log('khong ghi duoc localStorage');
    }
};

export const timTK = (ds: any[], k: string) => {
    const x = k.trim().toLowerCase();
    return ds.find((t) => t.tenDangNhap.toLowerCase() === x || t.email.toLowerCase() === x);
};

export const trungTenDN = (ds: any[], tk: string) => {
    return ds.some((t) => t.tenDangNhap.toLowerCase() === tk.trim().toLowerCase());
};

export const trungEmail = (ds: any[], email: string) => {
    return ds.some((t) => t.email.toLowerCase() === email.trim().toLowerCase());
};

export const loiDangNhap = (ds: any[], tk: string, mk: string) => {
    const t = timTK(ds, tk);
    if (!t) return 'Tài khoản không tồn tại';
    if (t.matKhau !== mk) return 'Sai mật khẩu, vui lòng thử lại';
    return '';
};

// tai khoan mau, nhantruong trung ten voi thanh vien trong walletSlice de header 2 ben cung ten
const taiKhoanMau = { hoTen: 'NHÂN TRƯƠNG', tenDangNhap: 'nhantruong', email: 'nhannhd1004@gmail.com', matKhau: '123456', vaiTro: 'thanhVien' };
const taiKhoanAdmin = { hoTen: 'QUẢN TRỊ VIÊN', tenDangNhap: 'admin', email: 'admin@code.vn', matKhau: 'admin123', vaiTro: 'admin' };

// danh sach cu trong localStorage chua co vaiTro va tai khoan admin thi bo sung vao
const layDsTaiKhoan = () => {
    const ds = docLS('dsTaiKhoan', [taiKhoanMau, taiKhoanAdmin]);
    const moi: any[] = [];
    ds.forEach((t: any) => {
        // ten admin la cua tai khoan mau, tai khoan admin tu dang ky o ban cu bi thay bang tai khoan mau
        if (!t.vaiTro && t.tenDangNhap.toLowerCase() === taiKhoanAdmin.tenDangNhap) return;
        moi.push({ ...t, vaiTro: t.vaiTro || 'thanhVien' });
    });
    if (!moi.some((t) => t.tenDangNhap.toLowerCase() === taiKhoanAdmin.tenDangNhap)) {
        moi.push(taiKhoanAdmin);
    }
    return moi;
};

// phien dang nhap cu chua co vaiTro thi coi la thanhVien
const layNguoiDung = () => {
    const nd = docLS('nguoiDung', null);
    if (nd && !nd.vaiTro) return { ...nd, vaiTro: 'thanhVien' };
    return nd;
};

const initialState = {
    dsTaiKhoan: layDsTaiKhoan(),
    nguoiDung: layNguoiDung(),
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        dangKy: (state, action: PayloadAction<any>) => {
            const tk = action.payload;
            if (trungTenDN(state.dsTaiKhoan, tk.tenDangNhap) || trungEmail(state.dsTaiKhoan, tk.email)) return;
            // tai khoan dang ky moi luon la thanhVien, khong cho tu chon vai tro
            state.dsTaiKhoan.push({ ...tk, vaiTro: 'thanhVien' });
            ghiLS('dsTaiKhoan', state.dsTaiKhoan);
        },
        dangNhap: (state, action: PayloadAction<any>) => {
            const { tk, mk } = action.payload;
            if (loiDangNhap(state.dsTaiKhoan, tk, mk)) return;
            const t = timTK(state.dsTaiKhoan, tk);
            state.nguoiDung = { hoTen: t.hoTen, tenDangNhap: t.tenDangNhap, email: t.email, vaiTro: t.vaiTro, loai: 'tai-khoan' };
            ghiLS('nguoiDung', state.nguoiDung);
        },
        // dang nhap google / facebook: bam la vao luon
        dangNhapMXH: (state, action: PayloadAction<string>) => {
            const ten = action.payload;
            state.nguoiDung = { hoTen: 'Người dùng ' + ten, tenDangNhap: ten.toLowerCase() + '_user', email: '', vaiTro: 'thanhVien', loai: ten.toLowerCase() };
            ghiLS('nguoiDung', state.nguoiDung);
        },
        datLaiMatKhau: (state, action: PayloadAction<any>) => {
            const tk = timTK(state.dsTaiKhoan, action.payload.email);
            if (tk) {
                tk.matKhau = action.payload.matKhau;
                ghiLS('dsTaiKhoan', state.dsTaiKhoan);
            }
        },
        dangXuat: (state) => {
            state.nguoiDung = null;
            localStorage.removeItem('nguoiDung');
        },
    },
});

export const { dangKy, dangNhap, dangNhapMXH, datLaiMatKhau, dangXuat } = authSlice.actions;
export default authSlice.reducer;