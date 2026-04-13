document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formAtivo');
  const filtro = document.getElementById('filtroAtivos');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('nomeAtivo').value.trim();
      const patrimonio = document.getElementById('patrimonioAtivo').value.trim();
      const categoria = document.getElementById('categoriaAtivo').value;
      const setor = document.getElementById('setorAtivo').value.trim();
      const status = document.getElementById('statusAtivo').value;
      const msg = document.getElementById('mensagemAtivo');

      if (!nome) return showMsg(msg, 'Informe o nome do equipamento.', 'error');
      if (!patrimonio) return showMsg(msg, 'Informe o patrimônio.', 'error');
      if (!categoria) return showMsg(msg, 'Selecione a categoria.', 'error');
      if (!setor) return showMsg(msg, 'Informe o setor.', 'error');
      if (!status) return showMsg(msg, 'Selecione o status.', 'error');

      form.reset();
      showMsg(msg, 'Ativo validado e pronto para cadastro no sistema.', 'ok');
    });
  }

  if (filtro) {
    filtro.addEventListener('input', () => {
      const termo = filtro.value.toLowerCase();
      const linhas = document.querySelectorAll('#tabelaAtivos tr');
      linhas.forEach((linha) => {
        const texto = linha.textContent.toLowerCase();
        linha.style.display = texto.includes(termo) ? '' : 'none';
      });
    });
  }
});

function showMsg(el, text, cls) {
  el.textContent = text;
  el.className = 'feedback ' + cls;
}
