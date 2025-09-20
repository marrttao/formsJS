// Interactive shimmer background effect
let shimmer = document.querySelector('.shimmer-bg');
let targetX = 50, targetY = 50;
let currentX = 50, currentY = 50;

function animateShimmer() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    shimmer.style.setProperty('--shimmer-x', currentX + 'vw');
    shimmer.style.setProperty('--shimmer-y', currentY + 'vh');
    requestAnimationFrame(animateShimmer);
}
animateShimmer();

document.addEventListener('mousemove', function(e) {
    targetX = Math.round((e.clientX / window.innerWidth) * 100);
    targetY = Math.round((e.clientY / window.innerHeight) * 100);
});

document.addEventListener('mouseleave', function() {
    targetX = 50;
    targetY = 50;
});


const form = document.getElementById('form');
const name = document.getElementById('name');
const email = document.getElementById('email');
const password = document.getElementById('password');
const radioYes = document.getElementById('yes');
const radioNo = document.getElementById('no');
const hided = document.getElementById('hided');


hided.style.display = 'none';


radioYes.addEventListener('change', function() {
    if (this.checked) {
        hided.style.display = 'block';
        localStorage.setItem('visited', 'yes');
    }
});

radioNo.addEventListener('change', function() {
    if (this.checked) {
        hided.style.display = 'none';
        localStorage.setItem('visited', 'no');
    }
});


if (localStorage.getItem('visited') === 'yes') {
    hided.style.display = 'block';
    radioYes.checked = true;
} else {
    hided.style.display = 'none';
}

form.addEventListener('submit', event => {
    event.preventDefault();
    checkInputs();
});

function checkInputs() {
    const nameValue = name.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();
    
    if (nameValue === '') {
        alert('Please enter your name');
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
        alert('Please enter a valid email address');
        return;
    }
    
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    if (!passwordRegex.test(passwordValue)) {
        alert('Password must be at least 8 characters long and include at least one uppercase letter, one number, and one special character.');
        return;
    }


    const birthday = document.getElementById('birthday').value;
    if (!birthday) {
        alert('Please enter your birthday');
        return;
    }
    
    const birthDate = new Date(birthday);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    if (age < 18) {
        alert('You must be at least 18 years old to register.');
        return;
    }
    
    const role = document.getElementById('role').value;
    if (!role) {
        alert('Please select your role');
        return;
    }
    
    console.log('Name:', nameValue);
    console.log('Email:', emailValue);
    console.log('Password:', passwordValue);
    console.log('Birthday:', birthday);
    console.log('Age:', age);
    console.log('Role:', role);
    console.log('Visited before:', localStorage.getItem('visited'));
    if (localStorage.getItem('visited') === 'yes') {
        const feedback = document.getElementById('feedback').value.trim();
        console.log('Feedback:', feedback);
    }
    
    alert('Form submitted successfully!');
}

