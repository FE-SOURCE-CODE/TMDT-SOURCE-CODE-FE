import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import duLieuTopcode from '../../../public/data/products.json';

// state ban dau lay tu file products.json
const initialState = {
  danhSachCode: duLieuTopcode.danhSachCode,
  danhSachYeuThich: [],
};

const detailSlice = createSlice({
  name: 'detail',
  initialState,
  reducers: {
    // bam tim de luu hoac bo luu code yeu thich
    doiYeuThich: (state, action: PayloadAction<string>) => {
      if (state.danhSachYeuThich.includes(action.payload)) {
        state.danhSachYeuThich = state.danhSachYeuThich.filter((maCode) => maCode !== action.payload);
      } else {
        state.danhSachYeuThich.push(action.payload);
      }
    },
    // admin huy hoac mo lai code, code cao ve chua co trang thai nen them vao luc doi
    doiTrangThaiCode: (state, action: PayloadAction<any>) => {
      const code: any = state.danhSachCode.find((item) => item.maCode === action.payload.maCode);
      if (code) {
        code.trangThai = action.payload.trangThai;
      }
    },
  },
});

export const { doiYeuThich, doiTrangThaiCode } = detailSlice.actions;
export default detailSlice.reducer;
