import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// state ban dau cua vi tien va user
const initialState = {
  thanhVien: {
    hoTen: 'NHÂN TRƯƠNG',
    maThanhVien: 'tco185101',
    email: 'nhannhd1004@gmail.com',
    sdt: '',
  },
  soDu: {
    taiKhoan: 500000,
    tamGiu: 150000,
    khaDung: 350000,
  },
  thongKe: {
    codeUpload: 4,
    codeDaBan: 2,
    danhGia: '4.5/5',
  },
  badges: {
    thongBao: 2,
    binhLuan: 1,
  },
  daCapNhatSdt: false,
  lichSuNapTien: [
    {
      id: 'GD1001',
      ngay: '2026-10-24 09:15:30',
      hinhThuc: 'VietQR Ngân hàng',
      soTien: 300000,
      maGiaoDich: 'CODE_tco185101_NAP300K',
      trangThai: 'Thành công',
    },
    {
      id: 'GD1002',
      ngay: '2026-10-27 14:20:10',
      hinhThuc: 'VietQR Ngân hàng',
      soTien: 200000,
      maGiaoDich: 'CODE_tco185101_NAP200K',
      trangThai: 'Thành công',
    },
  ],
  codeDaMua: [
    {
      id: 'CODE107183',
      maCode: '107183',
      tenCode: 'Đồ án hệ thống đặt lịch khám cho phòng khám online',
      anh: 'https://topcode.vn/FilesUpload/Code/do-an-he-thong-dat-lich-kham-cho-phong-kham-online-16128.jpg',
      ngayMua: '2026-10-25 11:30:00',
      phiTai: 150000,
      nguoiBan: 'Bá Lân',
      sdtNguoiBan: '0912345678',
      linkDownload: 'https://drive.google.com/file/d/demo-source-code-1',
      soSao: 5,
      nhanXet: 'Code chạy tốt, giao diện đẹp đúng mô tả.',
    },
    {
      id: 'CODE107182',
      maCode: '107182',
      tenCode: 'Đồ án Website thương mại điện tử thời trang',
      anh: 'https://topcode.vn/FilesUpload/Code/do-an-website-thuong-mai-dien-tu-thoi-trang-155712.jpg',
      ngayMua: '2026-10-29 15:45:00',
      phiTai: 150000,
      nguoiBan: 'Bá Lân',
      sdtNguoiBan: '0987654321',
      linkDownload: 'https://drive.google.com/file/d/demo-source-code-2',
      soSao: 0,
      nhanXet: '',
    },
    {
      id: 'CODE107181',
      maCode: '107181',
      tenCode: 'Web game đi chùa online hot trend',
      anh: 'https://topcode.vn/FilesUpload/Code/web-game-di-chua-online-hot-trend-181128.jpg',
      ngayMua: '2026-11-01 08:20:00',
      phiTai: 300000,
      nguoiBan: 'Huy',
      sdtNguoiBan: '0912345678',
      linkDownload: 'https://drive.google.com/file/d/demo-source-code-3',
      soSao: 5,
      nhanXet: 'Game giải trí rất vui, chạy mượt.',
    },
    {
      id: 'CODE107179',
      maCode: '107179',
      tenCode: 'Full Source Code Web Booking Du lịch khách sạn bằng Java',
      anh: 'https://topcode.vn/FilesUpload/Code/full-source-code-web-booking-du-lich-khach-san-bang-java-8318.jpg',
      ngayMua: '2026-11-04 19:10:00',
      phiTai: 300000,
      nguoiBan: 'Ngọc Huyền',
      sdtNguoiBan: '0987654321',
      linkDownload: 'https://drive.google.com/file/d/demo-source-code-4',
      soSao: 0,
      nhanXet: '',
    },
    {
      id: 'CODE107178',
      maCode: '107178',
      tenCode: 'Mã Nguồn Shopnickmmo đẹp mắt',
      anh: 'https://topcode.vn/FilesUpload/Code/ma-nguon-shopnickmmo-dep-mat-74844.jpg',
      ngayMua: '2026-11-07 14:05:00',
      phiTai: 2000000,
      nguoiBan: 'BIG BEN',
      sdtNguoiBan: '0933445566',
      linkDownload: 'https://drive.google.com/file/d/demo-source-code-5',
      soSao: 4,
      nhanXet: 'Code ổn, đầy đủ chức năng quản trị.',
    },
    {
      id: 'CODE107177',
      maCode: '107177',
      tenCode: 'Source code website thương mại điện tử bán thiết bị điện tử - Full báo cáo',
      anh: 'https://topcode.vn/FilesUpload/Code/source-code-website-thuong-mai-dien-tu-ban-thiet-bi-dien-tu---full-bao-cao-234525.jpg',
      ngayMua: '2026-11-10 21:15:00',
      phiTai: 450000,
      nguoiBan: 'codedao',
      sdtNguoiBan: '0987654321',
      linkDownload: 'https://drive.google.com/file/d/demo-source-code-6',
      soSao: 0,
      nhanXet: '',
    },
  ],
  lichSuRutTien: [
    {
      id: 'RT1001',
      ngay: '2026-11-05 16:40:00',
      nganHang: 'MBBank',
      soTaiKhoan: '0912345678',
      chuTaiKhoan: 'TRUONG TRONG NHAN',
      soTien: 200000,
      trangThai: 'Đã chuyển khoản',
    },
  ],
  codeYeuThich: [
    {
      id: 'CODE107183',
      maCode: '107183',
      tenCode: 'Đồ án hệ thống đặt lịch khám cho phòng khám online',
      danhMuc: 'Giáo dục - Y Tế',
      ngonNgu: 'Khác',
      anh: 'https://topcode.vn/FilesUpload/Code/do-an-he-thong-dat-lich-kham-cho-phong-kham-online-16128.jpg',
      phiTai: 150000,
      nguoiBan: 'Bá Lân',
    },
    {
      id: 'CODE107181',
      maCode: '107181',
      tenCode: 'Web game đi chùa online hot trend',
      danhMuc: 'Khác...',
      ngonNgu: 'Html & Template',
      anh: 'https://topcode.vn/FilesUpload/Code/web-game-di-chua-online-hot-trend-181128.jpg',
      phiTai: 300000,
      nguoiBan: 'Huy',
    },
    {
      id: 'CODE107177',
      maCode: '107177',
      tenCode: 'Source code website thương mại điện tử bán thiết bị điện tử - Full báo cáo',
      danhMuc: 'Bán hàng - TMĐT',
      ngonNgu: 'Java/JSP',
      anh: 'https://topcode.vn/FilesUpload/Code/source-code-website-thuong-mai-dien-tu-ban-thiet-bi-dien-tu---full-bao-cao-234525.jpg',
      phiTai: 450000,
      nguoiBan: 'codedao',
    },
  ],
};

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    // nap tien vao vi kha dung
    napTien: (state, action: PayloadAction<number>) => {
      state.soDu.khaDung += action.payload;
      state.soDu.taiKhoan += action.payload;

      // them giao dich moi vao dau danh sach lich su
      const d = new Date();
      const ngayTao = d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN');
      const maGD = 'CODE_tco185101_NAP' + (action.payload / 1000) + 'K';

      state.lichSuNapTien.unshift({
        id: 'GD' + (state.lichSuNapTien.length + 1001),
        ngay: ngayTao,
        hinhThuc: 'VietQR Ngân hàng',
        soTien: action.payload,
        maGiaoDich: maGD,
        trangThai: 'Thành công',
      });
    },
    // cap nhat so dien thoai
    capNhatSdt: (state, action: PayloadAction<string>) => {
      state.thanhVien.sdt = action.payload;
      state.daCapNhatSdt = true;
    },
    // cap nhat ho ten va sdt ca nhan
    capNhatThongTin: (state, action: PayloadAction<any>) => {
      const { hoTen, sdt } = action.payload;
      if (hoTen) {
        state.thanhVien.hoTen = hoTen;
      }
      if (sdt) {
        state.thanhVien.sdt = sdt;
        state.daCapNhatSdt = true;
      }
    },
    // luu danh gia sao cho code da mua
    danhGiaCode: (state, action: PayloadAction<any>) => {
      const { id, soSao, nhanXet } = action.payload;
      for (let i = 0; i < state.codeDaMua.length; i++) {
        if (state.codeDaMua[i].id === id) {
          state.codeDaMua[i].soSao = soSao;
          state.codeDaMua[i].nhanXet = nhanXet;
          break;
        }
      }
    },
    // tru tien kha dung va them code vao danh sach da mua
    muaCode: (state, action: PayloadAction<any>) => {
      state.soDu.khaDung -= action.payload.phiTai;
      state.soDu.taiKhoan -= action.payload.phiTai;
      state.codeDaMua.unshift(action.payload);
    },
    // tao yeu cau rut tien va tru tien kha dung
    rutTien: (state, action: PayloadAction<any>) => {
      const { nganHang, soTaiKhoan, chuTaiKhoan, soTien } = action.payload;
      state.soDu.khaDung -= soTien;
      state.soDu.taiKhoan -= soTien;

      const d = new Date();
      const ngayTao = d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN');

      state.lichSuRutTien.unshift({
        id: 'RT' + (state.lichSuRutTien.length + 1001),
        ngay: ngayTao,
        nganHang: nganHang,
        soTaiKhoan: soTaiKhoan,
        chuTaiKhoan: chuTaiKhoan,
        soTien: soTien,
        trangThai: 'Chờ duyệt',
      });
    },
    // huy yeu cau rut tien dang cho duyet va hoan tien lai vi
    huyRutTien: (state, action: PayloadAction<string>) => {
      for (let i = 0; i < state.lichSuRutTien.length; i++) {
        if (state.lichSuRutTien[i].id === action.payload && state.lichSuRutTien[i].trangThai === 'Chờ duyệt') {
          state.lichSuRutTien[i].trangThai = 'Đã hủy';
          state.soDu.khaDung += state.lichSuRutTien[i].soTien;
          state.soDu.taiKhoan += state.lichSuRutTien[i].soTien;
          break;
        }
      }
    },
    // xoa code khoi danh sach yeu thich
    boYeuThich: (state, action: PayloadAction<string>) => {
      const dsMoi = [];
      for (let i = 0; i < state.codeYeuThich.length; i++) {
        if (state.codeYeuThich[i].maCode !== action.payload) {
          dsMoi.push(state.codeYeuThich[i]);
        }
      }
      state.codeYeuThich = dsMoi;
    },
  },
});

export const { napTien, capNhatSdt, capNhatThongTin, danhGiaCode, muaCode, rutTien, huyRutTien, boYeuThich } = walletSlice.actions;
export default walletSlice.reducer;
