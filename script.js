let usuario = { nome: "", email: "", pontos: 0, nivel: 1, fase: 1 };
let todasPerguntas = [];

// Fases do treinamento
const fases = [
  { titulo: "Fase 1 - Triade CIA", conteudo: `
    <h3>Confidencialidade, Integridade e Disponibilidade</h3>
    <img src="assets/img/triade-cia1.png" alt="Triade CIA" class="img-fluid rounded mb-4">
    <p>A tríade CIA é a base da segurança da informação:</p>
    <ul class="text-start">
      <li><strong>Confidencialidade:</strong> Apenas pessoas autorizadas acessam os dados</li>
      <li><strong>Integridade:</strong> Os dados não são alterados indevidamente</li>
      <li><strong>Disponibilidade:</strong> Os dados estão acessíveis quando necessários</li>
    </ul>
    <p><strong>Mini Quiz (+50 pontos):</strong> O que significa a letra "I" na tríade CIA?</p>
    <button class="btn btn-success mb-2" onclick="responderQuiz(1, true)">Integridade</button>
    <button class="btn btn-danger" onclick="responderQuiz(1, false)">Inviolabilidade</button>
  `},
  { titulo: "Fase 2 - LGPD Básica", conteudo: `
    <h3>Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018)</h3>
    <img src="assets/img/lgpd-explicacao.jpg" alt="Explicação LGPD" class="img-fluid rounded mb-4">
    <p class="lead">A LGPD regula o tratamento de dados pessoais no Brasil, protegendo a privacidade dos cidadãos.</p>
    <div class="text-start">
      <h5>Principais pontos da LGPD:</h5>
      <ul class="list-group">
        <li class="list-group-item"><strong>Titular:</strong> Você, a pessoa natural a quem os dados se referem</li>
        <li class="list-group-item"><strong>Controlador:</strong> Empresa ou órgão que decide como os dados serão usados</li>
        <li class="list-group-item"><strong>Operador:</strong> Quem trata os dados em nome do controlador</li>
        <li class="list-group-item"><strong>DPO (Encarregado):</strong> Responsável pela proteção de dados na organização</li>
        <li class="list-group-item"><strong>Princípios:</strong> Finalidade, Adequação, Necessidade, Transparência, Segurança, Prevenção</li>
        <li class="list-group-item"><strong>Dados sensíveis:</strong> Origem racial, saúde, religião, opinião política (exigem cuidado extra)</li>
        <li class="list-group-item"><strong>Direitos do titular:</strong> Acesso, correção, exclusão, portabilidade dos dados</li>
      </ul>
      <p class="mt-4">Em caso de vazamento, a empresa deve notificar a ANPD e os titulares em até 2 dias úteis.</p>
    </div>
    <p><strong>Mini Quiz (+50 pontos):</strong> Quem é o titular dos dados pessoais segundo a LGPD?</p>
    <button class="btn btn-success mb-2" onclick="responderQuiz(2, true)">A pessoa natural (você)</button>
    <button class="btn btn-danger" onclick="responderQuiz(2, false)">A empresa que coleta</button>
  `},
  { titulo: "Fase 3 - Ameaças Comuns (Phishing)", conteudo: `
    <h3>Ameaças Comuns: Phishing e Engenharia Social</h3>
    <img src="assets/img/phishing.jpg" alt="Phishing" class="img-fluid rounded mb-4">
    <p>Phishing é a tentativa mais comum de roubar senhas e dados por meio de mensagens falsas (e-mail, SMS, WhatsApp).</p>
    <p>Nunca clique em links suspeitos nem informe senhas por telefone ou mensagem.</p>
    <p><strong>Mini Quiz (+50 pontos):</strong> O que fazer ao receber um e-mail pedindo sua senha?</p>
    <button class="btn btn-success mb-2" onclick="responderQuiz(3, true)">Ignorar e denunciar</button>
    <button class="btn btn-danger" onclick="responderQuiz(3, false)">Clicar para verificar</button>
  `},
  { titulo: "Fase 4 - Backup e Contingência", conteudo: `
    <h3>Plano de Contingência e Regra 3-2-1</h3>
    <img src="assets/img/regra321.jpg" alt="Regra 3-2-1" class="img-fluid rounded mb-4">
    <p>A regra 3-2-1 recomenda: 3 cópias dos dados, em 2 tipos de mídia diferentes, com 1 cópia fora do local.</p>
    <p>Isso protege contra falhas, roubos, ransomware e desastres.</p>
    <p><strong>Mini Quiz (+50 pontos):</strong> Você segue boas práticas de backup?</p>
    <button class="btn btn-success mb-2" onclick="responderQuiz(4, true)">Sim, sigo a regra 3-2-1</button>
    <button class="btn btn-danger" onclick="responderQuiz(4, false)">Não faço backup regular</button>
  `},
  { titulo: "Fase 5 - Autenticação Forte", conteudo: `
    <h3>Autenticação de Dois Fatores (2FA)</h3>
    <p>Sempre ative o 2FA (autenticação de dois fatores) em suas contas importantes!</p>
    <p>Isso adiciona uma camada extra de segurança além da senha.</p>
    <p><strong>Mini Quiz (+50 pontos):</strong> Pronto para ativar 2FA em todas as suas contas?</p>
    <button class="btn btn-success btn-lg" onclick="responderQuiz(5, true)">Sim! Vou ativar agora</button>
  `}
];

// Função para embaralhar arrays
function embaralhar(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Carregar perguntas do JSON
async function carregarPerguntas() {
  try {
    const resp = await fetch("assets/questions.json");
    todasPerguntas = await resp.json();
  } catch (e) {
    alert("Erro ao carregar as perguntas. Verifique o arquivo questions.json");
  }
}

// Iniciar prova final
async function iniciarProvaFinal() {
  await carregarPerguntas();
  let selecionadas = embaralhar([...todasPerguntas]).slice(0, 10);

  let html = `<h2 class="text-danger text-center mb-4">Prova Final - 10 Questões</h2>
              <p class="text-center lead mb-5">Aproveitamento mínimo: <strong>70%</strong> (7 acertos)</p>
              <form id="formProva"><ol class="list-group list-group-numbered">`;

  selecionadas.forEach((q, i) => {
    const respostas = q.respostas.map((txt, idx) => ({txt, correta: idx === q.certa}));
    const embaralhadas = embaralhar(respostas);
    html += `<li class="list-group-item py-3"><strong>${q.pergunta}</strong><div class="mt-3">`;
    embaralhadas.forEach((r) => {
      html += `<div class="form-check">
                 <input class="form-check-input" type="radio" name="q${i}" value="${r.correta}">
                 <label class="form-check-label">${r.txt}</label>
               </div>`;
    });
    html += `</div></li><hr>`;
  });

  html += `</ol>
           <div class="text-center mt-5">
             <button type="button" class="btn btn-success btn-lg px-5" onclick="corrigirProva()">Finalizar Prova</button>
           </div></form>`;

  document.getElementById("conteudoFase").innerHTML = html;
}

// Corrigir prova
window.corrigirProva = function () {
  let acertos = 0;
  for (let i = 0; i < 10; i++) {
    const selecionada = document.querySelector(`input[name="q${i}"]:checked`);
    if (selecionada && selecionada.value === "true") acertos++;
  }
  const porcentagem = Math.round((acertos / 10) * 100);

  if (porcentagem >= 70) {
    usuario.pontos += 500;
    atualizarHUD();
    alert(`PARABÉNS, ${usuario.nome}!\nVocê foi APROVADO com ${porcentagem}% (${acertos}/10 acertos)!`);
    gerarCertificado();
  } else {
    alert(`Você obteve ${porcentagem}% (${acertos}/10).\nÉ necessário 70% para aprovação.\nTente novamente!`);
    setTimeout(iniciarProvaFinal, 2000);
  }
};

// Gerar certificado
function gerarCertificado() {
  const url = `certificado.html?nome=${encodeURIComponent(usuario.nome)}&email=${encodeURIComponent(usuario.email)}&data=${new Date().toLocaleDateString('pt-BR')}&pontos=${usuario.pontos}`;
  window.open(url, "_blank");

  document.getElementById("conteudoFase").innerHTML = `
    <div class="text-center py-5">
      <h1 class="text-success display-4">Parabéns, ${usuario.nome}!</h1>
      <p class="lead">Você concluiu o treinamento com <strong>${usuario.pontos} pontos</strong>!</p>
      <p>Seu certificado foi aberto em uma nova aba.<br>Imprima ou salve como PDF.</p>
      <button class="btn btn-primary btn-lg mt-4" onclick="location.reload()">Fazer Novamente</button>
    </div>`;
}

// Responder quiz das fases
function responderQuiz(fase, correta) {
  if (correta) {
    usuario.pontos += 50;
    alert("Correto! +50 pontos");
  } else {
    alert("Errado! Revise o conteúdo.");
  }
  atualizarHUD();
  if (usuario.fase === fase) avancarFase();
}

// Avançar para próxima fase
function avancarFase() {
  if (usuario.fase < fases.length) {
    usuario.fase++;
    usuario.nivel = Math.floor((usuario.fase - 1) / 2) + 1;
    carregarFase();
  } else {
    iniciarProvaFinal();
  }
}

// Carregar conteúdo da fase atual
function carregarFase() {
  const faseAtual = fases[usuario.fase - 1];
  document.getElementById("conteudoFase").innerHTML = `
    <h2 class="text-primary text-center mb-4">${faseAtual.titulo}</h2>
    <hr>
    ${faseAtual.conteudo}
  `;
  atualizarHUD();
}

// Atualizar HUD (pontos, nível, fase, progresso)
function atualizarHUD() {
  document.getElementById("pontos").textContent = usuario.pontos;
  document.getElementById("nivel").textContent = usuario.nivel;
  document.getElementById("faseAtual").textContent = usuario.fase;
  const progresso = ((usuario.fase - 1) / fases.length) * 100;
  document.getElementById("barraProgresso").style.width = progresso + "%";
}

// Botão da tela de introdução
document.getElementById("btnComecar").onclick = function () {
  document.getElementById("telaIntroducao").style.display = "none";
  document.getElementById("telaJogo").style.display = "block";
  bootstrap.Modal.getOrCreateInstance(document.getElementById("modalLogin")).show();
};

// Iniciar treinamento após preencher nome e e-mail
document.getElementById("btnIniciar").onclick = function () {
  const nome = document.getElementById("nomeCompleto").value.trim();
  const email = document.getElementById("emailUsuario").value.trim();

  if (!nome || !email || !email.includes("@")) {
    alert("Por favor, preencha o nome completo e um e-mail válido!");
    return;
  }

  usuario.nome = nome;
  usuario.email = email;
  bootstrap.Modal.getInstance(document.getElementById("modalLogin")).hide();
  carregarFase();
};