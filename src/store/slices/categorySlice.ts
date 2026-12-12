import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState = {
    dsNgonNgu: [
        'Android', 'iOS', 'Cocos2D', 'Visual C#', 'Visual C++', 'Asp.Net', 'Visual Basic', 'WordPress',
        'Joomla', 'Java/JSP', 'PHP & MySQL', 'Unity', 'Javascript', 'Python', 'Html & Template', 'Khác',
    ],
    dsTheLoai: {
        'Website': ['Bán hàng', 'Tin tức', 'Giáo dục', 'Bất động sản', 'Du lịch', 'Đặt phòng', 'Portfolio', 'Landing page', 'Blog', 'Quản trị'],
        'Phần mềm': ['Quản lý thư viện', 'Quản lý bán hàng', 'Quản lý nhân sự', 'Quản lý trường học', 'Quản lý kho', 'Quản lý khách sạn', 'Quản lý phòng khám', 'Quản lý quán ăn'],
        'App': ['Học tập', 'Bán hàng', 'Tin tức', 'Ghi chú', 'Thể thao', 'Chat'],
        'Game': ['Hành động', 'Giải đố', 'Đua xe', 'Arcade', 'Cờ bài', 'Platformer'],
    },
    dsKhoangGia: [
        { ten: 'Tất cả', min: 0, max: 999999999 },
        { ten: 'Miễn phí', min: 0, max: 0 },
        { ten: 'Dưới 100.000đ', min: 1, max: 99999 },
        { ten: '100.000đ - 200.000đ', min: 100000, max: 200000 },
        { ten: 'Trên 200.000đ', min: 200001, max: 999999999 },
    ],
    loc: {
        ngonNgu: '',
        danhMuc: '',
        theLoai: '',
        gia: 0,
        sao: 0,
        sapXep: 'moi',
        trang: 1,
    },
    kieuXem: 'luoi',
};

const categorySlice = createSlice({
    name: 'category',
    initialState,
    reducers: {
        setNgonNgu: (state, action: PayloadAction<string>) => {
            state.loc.ngonNgu = action.payload;
            state.loc.trang = 1;
        },
        setDanhMuc: (state, action: PayloadAction<string>) => {
            state.loc.danhMuc = action.payload;
            state.loc.theLoai = '';
            state.loc.trang = 1;
        },
        setTheLoai: (state, action: PayloadAction<string>) => {
            state.loc.theLoai = action.payload;
            state.loc.trang = 1;
        },
        setGia: (state, action: PayloadAction<number>) => {
            state.loc.gia = action.payload;
            state.loc.trang = 1;
        },
        setSao: (state, action: PayloadAction<number>) => {
            state.loc.sao = action.payload;
            state.loc.trang = 1;
        },
        setSapXep: (state, action: PayloadAction<string>) => {
            state.loc.sapXep = action.payload;
            state.loc.trang = 1;
        },
        setTrang: (state, action: PayloadAction<number>) => {
            state.loc.trang = action.payload;
        },
        setKieuXem: (state, action: PayloadAction<string>) => {
            state.kieuXem = action.payload;
        },
        xoaLoc: (state) => {
            state.loc = initialState.loc;
        },
    },
});

export const { setNgonNgu, setDanhMuc, setTheLoai, setGia, setSao, setSapXep, setTrang, setKieuXem, xoaLoc } = categorySlice.actions;
export default categorySlice.reducer;
