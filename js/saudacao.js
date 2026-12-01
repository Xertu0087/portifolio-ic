const agora = new Date();
const hora = agora.getHours();
let text = document.getElementById("saudacoes")

console.log(hora)

if(hora < 5){
    text.textContent = "Boa Madrugada";
    console.log(1);//debug
}else if(5 <= hora && hora < 12){
    text.textContent = "Bom dia";
    console.log(2);//debug
}else if(12 <= hora && hora < 18){
    text.textContent = "Boa Tarde";
    console.log(3);//debug
}else{
    text.textContent = "Boa Noite";
    console.log(4);// debug
};