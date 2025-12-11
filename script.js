// Perguntas (6 no total)
const perguntas = [
  {
    pergunta: "O que significa CSS?",
    opcoes: [
      "Cascading Style Sheets — a linguagem que define estilos como cor, margem e fonte.",
      "Creative Style System — ferramenta para desenhar layouts automaticamente.",
      "Code Simple Style — um formato de código simplificado."
    ],
    correta: 0
  },
  {
    pergunta: "O que o JavaScript faz em uma página web?",
    opcoes: [
      "Permite adicionar interatividade, responder a cliques e alterar o conteúdo dinamicamente.",
      "Só altera as cores do site automaticamente.",
      "Serve apenas para definir a estrutura do site."
    ],
    correta: 0
  },
  {
    pergunta: "Para que serve o HTML?",
    opcoes: [
      "Estruturar o conteúdo da página: títulos, parágrafos, imagens e links.",
      "Armazenar dados em servidores e bancos de dados.",
      "Aplicar estilos visuais e animações complexas."
    ],
    correta: 0
  },
  {
    pergunta: "Qual propriedade CSS altera a cor do texto de um elemento?",
    opcoes: [
      "font-color (não existe)",
      "text-color (não é a correta)",
      "color (define a cor do texto)"
    ],
    correta: 2
  },
  {
    pergunta: "O que significa a sigla HTML?",
    opcoes: [
      "HyperText Markup Language — a linguagem de marcação usada para estruturar páginas web.",
      "High Tech Modern Layout — um padrão de design automático para sites.",
      "Hyper Tool Machine Language — linguagem para comunicação com hardware."
    ],
    correta: 0
  },
  {
    pergunta: "Para que serve o arquivo CSS em um site?",
    opcoes: [
      "Controlar o visual da página (cores, fontes, tamanhos, margens e posicionamento dos elementos).",
      "Armazenar senhas e dados privados dos usuários do site.",
      "Executar processos no servidor e gerenciar banco de dados."
    ],
    correta: 0
  }
];

let indice = 0;
let pontos = 0;

// Elementos do DOM
const elPergunta = document.getElementById('pergunta');
const elOp1 = document.getElementById('op1');
const elOp2 = document.getElementById('op2');
const elOp3 = document.getElementById('op3');
const elResultado = document.getElementById('resultado');

function mostrarPergunta() {
  const p = perguntas[indice];
  elPergunta.textContent = (indice + 1) + ". " + p.pergunta;
  elOp1.textContent = p.opcoes[0];
  elOp2.textContent = p.opcoes[1];
  elOp3.textContent = p.opcoes[2];

  // reabilita botões (caso tenham sido desabilitados)
  [elOp1, elOp2, elOp3].forEach(b => {
    b.disabled = false;
    b.style.opacity = '1';
  });
}

// chamada quando o usuário responde (0,1 ou 2)
function responder(op) {
  // desabilita botões para evitar múltiplos cliques
  [elOp1, elOp2, elOp3].forEach(b => b.disabled = true);

  if (op === perguntas[indice].correta) {
    pontos++;
  }

  // efeito visual simples: reduzir opacidade do botão clicado
  const btns = [elOp1, elOp2, elOp3];
  btns[op].style.opacity = '0.7';

  indice++;

  // atraso curto para mostrar transição antes de ir pra próxima
  setTimeout(() => {
    if (indice < perguntas.length) {
      mostrarPergunta();
    } else {
      mostrarResultado();
    }
  }, 350);
}

function mostrarResultado() {
  document.getElementById('quiz').style.display = 'none';
  elResultado.style.display = 'block';
  elResultado.innerHTML = `<h3>Fim do Quiz</h3><p>Você acertou ${pontos} de ${perguntas.length} perguntas.</p>`;
}

// inicia
mostrarPergunta();
