/* SPDX-License-Identifier: MIT
   Para as páginas do portfólio que têm o formulário de contato (#contato-form).
   Quando alguém chega por um "Me fala" do Design System, o link traz ?origem=...
   O main.js do site monta o assunto do e-mail sozinho na hora do envio (categoria · nome — começo
   da mensagem), então este script NÃO mexe no "subject". Ele segue o mesmo padrão do
   link de depoimento (?assunto=depoimento) e:
   1. começa a mensagem com uma frase que diz de onde a pessoa veio (só se estiver vazia; dá para apagar);
   2. põe "Design System — " no começo do campo de assunto, se ele existir (#contato-assunto);
   3. cria um campo escondido "origem", que o Web3Forms manda junto no e-mail.
   Não guarda nada. Sem origem conhecida, não faz nada. */
(function () {
  var NOMES = {
    'ds-hub': 'página principal',
    'ds-criar-site': 'Criar o meu site, passo 3',
    'ds-auditor': 'Auditor de acessibilidade',
    'ds-conceitos': 'Conceitos de UX',
    'ds-modelos': 'Modelos do Design System'
  };
  var m = /[?&]origem=([a-z-]+)/.exec(window.location.search);
  var nome = m && NOMES[m[1]];
  if (!nome) return;
  var form = document.getElementById('contato-form') || document.querySelector('#contato form');
  if (!form) return;
  var msg = document.getElementById('contato-mensagem') || form.querySelector('textarea');
  if (msg && !msg.value.trim()) msg.value = 'Oi, Érick! Vim pelo Design System (' + nome + ') e queria ajuda com: ';
  var assunto = document.getElementById('contato-assunto');
  if (assunto && assunto.value.indexOf('Design System') !== 0) assunto.value = 'Design System — ' + assunto.value;
  var o = form.querySelector('input[name="origem"]');
  if (!o) { o = document.createElement('input'); o.type = 'hidden'; o.name = 'origem'; form.appendChild(o); }
  o.value = 'Design System: ' + nome;
})();
