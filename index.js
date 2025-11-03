//declarei as variaveis
let nomeHeroi = "yannest O grandioso";
let quantidadePermitidaDeXp = 10001;
let nivelHeroi =  "";

//entrada(estrutura de decisão)git 
if(quantidadePermitidaDeXp < 1000){
    nivelHeroi = "Ferro";
} else if (quantidadePermitidaDeXp >= 1001 && quantidadePermitidaDeXp <= 2000){
    nivelHeroi = "Bronze";
} else if (quantidadePermitidaDeXp >= 2001 && quantidadePermitidaDeXp <= 5000){
    nivelHeroi = "Prata";
} else if (quantidadePermitidaDeXp >= 6001 && quantidadePermitidaDeXp<= 7000){
    nivelHeroi = "Ouro";
} else if (quantidadePermitidaDeXp >= 7001 && quantidadePermitidaDeXp <= 8000){
    nivelHeroi = "Platina"; 
} else if (quantidadePermitidaDeXp >= 8001 && quantidadePermitidaDeXp <= 9000){
    nivelHeroi = "Ascendente";
} else if (quantidadePermitidaDeXp >= 9001 && quantidadePermitidaDeXp <= 10000){
    nivelHeroi = "Imortal";
}else if (quantidadePermitidaDeXp >= 10.001){
    nivelHeroi = "Radiante";
} else {
    nivel = "indefinido";
}
//Saida
console.log(" Olá " +  nomeHeroi  + " Seja Bem-vindo... ");
 console.log(" O héroi " + nomeHeroi +  " Está no nível " + nivelHeroi);