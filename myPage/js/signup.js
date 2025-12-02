    document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('signupForm');
    
    // 실시간 유효성 검사
    const userId = document.getElementById('userId');
    const password = document.getElementById('password');
    const passwordConfirm = document.getElementById('passwordConfirm');
    const userName = document.getElementById('userName');
    const age = document.getElementById('age');
    const email = document.getElementById('email');
    const address = document.getElementById('address');

    // 아이디 유효성 검사
    userId.addEventListener('blur', function() {
        const userIdError = document.getElementById('userIdError');
        const value = this.value.trim();
        
        if (value.length === 0) {
            userIdError.textContent = '아이디를 입력해주세요.';
        } else if (value.length < 4) {
            userIdError.textContent = '아이디는 4자 이상이어야 합니다.';
        } else if (!/^[a-zA-Z0-9]+$/.test(value)) {
            userIdError.textContent = '아이디는 영문자와 숫자만 사용 가능합니다.';
        } else {
            userIdError.textContent = '';
        }
    });

    // 비밀번호 유효성 검사
    password.addEventListener('blur', function() {
        const passwordError = document.getElementById('passwordError');
        const value = this.value;
        
        if (value.length === 0) {
            passwordError.textContent = '비밀번호를 입력해주세요.';
        } else if (value.length < 8) {
            passwordError.textContent = '비밀번호는 8자 이상이어야 합니다.';
        } else if (!/^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/.test(value)) {
            passwordError.textContent = '비밀번호는 영문, 숫자, 특수문자를 포함해야 합니다.';
        } else {
            passwordError.textContent = '';
        }
    });

    // 비밀번호 재확인 유효성 검사
    passwordConfirm.addEventListener('blur', function() {
        const passwordConfirmError = document.getElementById('passwordConfirmError');
        const value = this.value;
        const passwordValue = password.value;
        
        if (value.length === 0) {
            passwordConfirmError.textContent = '비밀번호를 다시 입력해주세요.';
        } else if (value !== passwordValue) {
            passwordConfirmError.textContent = '비밀번호가 일치하지 않습니다.';
        } else {
            passwordConfirmError.textContent = '';
        }
    });

    // 이름 유효성 검사
    userName.addEventListener('blur', function() {
        const userNameError = document.getElementById('userNameError');
        const value = this.value.trim();
        
        if (value.length === 0) {
            userNameError.textContent = '이름을 입력해주세요.';
        } else if (!/^[가-힣a-zA-Z]+$/.test(value)) {
            userNameError.textContent = '이름은 한글 또는 영문만 입력 가능합니다.';
        } else {
            userNameError.textContent = '';
        }
    });

    // 나이 유효성 검사
    age.addEventListener('blur', function() {
        const ageError = document.getElementById('ageError');
        const value = parseInt(this.value);
        
        if (isNaN(value) || value <= 0) {
            ageError.textContent = '올바른 나이를 입력해주세요.';
        } else if (value < 14) {
            ageError.textContent = '만 14세 이상만 가입 가능합니다.';
        } else if (value > 120) {
            ageError.textContent = '올바른 나이를 입력해주세요.';
        } else {
            ageError.textContent = '';
        }
    });

    // 이메일 유효성 검사
    email.addEventListener('blur', function() {
        const emailError = document.getElementById('emailError');
        const value = this.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (value.length === 0) {
            emailError.textContent = '이메일을 입력해주세요.';
        } else if (!emailPattern.test(value)) {
            emailError.textContent = '올바른 이메일 형식이 아닙니다.';
        } else {
            emailError.textContent = '';
        }
    });

    // 주소 유효성 검사
    address.addEventListener('blur', function() {
        const addressError = document.getElementById('addressError');
        const value = this.value.trim();
        
        if (value.length === 0) {
            addressError.textContent = '주소를 입력해주세요.';
        } else if (value.length < 5) {
            addressError.textContent = '주소를 정확히 입력해주세요.';
        } else {
            addressError.textContent = '';
        }
    });

    // 폼 제출 시 전체 유효성 검사
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 모든 입력 필드 유효성 검사 트리거
        userId.dispatchEvent(new Event('blur'));
        password.dispatchEvent(new Event('blur'));
        passwordConfirm.dispatchEvent(new Event('blur'));
        userName.dispatchEvent(new Event('blur'));
        age.dispatchEvent(new Event('blur'));
        email.dispatchEvent(new Event('blur'));
        address.dispatchEvent(new Event('blur'));
        
        // 에러 메시지가 있는지 확인
        const errorMessages = document.querySelectorAll('.error-message');
        let hasError = false;
        
        errorMessages.forEach(function(error) {
            if (error.textContent.length > 0) {
                hasError = true;
            }
        });
        
        if (!hasError) {
            alert('회원가입이 완료되었습니다!');
            // 실제로는 서버로 데이터를 전송하는 코드가 들어갑니다
            // form.submit();
            window.location.href = 'login.html';
        } else {
            alert('입력 정보를 다시 확인해주세요.');
        }
    });
});