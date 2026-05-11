/**
 * Simulated Business Logic - Campus Event Platform
 */

// Simulated "Beli Tiket" flow
function simulatePurchase(eventId, ticketType) {
    // Show SweetAlert2-style toast (Assuming SweetAlert2 CDN is included in HTML)
    if (typeof Swal !== 'undefined') {
        Swal.fire({
            title: 'Memproses Pembayaran...',
            html: 'Mohon tunggu sebentar',
            timer: 1500,
            timerProgressBar: true,
            didOpen: () => {
                Swal.showLoading()
            }
        }).then(() => {
            showToast('Pembelian berhasil! Tiket ditambahkan ke dompet.', 'success');
            setTimeout(() => window.location.href = 'dashboard.html?status=success', 1000);
        });
    } else {
        alert('Pembelian berhasil! Tiket ditambahkan ke dompet.');
        window.location.href = 'dashboard.html?status=success';
    }
}

// Utility to show toasts
function showToast(message, icon = 'success') {
    if (typeof Swal !== 'undefined') {
        const Toast = Swal.mixin({
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
        });
        Toast.fire({
            icon: icon,
            title: message
        });
    }
}

// QR Code generation helper
function generateQR(transactionId) {
    return `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${transactionId}`;
}

// Modal Toggle Helper
function toggleModal(modalId, show = true) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    if (show) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    } else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}
