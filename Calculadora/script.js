function somar() {
    var num1 = parseFloat(document.getElementById("n1").value)
    var num2 = parseFloat(document.getElementById("n2").value)
    //console.log(num1,num2)
    //console.log(typeof(num1),typeof(num2))
    var resp = document.getElementById("respostaSoma")
    resp.textContent = num1 + num2
}

function subtrair() {
    var num3 = parseFloat(document.getElementById("n3").value)
    var num4 = parseFloat(document.getElementById("n4").value)
    //console.log(num1,num2)
    //console.log(typeof(num1),typeof(num2))
    var resp = document.getElementById("respostaSub")
    resp.innerHTML = num3 - num4
}

function multiplicar() {
    var num5 = parseFloat(document.getElementById("n5").value)
    var num6 = parseFloat(document.getElementById("n6").value)
    //console.log(num1,num2)
    //console.log(typeof(num1),typeof(num2))
    var resp = document.getElementById("respostaMult")
    resp.innerText = num5 * num6
}

function dividir() {
    var num7 = parseFloat(document.getElementById("n7").value)
    var num8 = parseFloat(document.getElementById("n8").value)
    //console.log(num1,num2)
    //console.log(typeof(num1),typeof(num2))
    var resp = document.getElementById("respostaDiv")
    if (num8 != 0) {
        resp.textContent = num7 / num8
    }
    else
        resp.textContent = "divisão por zero"

}