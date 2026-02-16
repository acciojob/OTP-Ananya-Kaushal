//your JS code here. If required.
const codes = document.querySelectorAll('.code');

// Set initial focus
codes[0].focus();

codes.forEach((code, idx) => {
    code.addEventListener('keydown', (e) => {
        if (e.key >= 0 && e.key <= 9) {
            // Clear current value before typing a new one to ensure only one digit
            codes[idx].value = '';
            setTimeout(() => {
                if (idx < codes.length - 1) {
                    codes[idx + 1].focus();
                }
            }, 10);
        } else if (e.key === 'Backspace') {
            setTimeout(() => {
                if (idx > 0) {
                    codes[idx - 1].focus();
                }
            }, 10);
        }
    });
});