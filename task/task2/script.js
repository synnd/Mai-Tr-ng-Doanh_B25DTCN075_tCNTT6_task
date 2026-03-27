// script.js

// 1. Chuẩn bị nội dung cho từng loại Toast
const toastDetails = {
    success: {
        icon: 'fa-regular fa-circle-check',
        title: 'Thành công',
        message: 'Thao tác của bạn đã được thực hiện thành công.'
    },
    error: {
        icon: 'fa-regular fa-circle-xmark',
        title: 'Có lỗi xảy ra',
        message: 'Không thể kết nối máy chủ. Vui lòng thử lại.'
    },
    info: {
        icon: 'fa-solid fa-circle-info',
        title: 'Thông tin',
        message: 'Hệ thống sẽ bảo trì lúc 23:00 tối nay.'
    },
    warning: {
        icon: 'fa-solid fa-triangle-exclamation',
        title: 'Cảnh báo',
        message: 'Phiên đăng nhập sắp hết hạn sau 5 phút.'
    }
};

// hien thi
function createToast(type) {
    const container = document.getElementById('toast-container');
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`; 
    // lấy dữ liệu từ object 
    const { icon, title, message } = toastDetails[type];
    
    toast.innerHTML = `
        <i class="${icon}"></i>
        <div class="toast-content">
            <span class="toast-title">${title}</span>
            <span class="toast-message">${message}</span>
        </div>
    `;

    container.appendChild(toast);

    // 4. Hẹn giờ tự động biến mất
    setTimeout(() => {
        toast.style.animation = 'fadeOutRight 0.5s ease forwards';
        setTimeout(() => {
            toast.remove();
        }, 500);
        
    }, 4000); 
}