const registerButton = document.getElementById('register-btn');

if (registerButton) {
    registerButton.addEventListener('click', function (event) {
        
        event.preventDefault();
        
        alert('page will not reload.');
    });
} else {
    console.error('Error: id not found.');
}