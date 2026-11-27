/**
 * Cria no Google Forms o survey "descoberta do Comer Fora" (v2, 12 perguntas).
 * Como usar: abra https://script.google.com > Novo projeto > apague o conteúdo,
 * cole este arquivo, salve e clique em Executar (função criarFormulario).
 * Autorize o acesso ao Google Forms quando pedir. Os links aparecem no
 * "Registro de execução".
 */
function criarFormulario() {
  var form = FormApp.create('Pesquisa rápida: como você escolhe onde comer fora');
  form.setDescription(
    'Pesquisa anônima, de 2 minutos, para um trabalho sobre como as pessoas ' +
    'escolhem onde comer fora de casa. Não pedimos nome, e-mail nem telefone. Obrigado!'
  );

  // Anonimato: sem e-mail, sem login, sem limite de 1 resposta (que exige login).
  form.setCollectEmail(false);
  tentar(function () { form.setEmailCollectionType(FormApp.EmailCollectionType.DO_NOT_COLLECT); });
  form.setLimitOneResponsePerUser(false);
  tentar(function () { form.setRequireLogin(false); });
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(false);
  form.setProgressBar(true);
  form.setConfirmationMessage('Obrigado por responder!');

  // ---------- Bloco 1. Sobre você ----------
  form.addSectionHeaderItem().setTitle('Sobre você');

  multipla(form, 'Em que cidade você mora?',
    ['Campo Grande (MS)', 'Outra capital', 'Cidade do interior', 'Fora do Brasil'], true);

  multipla(form, 'Qual a sua idade?',
    ['Menos de 18', '18 a 24', '25 a 34', '35 a 44', '45 a 59', '60 ou mais'], true);

  multipla(form, 'Com que frequência você come fora (restaurante, bar, lanchonete, café)?',
    ['Uma vez por semana ou mais', '2 a 3 vezes por mês', 'Uma vez por mês',
     'Menos de uma vez por mês', 'Quase nunca'], true);

  multipla(form, 'Com que frequência você pede comida pelo iFood?',
    ['Toda semana', 'Algumas vezes por mês', 'Raramente',
     'Tenho o app, mas não peço', 'Não uso o iFood'], true);

  // ---------- Bloco 2. Descontos para comer no restaurante ----------
  form.addPageBreakItem().setTitle('Descontos para comer no restaurante');

  form.addTextItem()
    .setTitle('Você conhece algum app, clube ou programa que dá desconto para comer NO restaurante (não é delivery)? Se sim, qual?')
    .setRequired(false);

  var p6 = form.addMultipleChoiceItem()
    .setTitle('Você já ouviu falar que o iFood dá desconto para comer no restaurante (o iFood Comer Fora)?')
    .setRequired(true);

  // Seção só da P7 (aparece para quem respondeu "Sim")
  var secaoP7 = form.addPageBreakItem().setTitle('Como você ficou sabendo');
  form.addCheckboxItem()
    .setTitle('Como você ficou sabendo?')
    .setChoiceValues(['Vi no app do iFood',
      'Vi no restaurante (garçom, cartaz, display na mesa, maquininha)',
      'Redes sociais ou influenciador', 'Amigo ou parente me contou',
      'Notícia ou site', 'Não lembro'])
    .setRequired(true);

  // ---------- Bloco 3. Conhecendo o Comer Fora ----------
  var bloco3 = form.addPageBreakItem()
    .setTitle('Conhecendo o Comer Fora')
    .setHelpText(
      'O iFood tem uma função chamada Comer Fora. Você pega um cupom de desconto no app ' +
      'e mostra o código no restaurante para ter desconto na conta. Não precisa pedir ' +
      'delivery. É grátis: não tem mensalidade nem assinatura, diferente de clubes de ' +
      'desconto pagos. Em alguns restaurantes, também dá para informar ' +
      'o celular no caixa e receber cashback para usar depois.'
    );

  // Desvio da P6: "Sim" vai para a P7; "Não" pula para o bloco 3.
  p6.setChoices([
    p6.createChoice('Sim, e já usei', secaoP7),
    p6.createChoice('Sim, mas nunca usei', secaoP7),
    p6.createChoice('Não', bloco3)
  ]);

  multipla(form, 'Isso é algo que você não sabia, ou já sabia?',
    ['Não sabia', 'Sabia, mas não com esses detalhes', 'Já sabia'], true);

  form.addScaleItem()
    .setTitle('De 0 a 10, qual a chance de você usar o Comer Fora nos próximos 30 dias?')
    .setBounds(0, 10)
    .setLabels('Nenhuma chance', 'Com certeza')
    .setRequired(true);

  ateDois(form, 'O que mais faria você usar? Marque até 2.',
    ['O tamanho do desconto', 'Ter restaurantes que eu gosto participando',
     'Ser no app que eu já tenho', 'Não ter mensalidade',
     'Receber cashback para a próxima visita', 'Nada, não me interessa']);

  ateDois(form, 'O que impediria você de usar? Marque até 2.',
    ['Os restaurantes que eu frequento não participam',
     'Medo de o desconto não funcionar na hora de pagar',
     'Prefiro não depender de app no restaurante',
     'Já uso outro clube de desconto',
     'Tamanho do desconto pequeno',
     'Quantas vezes posso usar esse cupom',
     'Quais pratos estão participando',
     'Se as datas para usar o cupom são muito limitadas',
     'Nada me impediria']);

  multipla(form, 'Se você visse na mesa de um restaurante um QR code dizendo "ganhe desconto do iFood na sua próxima visita", você escanearia?',
    ['Sim', 'Talvez', 'Não'], true);

  // Planilha de respostas (para a análise)
  tentar(function () {
    var planilha = SpreadsheetApp.create('Respostas: pesquisa comer fora');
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

function ateDois(form, titulo, opcoes) {
  var validacao = FormApp.createCheckboxValidation()
    .setHelpText('Marque no máximo 2.')
    .requireSelectAtMost(2)
    .build();
  return form.addCheckboxItem()
    .setTitle(titulo)
    .setChoiceValues(opcoes)
    .setValidation(validacao)
    .setRequired(false);
}

function tentar(fn) {
  try { fn(); } catch (e) { Logger.log('Aviso (pode ignorar): ' + e.message); }
}
