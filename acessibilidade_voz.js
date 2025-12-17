document.addEventListener('DOMContentLoaded', () => {
  // Variável que armazenará a voz selecionada (se existir uma pt-BR disponível)
  let vozSelecionada = null;
  // Estado que indica se a acessibilidade por voz está ativa ou não
  let acessibilidadeAtiva = false;

  // Chave usada no localStorage para persistir o estado entre páginas
  const LS_KEY = 'pb_acessibilidade_voz';

  // Encontra todos os controles que podem ativar a acessibilidade.
  // Suporta elementos com id="ativar-voz" ou atributo data-ativar-voz (mais robusto que depender só de id)
  const botoesVoz = Array.from(document.querySelectorAll('#ativar-voz, [data-ativar-voz]'));

  // Função auxiliar para atualizar visual/aria de todos os botões de ativação
  function atualizarEstadoBotoes(ativo) {
    botoesVoz.forEach(btn => {
      try {
        btn.setAttribute('aria-pressed', ativo ? 'true' : 'false');
        if (ativo) {
          btn.textContent = 'Acessibilidade por voz ativada';
          btn.setAttribute('aria-label', 'Acessibilidade por voz ativada');
        } else {
          btn.textContent = 'Ativar acessibilidade por voz';
          btn.setAttribute('aria-label', 'Ativar acessibilidade por voz');
        }
      } catch (err) {
        // Ignora erros ao manipular nós não esperados
      }
    });
  }

  // Inicializa estado a partir do localStorage (persistência entre páginas)
  try {
    const saved = localStorage.getItem(LS_KEY);
    acessibilidadeAtiva = saved === 'true';
  } catch (e) {
    acessibilidadeAtiva = false;
  }

  // Aplica estado inicial aos botões presentes (sem anunciar nada automaticamente)
  atualizarEstadoBotoes(acessibilidadeAtiva);

  // --- Adiciona listeners aos botões encontrados ---
  botoesVoz.forEach(btn => {
    btn.addEventListener('click', () => {
      acessibilidadeAtiva = !acessibilidadeAtiva;
      // salva preferência do usuário
      try { localStorage.setItem(LS_KEY, acessibilidadeAtiva ? 'true' : 'false'); } catch (e) {}
      // atualiza texto/aria de todos os botões na página
      atualizarEstadoBotoes(acessibilidadeAtiva);
      // se ativou, dá uma breve confirmação vocal
      if (acessibilidadeAtiva) {
        falar('Acessibilidade por voz ativada. Agora os botões e links serão lidos ao clicar.');
      } else {
        // cancela qualquer fala em andamento
        if (window.speechSynthesis) window.speechSynthesis.cancel();
      }
    });
  });

  // --- Vozes: seleção de voz pt-BR quando disponível ---
  function carregarVoz() {
    if (!window.speechSynthesis || typeof window.speechSynthesis.getVoices !== 'function') return;
    const vozes = window.speechSynthesis.getVoices();
    // Procura primeira voz com idioma pt-BR; caso não exista, mantém null (usar voz padrão do navegador)
    vozSelecionada = vozes.find(v => v.lang && v.lang.indexOf('pt-BR') === 0) || null;
  }
  if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = carregarVoz;
    carregarVoz();
  }

  // --- Função principal para falar texto ---
  function falar(texto) {
    if (!acessibilidadeAtiva || !texto) return;
    if (!window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new window.SpeechSynthesisUtterance(texto);
      utter.lang = 'pt-BR';
      if (vozSelecionada) utter.voice = vozSelecionada;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      // Silencia erros de síntese para não quebrar a página
      console.warn('SpeechSynthesis error', e);
    }
  }

  // --- Coleta textos de um elemento e seus filhos ---
  function lerTodosTextos(el) {
    if (!el) return '';
    let textos = [];
    const adicionarTexto = t => {
      if (t && typeof t === 'string') {
        t = t.trim();
        if (t.length > 0) textos.push(t);
      }
    };

    try {
      if (el.getAttribute && el.getAttribute('aria-label')) adicionarTexto(el.getAttribute('aria-label'));
      if (el.value) adicionarTexto(el.value);
      if (el.textContent) adicionarTexto(el.textContent);

      el.querySelectorAll('*').forEach(child => {
        if (child.getAttribute && child.getAttribute('aria-label')) adicionarTexto(child.getAttribute('aria-label'));
        if (child.value) adicionarTexto(child.value);
        if (child.textContent) adicionarTexto(child.textContent);
      });
    } catch (e) {
      // fallback: retornar textContent simples
      return el.textContent || '';
    }

    textos = [...new Set(textos)].filter(t => t.length > 1);
    return textos.join('. ');
  }

  // --- Gera uma descrição acessível do elemento clicado ---
  function descreverElemento(el) {
    let tipo = (el && el.tagName) ? el.tagName.toLowerCase() : '';
    let emNav = !!(el && el.closest && el.closest('nav'));
    let descricao = '';
    if (tipo === 'button' || (el.tagName && el.tagName.toLowerCase() === 'input' && (el.type === 'button' || el.type === 'submit'))) {
      descricao = emNav ? 'Você clicou no botão: ' : 'Você clicou no botão: ';
    } else if (tipo === 'a') {
      descricao = emNav ? 'Você clicou no botão: ' : 'Você clicou no botão: ';
    } else if (tipo === 'label') {
      descricao = 'Você selecionou o campo: ';
    } else {
      descricao = 'Você clicou em: ';
    }
    return descricao + lerTodosTextos(el);
  }

  // --- Delegação de eventos: clique em botões/links/labels ---
  document.body.addEventListener('click', e => {
    if (!acessibilidadeAtiva) return;
    const el = e.target.closest('button, input[type="button"], input[type="submit"], a, label');
    if (el) {
      falar(descreverElemento(el));
    }
  });

  // --- Atalho de teclado: Shift+Alt+L ---
  document.addEventListener('keydown', e => {
    if (!acessibilidadeAtiva) return;
    if (e.shiftKey && e.altKey && e.key.toLowerCase() === 'l') {
      let main = document.querySelector('main') || document.body;
      let texto = lerTodosTextos(main);
      falar('Conteúdo principal: ' + texto);
    }
  });

  // --- Leitura ao receber foco (por tabulação) ---
  document.body.addEventListener('focusin', e => {
    if (!acessibilidadeAtiva) return;
    const el = e.target.closest('input, select, textarea, button, a');
    if (el) {
      falar(descreverElemento(el));
    }
  });
});




 
