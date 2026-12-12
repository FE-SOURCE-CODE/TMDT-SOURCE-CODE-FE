import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import duLieuTopcode from '../../../public/data/products.json';

// doi danh muc cua topcode sang nhom va the loai trong bo loc
const doiNhom = (c: any) => {
    const dm = c.danhMuc;
    const nn = c.ngonNgu;
    if (dm === 'QL Bán hàng') return { danhMuc: 'Phần mềm', theLoai: 'Quản lý bán hàng' };
    if (dm === 'QL khách sạn - Nhà ở') return { danhMuc: 'Phần mềm', theLoai: 'Quản lý khách sạn' };
    if (dm === 'QL Thư viện') return { danhMuc: 'Phần mềm', theLoai: 'Quản lý thư viện' };
    if (nn === 'Unity') return { danhMuc: 'Game', theLoai: 'Arcade' };
    if (nn === 'Android') return { danhMuc: 'App', theLoai: 'Học tập' };
    if (dm === 'Bán hàng - TMĐT') return { danhMuc: 'Website', theLoai: 'Bán hàng' };
    if (dm === 'Giải trí') return { danhMuc: 'Website', theLoai: 'Giải trí' };
    if (dm === 'Giáo dục - Y Tế') return { danhMuc: 'Website', theLoai: 'Giáo dục' };
    if (dm === 'Du lịch - Khách sạn') return { danhMuc: 'Website', theLoai: 'Du lịch' };
    if (dm === 'Giới thiệu - Dịch vụ') return { danhMuc: 'Website', theLoai: 'Giới thiệu - Dịch vụ' };
    if (dm === 'Quản lý') return { danhMuc: 'Website', theLoai: 'Quản trị' };
    if (nn === 'Khác' && !/website/i.test(c.tenCode)) return { danhMuc: 'Phần mềm', theLoai: 'Khác' };
    return { danhMuc: 'Website', theLoai: 'Khác' };
};

// dung chung du lieu voi trang chi tiet (products.json) de bam vao code nao cung mo duoc
// luot tai va link demo la du lieu mau vi file json khong co 2 truong nay
const dsCode = duLieuTopcode.danhSachCode.map((c: any) => {
    const nhom = doiNhom(c);
    const luotXem = Number(c.luotXem);
    return {
        id: c.id,
        maCode: c.maCode,
        tenCode: c.tenCode,
        danhMuc: nhom.danhMuc,
        theLoai: nhom.theLoai,
        ngonNgu: c.ngonNgu,
        anh: c.anh,
        ngayDang: c.ngayDang,
        luotXem: luotXem,
        luotTai: Math.round(luotXem * 0.12) + 1,
        phiTai: Number(c.phiTai),
        diemSao: Number(c.soSao),
        soDanhGia: Number(c.soDanhGia),
        linkDemo: nhom.danhMuc === 'Website' ? 'https://demo.codevn.vn/' + c.maCode : '',
        nguoiBan: c.nguoiBan,
    };
});

const initialState = {
    dsCode: dsCode,
    tuKhoa: '',
    cheDoTim: 'tu-khoa',
    dsHoatDong: [
        { id: 1, loai: 'dangKy', nd: 'Lê Hoàng vừa đăng ký thành viên' },
        { id: 2, loai: 'taiCode', nd: 'Minh Khoa vừa tải code 107183' },
        { id: 3, loai: 'congTien', nd: 'Nhân Trương vừa được cộng 175.000đ' },
        { id: 4, loai: 'taiCode', nd: 'Thu Hà vừa tải code 105037' },
        { id: 5, loai: 'dangKy', nd: 'Quốc Bảo vừa đăng ký thành viên' },
        { id: 6, loai: 'congTien', nd: 'Lan Anh vừa được cộng 84.000đ' },
        { id: 7, loai: 'taiCode', nd: 'Tùng Dương vừa tải code 107149' },
        { id: 8, loai: 'taiCode', nd: 'Gia Huy vừa tải code 46348' },
        { id: 9, loai: 'dangKy', nd: 'Ngọc Mai vừa đăng ký thành viên' },
        { id: 10, loai: 'congTien', nd: 'Minh Khoa vừa được cộng 210.000đ' },
    ],
};

const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {
        setTuKhoa: (state, action: PayloadAction<string>) => {
            state.tuKhoa = action.payload;
        },
        setCheDoTim: (state, action: PayloadAction<string>) => {
            state.cheDoTim = action.payload;
        },
    },
});

export const { setTuKhoa, setCheDoTim } = productSlice.actions;
export default productSlice.reducer;
