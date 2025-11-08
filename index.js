// BISMILLAH



document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-3px)';
    });

    button.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});


document.addEventListener('DOMContentLoaded', function () {

    const registerPage = document.getElementById('register-page');
    const signInPage = document.getElementById('sign-in-page');
    const showSignInLink = document.getElementById('show-signin');
    const showSignUpLink = document.getElementById('show-signup');


    showSignInLink.addEventListener('click', function (e) {
        e.preventDefault();
        registerPage.style.display = 'none';
        signInPage.style.display = 'flex';
    });

    showSignUpLink.addEventListener('click', function (e) {
        e.preventDefault();
        signInPage.style.display = 'none';
        registerPage.style.display = 'flex';
    });
    // student teacher
    const btnStudent = document.getElementById('btn-student');
    const btnTeacher = document.getElementById('btn-teacher');

    btnStudent.addEventListener('click', function () {
        btnStudent.classList.add('active');
        btnTeacher.classList.remove('active');
    });

    btnTeacher.addEventListener('click', function () {
        btnTeacher.classList.add('active');
        btnStudent.classList.remove('active');
    });

});
const overlay = document.getElementById('auth-overlay');
const registerPage = document.getElementById('register-page');
const signInPage = document.getElementById('sign-in-page');
const openRegisterBtns = [document.getElementById('open-register-btn'), document.getElementById('open-register-btn2')];
const openSigninBtn = document.getElementById('open-signin-btn');
const closeModal = document.getElementById('close-modal');
const switchToSignin = document.getElementById('switch-to-signin');
const switchToRegister = document.getElementById('switch-to-register');
const header = document.querySelector('.main-header');


let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;


    if (scrollTop > 100) {
        if (scrollTop > lastScrollTop) {

            header.style.top = '-70px';
        } else {


            header.style.top = '0';
        }
    } else if (scrollTop <= 100) {

        header.style.top = '0';
    }
    lastScrollTop = scrollTop;
});

openRegisterBtns.forEach(btn => btn.addEventListener('click', () => {
    overlay.style.display = 'flex';
    registerPage.style.display = 'flex';
    signInPage.style.display = 'none';
}));

openSigninBtn.addEventListener('click', () => {
    overlay.style.display = 'flex';
    signInPage.style.display = 'flex';
    registerPage.style.display = 'none';
});


closeModal.addEventListener('click', () => overlay.style.display = 'none');
overlay.addEventListener('click', e => { if (e.target === overlay) overlay.style.display = 'none'; });


switchToSignin.addEventListener('click', (e) => {
    e.preventDefault();
    registerPage.style.display = 'none';
    signInPage.style.display = 'flex';
});

switchToRegister.addEventListener('click', (e) => {
    e.preventDefault();
    signInPage.style.display = 'none';
    registerPage.style.display = 'flex';
});


document.querySelectorAll('.account-type .type-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.account-type .type-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});


document.addEventListener('DOMContentLoaded', () => {

    const authOverlay = document.getElementById('auth-overlay');
    const closeModalBtn = document.getElementById('close-modal');

    const openSigninBtn = document.getElementById('open-signin-btn');
    const openRegisterBtn = document.getElementById('open-register-btn');
    const openRegisterBtn2 = document.getElementById('open-register-btn2');

    const signInPage = document.getElementById('sign-in-page');
    const registerPage = document.getElementById('register-page');

    const switchToSigninLink = document.getElementById('switch-to-signin');
    const switchToRegisterLink = document.getElementById('switch-to-register');

    const allGoogleBtns = document.querySelectorAll('.google-btn');
    const allFacebookBtns = document.querySelectorAll('.facebook-btn');

    function showPage(pageToShow) {
        signInPage.style.display = 'none';
        registerPage.style.display = 'none';

        if (pageToShow === 'signin') {
            signInPage.style.display = 'flex';
        } else if (pageToShow === 'register') {
            registerPage.style.display = 'flex';
        }
    }

    function openModal(page) {
        authOverlay.style.display = 'flex';


        showPage(page);
    }


    function closeModal() {
        authOverlay.style.display = 'none';
    }

    // --- Listenerlar (Modalni ochish) ---
    openSigninBtn.addEventListener('click', () => openModal('signin'));
    openRegisterBtn.addEventListener('click', () => openModal('register'));
    openRegisterBtn2.addEventListener('click', () => openModal('register'));


    closeModalBtn.addEventListener('click', closeModal);
    authOverlay.addEventListener('click', (e) => {
        if (e.target === authOverlay) {
            closeModal();
        }
    });

    switchToSigninLink.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('signin');
    });

    switchToRegisterLink.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('register');
    });

    const typeButtons = registerPage.querySelectorAll('.type-btn');
    typeButtons.forEach(button => {
        button.addEventListener('click', function () {
            typeButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });

    function startOAuth(provider) {
        console.log(`Foydalanuvchi ${provider} orqali kirishni boshladi...`);

        let authUrl = '';

        if (provider === 'google') {

            authUrl = 'https://accounts.google.com/o/oauth2/v2/auth?scope=openid%20email%20profile&response_type=code&client_id=YOUR_GOOGLE_CLIENT_ID&redirect_uri=YOUR_REDIRECT_URI&state=random_string';
        } else if (provider === 'facebook') {

            authUrl = 'https://www.facebook.com/v18.0/dialog/oauth?client_id=YOUR_FACEBOOK_APP_ID&redirect_uri=YOUR_REDIRECT_URI&scope=email';
        }

        if (authUrl) {

            console.warn(`Haqiqiy OAuth URL: ${authUrl}`);
            alert(`Siz ${provider} orqali kirishni boshladingiz. Real saytda ${provider} sahifasiga o'tasiz.`);
            closeModal();
        }
    }




    allGoogleBtns.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            startOAuth('google');
        });
    });


    allFacebookBtns.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            startOAuth('facebook');
        });
    });
});

const contactBtn = document.getElementById('contact-btn');
const phonePopup = document.getElementById('phone-popup');

contactBtn.addEventListener('click', (e) => {
    e.preventDefault();
    phonePopup.classList.add('show');


    setTimeout(() => {
        phonePopup.classList.remove('show');
    }, 3000);
});