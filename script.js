function calcularIMC() {
  let peso = parseFloat(document.getElementById("peso").value);
  let altura = parseFloat(document.getElementById("altura").value);
  let resultado = document.getElementById("resultado");

  if (!peso || !altura) {
    resultado.textContent = "Preencha peso e altura.";
    return;
  }

  let imc = peso / (altura * altura);
  let classificacao = "";

  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imc < 25) {
    classificacao = "Peso normal";
  } else if (imc < 30) {
    classificacao = "Sobrepeso";
  } else {
    classificacao = "Obesidade";
  }

  resultado.textContent =
    "Seu IMC é " + imc.toFixed(2) + " - " + classificacao;
}