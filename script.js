// Função Temporal: atualiza a saudação e o relógio a cada segundo (Aula 9)
function atualizarRelogio() {
    const agora = new Date();
    const hora = agora.getHours();
    let saudacao = "Olá";

    if (hora >= 5 && hora < 12) {
        saudacao = "Bom dia";
    } else if (hora >= 12 && hora < 18) {
        saudacao = "Boa tarde";
    } else {
        saudacao = "Boa noite";
    }

    const horarioFormatado = agora.toLocaleTimeString('pt-BR');
    const elementoSaudacao = document.getElementById("saudacao-horario");
    
    if (elementoSaudacao) {
        elementoSaudacao.innerText = saudacao + "! Bem-vindo ao nosso site. Horário atual: " + horarioFormatado;
    }
}

// Executa a função assim que a página abre e repete a cada 1000ms (1 segundo)
atualizarRelogio();
setInterval(atualizarRelogio, 1000);

// Funções de Acessibilidade (Aula 10)
function alternarContraste() {
    document.body.classList.toggle("alto-contraste");
}

let tamanhoFonteAtual = 16;
function aumentarFonte() {
    tamanhoFonteAtual += 2;
    if (tamanhoFonteAtual > 22) {
        tamanhoFonteAtual = 16; // Volta ao tamanho normal se clicar muitas vezes
    }
    document.body.style.fontSize = tamanhoFonteAtual + "px";
}

// Função para capturar os dados do formulário e mostrar confirmação na tela
function confirmarAgendamento(event) {
    event.preventDefault(); // Evita que a página recarregue ao enviar

    const nomeCliente = document.getElementById("nomeCliente").value;
    const nomePet = document.getElementById("nomePet").value;
    const servico = document.getElementById("servicoEscolhido").value;
    const data = document.getElementById("dataAgendamento").value;
    const hora = document.getElementById("horaAgendamento").value;
    const metodo = document.querySelector('input[name="metodoEntrega"]:checked').value;

    const caixaMensagem = document.getElementById("mensagemConfirmacao");
    caixaMensagem.classList.remove("d-none");
    caixaMensagem.innerHTML = `
        <strong>Agendamento realizado com sucesso!</strong><br>
        Olá, ${nomeCliente}! O serviço de <strong>${servico}</strong> para o pet <strong>${nomePet}</strong> 
        foi agendado para o dia <strong>${data}</strong> às <strong>${hora}</strong> (${metodo}).
    `;
}