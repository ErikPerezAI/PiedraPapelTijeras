let jugadas = ["piedra", "papel", "tijera"];
let jugada = prompt("elegi una jugada piedra,papel o tijeras");
let jugadamaquina = jugadas[Math.floor(Math.random() * 3)];
console.log("La jugada de la maquina es " + jugadamaquina);
if (jugada == jugadamaquina) {
  console.log("Empate");
}
switch (jugada) {
  case "piedra":
    switch (jugadamaquina) {
      case "papel":
        console.log("Perdiste");
        break;
      case "tijera":
        console.log("Ganaste");
        break;
    }
    break;
  case "papel":
    switch (jugadamaquina) {
      case "piedra":
        console.log("Ganaste");
        break;
      case "tijera":
        console.log("Perdiste");
        break;
    }
    break;
  case "tijera":
    switch (jugadamaquina) {
      case "piedra":
        console.log("Perdiste");
        break;
      case "papel":
        console.log("Ganaste");
        break;
    }
    break;
}
