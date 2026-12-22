// Edite só este arquivo para mudar a divisão.
// Nos carros, o primeiro nome da lista é o motorista.
const DADOS = {
  titulo: "Quartos e carros da viagem",

  // Contagem regressiva no topo da página, no horário de Brasília (o -03:00 do final).
  // Modelo: ano-mês-dia, a letra T, hora:minuto:segundo. Para tirar a contagem, apague a linha.
  contagem: "2026-12-30T07:00:00-03:00",

  carros: [
    { nome: "Carro Eduardo", pessoas: ["Eduardo Caetano", "Anne Caroline", "Ludimila", "Tia Alessandra", "Tio Luciano"] },
    { nome: "Carro Gustavo", pessoas: ["Gustavo", "Gabriel", "Letícia", "Felipe", "Talles"] },
    { nome: "Carro Tia Camila", pessoas: ["Tio Gil", "Tia Camila", "Maria Eduarda", "Pedro Gabriel", "Larissa"] },
    { nome: "Carro Tia Monica", pessoas: ["Tio Marcos", "Tia Monica", "Carol", "Pedro Henrique", "Fábio"] },
  ],

  quartos: [
    { nome: "Quarto Anne", pessoas: ["Eduardo Caetano", "Anne Caroline", "Felipe", "Letícia", "Pedro Henrique", "Carol"] },
    { nome: "Quarto Tias", pessoas: ["Tia Monica", "Tio Marcos", "Tia Camila", "Tio Gil", "Tia Alessandra", "Tio Luciano", "Fábio"] },
    { nome: "Quarto Gustavo", pessoas: ["Gustavo", "Gabriel", "Talles", "Maria Eduarda", "Ludimila", "Pedro Gabriel", "Larissa"] },
  ],
};
