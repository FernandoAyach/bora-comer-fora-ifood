/**
 * Cria no Google Forms o feedback anônimo do teste do BoraComerFora (v1, 9 perguntas).
 * Plano: docs/pesquisa/visao-de-negocio/visao-de-negocio.md, seção 1 (apoio qualitativo).
 *
 * Como usar: abra https://script.google.com > Novo projeto > apague o conteúdo,
 * cole este arquivo, salve e clique em Executar (função criarFormularioFeedback).
 * Autorize o acesso ao Google Forms quando pedir. Os links aparecem no
 * "Registro de execução".
 */
function criarFormularioFeedback() {
  var form = FormApp.create('BoraComerFora: o que você achou?');
  form.setDescription(
    'Feedback anônimo, de 1 minuto, sobre o protótipo BoraComerFora. ' +
    'As ofertas e os preços do protótipo são fictícios. ' +
    'Não pedimos nome, e-mail nem telefone. Obrigado!'
  );

  // Anonimato: sem e-mail, sem login, sem limite de 1 resposta (que exige login).
  form.setCollectEmail(false);
  tentar(function () { form.setEmailCollectionType(FormApp.EmailCollectionType.DO_NOT_COLLECT); });
  form.setLimitOneResponsePerUser(false);
  tentar(function () { form.setRequireLogin(false); });
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage('Valeu! Se curtiu, manda o BoraComerFora para quem você sairia.');

  // ---------- Sobre você ----------
  multipla(form, 'Qual a sua idade?',
    ['Menos de 18', '18 a 24', '25 a 34', '35 a 44', '45 ou mais'], true);

  multipla(form, 'Em que cidade você mora?',
    ['Campo Grande (MS)', 'Outra cidade'], true);

  // ---------- O teste ----------
  multipla(form, 'Você conseguiu achar um lugar que combinasse com o que você queria?',
    ['Sim', 'Mais ou menos', 'Não'], true);

  multipla(form, 'Você mandou o convite para alguém?', ['Sim', 'Não'], true);

  form.addTextItem()
    .setTitle('Se não mandou, por quê?')
    .setHelpText('Não escreva nomes nem outros dados pessoais.')
    .setRequired(false);

  form.addScaleItem()
    .setTitle('De 0 a 10, quanto você usaria o BoraComerFora de novo?')
    .setBounds(0, 10)
    .setLabels('Nada', 'Com certeza')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('O que faltou?')
    .setHelpText('Não escreva nomes nem outros dados pessoais.')
    .setRequired(false);

  // ---------- Opcional: quem recebeu um convite ----------
  multipla(form, 'Se você recebeu um convite de alguém, abriu a explicação do Comer Fora?',
    ['Sim', 'Não', 'Não recebi convite'], false);

  form.addTextItem()
    .setTitle('Se não abriu, por quê?')
    .setHelpText('Não escreva nomes nem outros dados pessoais.')
    .setRequired(false);

  // Planilha de respostas (para a análise)
  tentar(function () {
    var planilha = SpreadsheetApp.create('Respostas: feedback BoraComerFora');
    form.setDestination(FormApp.DestinationType.SPREADSHEET, planilha.getId());
    Logger.log('Planilha de respostas: ' + planilha.getUrl());
  });

  // Formulários novos criados por script podem nascer "não publicados".
  tentar(function () { form.setPublished(true); });

  Logger.log('LINK PARA ENVIAR: ' + form.getPublishedUrl());
  Logger.log('Link para editar: ' + form.getEditUrl());
}

function multipla(form, titulo, opcoes, obrigatoria) {
  return form.addMultipleChoiceItem()
    .setTitle(titulo)
    .setChoiceValues(opcoes)
    .setRequired(obrigatoria);
}

function tentar(fn) {
  try { fn(); } catch (e) { Logger.log('Aviso (pode ignorar): ' + e.message); }
}

/*
 * Histórico de versão
 *
 * | Versão | Data       | Autor             | Mudança |
 * |--------|------------|-------------------|---------|
 * | 1      | 28/11/2026 | Fernando + Claude | Feedback anônimo do teste: idade, cidade, as 4 perguntas do plano e a 5ª opcional para quem recebeu convite |
 */
