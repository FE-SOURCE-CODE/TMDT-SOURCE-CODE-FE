import { createSlice } from '@reduxjs/toolkit';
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
  reducers: {},
});

export default adminSlice.reducer;
