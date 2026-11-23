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
      id: 'CODE201',
      maCode: 'TC10294',
      tenCode: 'Source code Website TMĐT Bán Quần Áo Full Stack React + NodeJS',
      anh: '/favicon.png',
      ngayMua: '2026-10-25 11:30:00',
      phiTai: 250000,
      nguoiBan: 'NHÂN TRƯƠNG',
      sdtNguoiBan: '0912345678',
      linkDownload: 'https://drive.google.com/file/d/demo-source-code-1',
      soSao: 5,
      nhanXet: 'Code chạy tốt, giao diện đẹp đúng mô tả.',
    },
    {
      id: 'CODE202',
      maCode: 'TC36495',
      tenCode: 'Đồ án Quản Lý Thư Viện C# WinForm + SQL Server',
      anh: '/favicon.png',
      ngayMua: '2026-10-29 15:45:00',
      phiTai: 150000,
      nguoiBan: 'TÙNG DƯƠNG',
      sdtNguoiBan: '0987654321',
      linkDownload: 'https://drive.google.com/file/d/demo-source-code-2',
      soSao: 0,
      nhanXet: '',
    },
    {
      id: 'CODE203',
      maCode: 'TC40012',
      tenCode: 'Game Flappy Bird Unity 2D có hướng dẫn',
      anh: '/favicon.png',
      ngayMua: '2026-11-01 08:20:00',
      phiTai: 0,
      nguoiBan: 'NHÂN TRƯƠNG',
      sdtNguoiBan: '0912345678',
      linkDownload: 'https://drive.google.com/file/d/demo-source-code-3',
      soSao: 5,
      nhanXet: 'Game dễ hiểu cho người mới học Unity.',
    },
    {
      id: 'CODE204',
      maCode: 'TC51208',
      tenCode: 'Source code Web Bán Điện Thoại Spring Boot + MySQL',
      anh: '/favicon.png',
      ngayMua: '2026-11-04 19:10:00',
      phiTai: 300000,
      nguoiBan: 'TÙNG DƯƠNG',
      sdtNguoiBan: '0987654321',
      linkDownload: 'https://drive.google.com/file/d/demo-source-code-4',
      soSao: 0,
      nhanXet: '',
    },
    {
      id: 'CODE205',
      maCode: 'TC62319',
      tenCode: 'Ứng dụng Quản Lý Chi Tiêu Cá Nhân Android Java',
      anh: '/favicon.png',
      ngayMua: '2026-11-07 14:05:00',
      phiTai: 120000,
      nguoiBan: 'MINH ĐÀO',
      sdtNguoiBan: '0933445566',
      linkDownload: 'https://drive.google.com/file/d/demo-source-code-5',
      soSao: 4,
      nhanXet: 'App chạy ổn trên máy ảo Android Studio.',
    },
    {
      id: 'CODE206',
      maCode: 'TC78410',
      tenCode: 'Website Đặt Lịch Khám Bệnh PHP Laravel + Bootstrap 5',
      anh: '/favicon.png',
      ngayMua: '2026-11-10 21:15:00',
      phiTai: 200000,
      nguoiBan: 'TÙNG DƯƠNG',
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
      id: 'CODE202',
      maCode: 'TC36495',
      tenCode: 'Đồ án Quản Lý Thư Viện C# WinForm + SQL Server',
      danhMuc: 'Phần mềm',
      ngonNgu: 'Visual C#',
      anh: '/favicon.png',
      phiTai: 150000,
      nguoiBan: 'TÙNG DƯƠNG',
    },
    {
      id: 'CODE203',
      maCode: 'TC40012',
      tenCode: 'Game Flappy Bird Unity 2D có hướng dẫn',
      danhMuc: 'Game',
      ngonNgu: 'Unity',
      anh: '/favicon.png',
      phiTai: 0,
      nguoiBan: 'NHÂN TRƯƠNG',
    },
    {
      id: 'CODE204',
      maCode: 'TC51208',
      tenCode: 'Source code Web Bán Điện Thoại Spring Boot + MySQL',
      danhMuc: 'Website',
      ngonNgu: 'Java/JSP',
      anh: '/favicon.png',
      phiTai: 300000,
      nguoiBan: 'TÙNG DƯƠNG',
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
