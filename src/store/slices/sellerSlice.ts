import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import duLieuNguoiBan from '../../../public/data/seller_codes.json';

// dữ liệu có thêm code của các thành viên khác để trang quản trị có code để duyệt,
// danh sách dài nên đọc thẳng từ file json thay vì chép lại vào đây
const initialState = {
  danhSachUpload: duLieuNguoiBan.danhSachUpload,
  lichSuBan: duLieuNguoiBan.lichSuBan,
};

const sellerSlice = createSlice({
  name: 'seller',
  initialState,
  reducers: {
    // code mới luôn phải chờ duyệt, thêm lên đầu để bảng quản lý thấy ngay
    themCodeUpload: (state, action: PayloadAction<any>) => {
      state.danhSachUpload.unshift({ ...action.payload, luotXem: 0, trangThai: 'Đang chờ duyệt', lyDoTuChoi: '' });
    },
    doiGiaCode: (state, action: PayloadAction<any>) => {
      const code = state.danhSachUpload.find((item) => item.maCode === action.payload.maCode);
      if (code) {
        code.phiTai = action.payload.phiTai;
      }
    },
    xoaCodeUpload: (state, action: PayloadAction<string>) => {
      state.danhSachUpload = state.danhSachUpload.filter((item) => item.maCode !== action.payload);
    },
    // admin duyệt thì code được đăng bán, xóa luôn lý do từ chối cũ nếu có
    duyetCodeUpload: (state, action: PayloadAction<string>) => {
      const code = state.danhSachUpload.find((item) => item.maCode === action.payload);
      if (code) {
        code.trangThai = 'Đang đăng bán';
        code.lyDoTuChoi = '';
      }
    },
    // lý do từ chối hiện ở cột Thông báo trong bảng Code upload của người bán
    tuChoiCodeUpload: (state, action: PayloadAction<any>) => {
      const code = state.danhSachUpload.find((item) => item.maCode === action.payload.maCode);
      if (code) {
        code.trangThai = 'Bị từ chối';
        code.lyDoTuChoi = action.payload.lyDo;
      }
    },
    doiTrangThaiUpload: (state, action: PayloadAction<any>) => {
      const code = state.danhSachUpload.find((item) => item.maCode === action.payload.maCode);
      if (code) {
        code.trangThai = action.payload.trangThai;
      }
    },
  },
});

export const { themCodeUpload, doiGiaCode, xoaCodeUpload, duyetCodeUpload, tuChoiCodeUpload, doiTrangThaiUpload } = sellerSlice.actions;
export default sellerSlice.reducer;
