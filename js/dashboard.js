import { decodedToken } from "./auth.js"
const API_CONFIG = {
    baseURL: 'http://localhost:5000',
    endpoints: {
        stat: '/stat'
    }
};
const token = localStorage.getItem('token')
if(!token){
    window.location.href = 'login.html'
}
const user = decodedToken(token)
const nom_admin = document.querySelector('.nom-admin')
const user_avatar = document.querySelector('.user-avatar')
const stat_valueClient = document.querySelector('.stat-value')
const revenu = document.querySelector('.revenus')
const commande = document.querySelector('.commandes')
nom_admin.textContent = user.nom
const initialUser = user.nom.split('')[0]+user.prenom.split('')[0]
user_avatar.textContent = initialUser


async function getStat(){
    try{
        const res = await fetch(`${API_CONFIG.baseURL}${API_CONFIG.endpoints.stat}`,{
            method:"GET",
            headers:{
                "Content-Type":"application/json"
            },
        })
        const data = await res.json()
        if(res.ok){
            commande.textContent = data.stat.commandeCount
            revenu.textContent=data.stat.revenu || 0
            stat_valueClient.textContent = data.stat.userCount
        }
    }catch(err){
        console.log(err)
    }
}
getStat()