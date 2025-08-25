 function calcularSoma(){
     let v1 = parseInt(document.getElementById("n1").value);
     let v2 = parseInt(document.getElementById("n2").value);

     let resultado = v1 + v2;

     document.getElementById("resultado").innerHTML = resultado;

 }
 
 function calcularSub(){
    let v1 = parseInt(document.getElementById("n1").value);
    let v2 = parseInt(document.getElementById("n2").value);

    let resultado = v1 - v2;

    document.getElementById("resultado").innerHTML = resultado;
}

function calcularMult(){
    let v1 = parseInt(document.getElementById("n1").value);
    let v2 = parseInt(document.getElementById("n2").value);

    let resultado = v1 * v2;

    document.getElementById("resultado").innerHTML = resultado;

}

function calcularDiv(){
    let v1 = parseInt(document.getElementById("n1").value);
    let v2 = parseInt(document.getElementById("n2").value);

    let resultado = v1 / v2;

    document.getElementById("resultado").innerHTML = resultado;

}