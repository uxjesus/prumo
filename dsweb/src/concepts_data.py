# -*- coding: utf-8 -*-
# SPDX-License-Identifier: CC-BY-4.0
"""Guia de conceitos de UX em linguagem simples (v0.4.3).
Fonte única: vira a página conceitos-ux.html do site e o CONCEITOS-DE-UX.md de todo pacote baixado.
Cada conceito: id, título, o que é, por que importa (negócio), o que o design system já faz, como pedir para a IA."""

GROUPS = [
    ('ler', 'Fácil de ler e de entender'),
    ('usar', 'Fácil de usar, em qualquer aparelho'),
    ('confiar', 'Confiança e respeito'),
]

CONCEPTS = [
    dict(id='hierarquia', base='Gestalt (proximidade e semelhança) e heurística 8 de Nielsen, design estético e minimalista', group='ler', title='Hierarquia visual',
         what='É a ordem em que os olhos percorrem a tela. O mais importante aparece maior, mais forte ou primeiro; o resto vem depois.',
         why='Quem chega ao seu site decide em poucos segundos se ficou no lugar certo. Se tudo tem o mesmo peso, nada chama atenção e a pessoa vai embora.',
         ds='Os títulos têm tamanhos fixos (do maior para o menor), cada página tem um só título principal e os botões principais usam a cor da marca.',
         ask='"Revise esta página e me diga qual é a primeira coisa que alguém vê. Ela deveria ser [o que você vende]. Ajuste a ordem se precisar."'),
    dict(id='contraste', base='WCAG 2.2, critério 1.4.6 (contraste aprimorado, nível AAA)', group='ler', title='Contraste',
         what='É a diferença de claridade entre o texto e o fundo. Texto cinza-claro em fundo branco tem contraste baixo; preto no branco tem contraste alto.',
         why='Com pouco contraste, ninguém lê no sol, no celular com brilho baixo ou com a vista cansada. Quase 1 em cada 5 brasileiros declarou alguma dificuldade para enxergar no Censo do IBGE de 2010.',
         ds='Todas as cores são calculadas para o nível máximo de contraste (AAA: 7 para 1 no texto). Se a sua cor não passa, o sistema escurece e avisa.',
         ask='"Use só as cores do tokens.css. Não crie cor nova para texto."'),
    dict(id='linguagem', base='heurística 2 de Nielsen (correspondência com o mundo real) e WCAG 3.1.5 (nível de leitura)', group='ler', title='Linguagem simples',
         what='Escrever como você fala com um cliente no balcão: frases curtas, palavras do dia a dia, um assunto por vez.',
         why='Texto difícil faz a pessoa desistir. Texto claro reduz dúvidas no WhatsApp e aumenta pedidos.',
         ds='Os componentes já vêm com textos curtos e diretos, e as mensagens de erro dizem o que fazer em vez de só apontar o problema.',
         ask='"Reescreva os textos em linguagem simples, como se eu explicasse para um cliente. Frases curtas, sem termos técnicos."'),
    dict(id='consistencia', base='heurística 4 de Nielsen (consistência e padrões) e Lei de Jakob', group='ler', title='Consistência',
         what='Coisas iguais sempre parecem e funcionam igual: o mesmo botão, a mesma cor para a mesma ação, o mesmo lugar para o menu.',
         why='Quando tudo segue o mesmo padrão, a pessoa aprende o site uma vez e usa sem pensar. A marca também fica mais fácil de reconhecer.',
         ds='É o motivo de existir um design system: as mesmas peças, os mesmos espaçamentos e as mesmas cores em todas as páginas.',
         ask='"Use só as peças do pacote. Se algo que eu pedir não existir, me avise em vez de inventar uma peça nova."'),
    dict(id='toque', base='Lei de Fitts e WCAG 2.2, critério 2.5.5 (tamanho do alvo, 44 px, nível AAA)', group='usar', title='Área de toque',
         what='É o tamanho do espaço que dá para tocar com o dedo em um botão ou link.',
         why='Botão pequeno faz a pessoa errar o toque, se irritar e desistir. No celular, isso pesa ainda mais.',
         ds='Todo botão, link de menu e campo tem pelo menos 44 por 44 pixels, o tamanho recomendado para dedos.',
         ask='"Mantenha os botões no tamanho do design system. Não diminua para caber mais coisa."'),
    dict(id='celular', base='abordagem mobile-first (Luke Wroblewski) e WCAG 1.4.10 (refluxo, sem rolagem lateral)', group='usar', title='Celular primeiro (mobile-first)',
         what='Pensar a página primeiro para a tela pequena e depois expandir para o computador.',
         why='A maioria das visitas a sites de pequenos negócios no Brasil vem do celular. Se a versão do celular é ruim, a maior parte dos clientes vê o site ruim.',
         ds='Todas as peças funcionam de 320 pixels (celular pequeno) até telas grandes, sem rolagem para os lados.',
         ask='"Confira se cada mudança funciona bem no celular antes do computador."'),
    dict(id='teclado', base='WCAG 2.1.1 (teclado) e 2.4.7 e 2.4.13 (foco visível e aparência do foco)', group='usar', title='Teclado e foco visível',
         what='Dar para usar o site todo só com o teclado (tecla Tab para andar, Enter para escolher), com uma marca bem visível mostrando onde você está.',
         why='Muita gente navega assim: quem tem pouca mobilidade nas mãos, quem usa leitor de tela e quem simplesmente prefere. Sem isso, essas pessoas não compram.',
         ds='Todo controle mostra um contorno grosso quando recebe o foco, e menus, abas e janelas funcionam no teclado.',
         ask='"Não remova o contorno de foco e não use div como botão. Ação é <button>, navegação é <a>."'),
    dict(id='alt', base='WCAG 1.1.1 (conteúdo não textual)', group='usar', title='Texto alternativo das imagens',
         what='É uma descrição curta de cada imagem, que o leitor de tela fala em voz alta para quem não enxerga.',
         why='Sem ela, a pessoa cega não sabe o que você vende. O Google também usa essa descrição para entender e mostrar suas fotos.',
         ds='O assistente pede uma descrição para cada foto. Ilustrações só decorativas ficam escondidas do leitor de tela de propósito.',
         ask='"Escreva uma descrição curta e útil para cada foto. Ex.: Pães de fermentação natural na vitrine."'),
    dict(id='formularios', base='heurísticas 5 e 9 de Nielsen (prevenção e recuperação de erros), Lei de Miller e WCAG 3.3 (assistência na entrada)', group='usar', title='Formulários curtos e claros',
         what='Pedir só o necessário, com o nome do campo sempre visível e mensagens que explicam como corrigir.',
         why='Cada campo a mais faz gente desistir. Um pedido abandonado no meio é uma venda perdida.',
         ds='Os campos têm rótulo fixo (não some quando você digita), dizem o que é obrigatório e explicam o erro em português claro.',
         ask='"Deixe só os campos que eu realmente preciso: [liste]. O resto pode sair."'),
    dict(id='velocidade', base='Lei de Doherty (resposta em menos de 0,4 s) e Core Web Vitals do Google', group='usar', title='Velocidade',
         what='O tempo que a página leva para aparecer e responder.',
         why='Página lenta perde visita, principalmente no 4G. O Google também mostra antes os sites mais rápidos.',
         ds='Sem bibliotecas pesadas, fontes leves inclusas no pacote e ilustrações em SVG (arquivos pequenos).',
         ask='"Antes de colocar uma foto, reduza o tamanho dela (largura máxima de 1600 pixels, formato WebP ou JPG)."'),
    dict(id='acao', base='Lei de Hick (menos escolhas, decisão mais rápida)', group='confiar', title='Uma ação principal por tela',
         what='Cada página deixa claro o que você quer que a pessoa faça: pedir, ligar, agendar. Uma ação de destaque; o resto fica mais discreto.',
         why='Quando há cinco botões gritando ao mesmo tempo, a pessoa não escolhe nenhum.',
         ds='Existe um botão de destaque (cor de chamada) para a ação principal e botões secundários para o resto.',
         ask='"A ação principal desta página é [ex.: fazer encomenda pelo WhatsApp]. Use o botão de destaque só nela."'),
    dict(id='feedback', base='heurística 1 de Nielsen (visibilidade do estado do sistema)', group='confiar', title='Retorno (feedback)',
         what='O site sempre responde ao que a pessoa faz: avisa que enviou, que deu erro, que está carregando.',
         why='Sem retorno, a pessoa clica de novo, envia duas vezes ou acha que o site quebrou.',
         ds='Há avisos de sucesso, erro e carregamento prontos, que também são lidos pelo leitor de tela.',
         ask='"Depois de enviar o formulário, mostre um aviso de sucesso dizendo o que acontece em seguida."'),
    dict(id='dark-patterns', base='heurística 3 de Nielsen (controle e liberdade), catálogo de padrões enganosos de Harry Brignull e Código de Defesa do Consumidor', group='confiar', title='Sem truques (dark patterns)',
         what='Truques que empurram a pessoa a fazer o que ela não queria: contagem regressiva falsa, "só restam 2", botão de recusar escondido, caixinha já marcada.',
         why='Funcionam uma vez e destroem a confiança. Além disso, alguns são proibidos pelo Código de Defesa do Consumidor e pela LGPD.',
         ds='O botão de recusar tem o mesmo peso do de aceitar, nenhuma caixa vem marcada para você e não há peças de pressão.',
         ask='"Não use urgência falsa, estoque falso nem caixas pré-marcadas."'),
    dict(id='prova', base='princípio da prova social (Robert Cialdini), usado sem invenção, e Código de Defesa do Consumidor (art. 37, publicidade enganosa)', group='confiar', title='Prova social honesta',
         what='Mostrar que outras pessoas confiam em você: avaliações, fotos reais, clientes atendidos.',
         why='Ajuda a decidir, mas só se for verdade. Depoimento inventado é descoberto e vira o contrário.',
         ds='Os modelos não trazem depoimentos falsos nem selos inventados. Você coloca os seus quando tiver.',
         ask='"Use só depoimentos que eu te passar, com o nome que a pessoa autorizou."'),
]


def to_markdown():
    out = ['# Conceitos de UX em linguagem simples', '',
           'UX (experiência do usuário) é o cuidado para que as pessoas consigam usar o seu site sem esforço. '
           'Este guia explica os conceitos que mais pesam no resultado de um site pequeno, por que importam para o seu negócio, '
           'o que este design system já faz por você e como pedir ajustes à sua IA.', '']
    for gid, gname in GROUPS:
        out += ['## ' + gname, '']
        for c in [c for c in CONCEPTS if c['group'] == gid]:
            out += ['### ' + c['title'], '', c['what'], '', '**Por que importa:** ' + c['why'], '',
                    '**O que o design system já faz:** ' + c['ds'], '', '**Como pedir para a IA:** ' + c['ask'], '', '*Base: ' + c['base'] + '.*', '']
    out += ['---', 'Guia sob licença CC BY 4.0. Pode compartilhar e adaptar citando a fonte.', '']
    return '\n'.join(out)
