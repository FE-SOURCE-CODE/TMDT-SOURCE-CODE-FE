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

const initialState = {
    // tai khoan mau, trung ten voi thanh vien trong walletSlice de header 2 ben cung ten
    dsTaiKhoan: docLS('dsTaiKhoan', [
        { hoTen: 'NHÂN TRƯƠNG', tenDangNhap: 'nhantruong', email: 'nhannhd1004@gmail.com', matKhau: '123456' },
    ]),
    nguoiDung: docLS('nguoiDung', null),
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        dangKy: (state, action: PayloadAction<any>) => {
            const tk = action.payload;
            if (trungTenDN(state.dsTaiKhoan, tk.tenDangNhap) || trungEmail(state.dsTaiKhoan, tk.email)) return;
            state.dsTaiKhoan.push(tk);
            ghiLS('dsTaiKhoan', state.dsTaiKhoan);
        },
        dangNhap: (state, action: PayloadAction<any>) => {
            const { tk, mk } = action.payload;
            if (loiDangNhap(state.dsTaiKhoan, tk, mk)) return;
            const t = timTK(state.dsTaiKhoan, tk);
            state.nguoiDung = { hoTen: t.hoTen, tenDangNhap: t.tenDangNhap, email: t.email, loai: 'tai-khoan' };
            ghiLS('nguoiDung', state.nguoiDung);
        },
        // dang nhap google / facebook: bam la vao luon
        dangNhapMXH: (state, action: PayloadAction<string>) => {
            const ten = action.payload;
            state.nguoiDung = { hoTen: 'Người dùng ' + ten, tenDangNhap: ten.toLowerCase() + '_user', email: '', loai: ten.toLowerCase() };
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
