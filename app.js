//variables
let = numeroMaximoPosible = 100;
let = numeroSecreto = Math.floor(Math.random()*numeroMaximoPosible)+1;
let = numeroUsuario = 0;
let = intentos = 1;
///let = palabraIntentos = "intento";
let = maximosIntentos = 6;

while (numeroUsuario != numeroSecreto) {
    numeroUsuario = parseInt(prompt(`Me indicas un numero entre 1 y ${numeroMaximoPosible}`));
    console.log(typeof(numeroUsuario));
    /* 
    Este codigo realiza la comparacion
    */
    if (numeroUsuario == numeroSecreto){
        //acertamos
        alert(`acertaste el numero es: ${numeroUsuario}. Lo hiciste en ${intentos} ${intentos ==1 ? "intento" : "intentos" }.`);
    } else {
        if (numeroUsuario > numeroSecreto) {
            alert("El numero secreto es menor");
        } else {
            alert("El numero secreto es mayor");
        }
        //incrementamos el contador cuando no se acierta
        // otra forma de incrementar intentos = intentos + 1;
        intentos++;
        palabraIntentos = "intentos";
        if (intentos > maximosIntentos) {
            alert(`llegaste al numero maximo de ${maximosIntentos} intentos`);
            alert(`Fallaste Bestia el numero secreto era ${numeroSecreto}`);
            break;
            
        }
        //la cagamos, no acertamos
        
    }
}