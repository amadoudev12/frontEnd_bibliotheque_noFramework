import {decodedToken} from '../js/auth.js'
const submitButton = document.querySelector('.submit-button');
const submitButtonInscription = document.querySelector('.submit-button-inscription');
async function LoginUser() {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    if (!emailInput || !passwordInput) {
        console.error('Champs email ou mot de passe introuvables');
        return;
    }

    const email = emailInput.value;
    const motPasse = passwordInput.value;

    try {
        const res = await fetch('http://localhost:5000/user/login', {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, motPasse })
        });

        const data = await res.json();

        if (res.ok) {
            console.log('Succès:', data.message);
            localStorage.setItem('token', data.token);

            const tokenDecoded = decodedToken(data.token);
            if (tokenDecoded.role === "admin") {
                window.location.href = 'dashboard/dashboard.html';
            } else {
                window.location.href = 'index.html';
            }
        } else {
            console.error('Erreur:', data.message);
            alert(data.message || 'Email ou mot de passe incorrect');
        }
    } catch (error) {
        console.error('Erreur de connexion:', error);
        alert('Erreur de connexion au serveur');
    }
}


async function registerUser() {
    const nomInput = document.getElementById('nom');
    const prenomInput = document.getElementById('prenom');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');


    if (!nomInput || !prenomInput || !emailInput || !passwordInput) {
        console.warn("Champs d'inscription absents sur cette page");
        return;
    }

    const nom = nomInput.value;
    const prenom = prenomInput.value;
    const email = emailInput.value;
    const motPasse = passwordInput.value;

    if (!nom || !prenom || !email || !motPasse) {
        alert('Veuillez remplir tous les champs');
        return;
    }

        if (!nom || !prenom || !email || !motPasse) {
            alert('Veuillez remplir tous les champs');
            return;
        }

        try {
            const res = await fetch('http://localhost:5000/user', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nom,
                    prenom,
                    email,
                    motPasse
                })
            });

            const data = await res.json();

            if (res.ok) {
                console.log(data.message);
                window.location.href = 'login.html'
            } else {
                console.log(data.message);
            }
        } catch (err) {
            console.error('Erreur:', err);
        }
}


submitButton.addEventListener('click', (e) => {
    e.preventDefault();
    LoginUser();
});

if(submitButtonInscription){
        submitButtonInscription.addEventListener('click',(e)=>{
        e.preventDefault();
        registerUser();
    });
}