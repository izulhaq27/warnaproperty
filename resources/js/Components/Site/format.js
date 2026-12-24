// "Rp 150 Jt-an", "Rp 1,2 M"
export function priceShort(value) {
    const n = Number(value);

    if (!n) return '-';

    if (n >= 1e9) {
        return `Rp ${(n / 1e9).toLocaleString('id-ID', { maximumFractionDigits: 2 })} M`;
    }

    if (n >= 1e6) {
        return `Rp ${Math.round(n / 1e6).toLocaleString('id-ID')} Jt-an`;
    }

    return `Rp ${n.toLocaleString('id-ID')}`;
}

export function formatDate(value) {
    if (!value) return '';

    return new Date(value).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}

// Nomor 08xx / +62 / 62xx -> tautan wa.me
export function waLink(number, text = 'Halo Warna Property, saya ingin bertanya tentang properti.') {
    let digits = String(number ?? '').replace(/\D/g, '');

    if (!digits) return null;

    if (digits.startsWith('0')) {
        digits = '62' + digits.slice(1);
    }

    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
