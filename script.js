const data ={
    name: "Edgar Barrón",
    description: "Jugador ProPlayer en pou",
    emial: "edgar01@gmail.com",
    tel: "+52 6951094536"
}
function loadUserProfile(data){
    document.getElementById("userName").textContent = data.name;
    document.getElementById("userDescription").textContent = data.description;
    document.getElementById("userEmail").textContent = data.emial;
    document.getElementById("userTel").textContent = data.tel;
}
document.addEventListener("DOMContentLoaded", function(){
    loadUserProfile(data);
});