document.getElementById('contact-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const phone = this.querySelector('input[type="tel"]').value;
            const message = this.querySelector('textarea').value;
            
            if (!name || !email || !message) {
                alert('Vui lòng điền đầy đủ thông tin bắt buộc!');
                return;
            }
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Đang gửi...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                this.reset();
                
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                const toast = new bootstrap.Toast(document.getElementById('successToast'));
                toast.show();
                
                console.log('Thông tin liên hệ:', {
                    name: name,
                    email: email,
                    phone: phone,
                    message: message,
                    timestamp: new Date().toLocaleString('vi-VN')
                });
            }, 2000);
        });
        
        function openGoogleMaps() {
            const address = "140 Lê Trọng Tấn, phường Tây Thạnh, quận Tân Phú, TP. Hồ Chí Minh";
            const encodedAddress = encodeURIComponent(address);
            window.open(`https://www.google.com/maps/search/${encodedAddress}`, '_blank');
        }
        
        document.addEventListener('DOMContentLoaded', function() {
            const formControls = document.querySelectorAll('.form-control');
            
            formControls.forEach(control => {
                control.addEventListener('focus', function() {
                    this.parentElement.classList.add('animate__animated', 'animate__pulse');
                });
                
                control.addEventListener('blur', function() {
                    this.parentElement.classList.remove('animate__animated', 'animate__pulse');
                });
            });
        });
        
        // Validation số điện thoại
        document.querySelector('input[type="tel"]').addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9+\-\s]/g, '');
        });
        
        document.querySelector('input[type="tel"]').addEventListener('blur', function() {
            const phoneRegex = /^[0-9+\-\s]{10,15}$/;
            if (this.value && !phoneRegex.test(this.value)) {
                this.classList.add('is-invalid');
                if (!this.nextElementSibling || !this.nextElementSibling.classList.contains('invalid-feedback')) {
                    const errorDiv = document.createElement('div');
                    errorDiv.className = 'invalid-feedback';
                    errorDiv.textContent = 'Số điện thoại không hợp lệ';
                    this.parentNode.appendChild(errorDiv);
                }
            } else {
                this.classList.remove('is-invalid');
                const errorDiv = this.parentNode.querySelector('.invalid-feedback');
                if (errorDiv) {
                    errorDiv.remove();
                }
            }
        });
        document.getElementById("searchInput").addEventListener("input", () => {
  const keyword = document.getElementById("searchInput").value.toLowerCase().trim();
});