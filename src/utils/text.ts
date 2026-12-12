// tach dau tieng viet: normalize NFD tach chu va dau ra rieng, regex xoa cac ky tu dau, rieng d co gach phai doi tay
export function boDau(s: string) {
    return (s || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D')
        .toLowerCase();
}

// anh tu topcode khong tai duoc thi thay bang logo
export function anhLoi(e: any) {
    e.target.onerror = null;
    e.target.src = '/favicon.png';
}

export function fmtGia(n: number) {
    return n > 0 ? Number(n).toLocaleString() + 'đ' : 'Miễn phí';
}

export function sao(n: number) {
    const r = Math.round(n || 0);
    return '★'.repeat(r) + '☆'.repeat(5 - r);
}
