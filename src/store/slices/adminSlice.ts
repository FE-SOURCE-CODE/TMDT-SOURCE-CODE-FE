import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import duLieuThanhVien from '../../../public/data/members.json';
import duLieuLichSuBan from '../../../public/data/sales_history.json';

// thành viên và lịch sử bán là dữ liệu tự tạo, chỉ có sản phẩm là cào từ topcode.vn
const initialState = {
  danhSachThanhVien: duLieuThanhVien.danhSachThanhVien,
  lichSuBan: duLieuLichSuBan.lichSuBan,
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    // đang hoạt động thì khóa, đang bị khóa thì mở lại
    doiTrangThaiThanhVien: (state, action: PayloadAction<string>) => {
      const thanhVien = state.danhSachThanhVien.find((item) => item.maThanhVien === action.payload);
      if (thanhVien) {
        thanhVien.trangThai = thanhVien.trangThai === 'Bị khóa' ? 'Hoạt động' : 'Bị khóa';
      }
    },
  },
});

export const { doiTrangThaiThanhVien } = adminSlice.actions;
export default adminSlice.reducer;
