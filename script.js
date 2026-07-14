//Criação de uma timeline do GSAP com animações sincronizadas com scroll

var tl = gsap.timeline({
    scrollTrigger: {
        trigger:'.two',
        start: '0% 95%',
        end: '70% 50%', 
        scrub: true,
        markers: false, //DEPURAÇÃO
    },
});

tl.to(
    '#fanta',
    {
        top: '120%', // MOVE O ELEMENTO COM O ID FANTA PARA A 120% DO TOPO      //140% TLVZ? PARA DESCER MAIS//
        left: '0%', // MOVE O ELEMENTO PARA A POSIÇÃO 0% DA ESQUERDA
    },
    'orange'
); // NOMEANDO ESTE TRECHO DE ANIMAÇÃO COMO 'orange' PARA SINCRONIZAÇÃO

tl.to(
    '#laranja-cortada',
    {
        top: '160%', // MOVE O ELEMENTO COM O ID ORANGE-CUT  PARA A 160% DO TOPO
        left: '23%', // MOVE O ELEMENTO PARA A POSIÇÃO 23% DA ESQUERDA
    },
    'orange'
); // SINCRONIZADO COM A ANIMAÇÃO NOMEADA 'orange'  

tl.to(
    '#laranja',
    {
        width: '15%', //REDUZ A LARGURA DO ELEMENTO COM ID "orange" PARA  15%
        top: '160%', // MOVE O ELEMENTO PARA A 160% DO TOPO
        right: '10%', // MOVE O ELEMENTO PARA 10% DA DIREITA
    },
    'orange'
); // SINCRONIZADO COM A ANIMAÇÃO NOMEADA 'orange'  

tl.to(
    '#folha',
    {
        top: '110%', //MOVE O ELEMENTO COM ID 'leaf' PARA A 110% DO TOPO
        rotate: '530deg', // ROTACIONA O ELEMENTO EM 530 GRAUS
        left: '70%', // MOVE O ELEMENTO PARA 70% DA ESQUERDA    
    },
    'orange'
); // SINCRONIZADO COM A ANIMAÇÃO NOMEADA 'orange'  

tl.to(
    '#folha2',
    {
        top: '110%', //MOVE O ELEMENTO COM ID 'leaf' PARA A 110% DO TOPO
        rotate: '530deg', // ROTACIONA O ELEMENTO EM 530 GRAUS
        left: '0%', // MOVE O ELEMENTO PARA 0% DA ESQUERDA    
    },
    'orange'
); // SINCRONIZADO COM A ANIMAÇÃO NOMEADA 'orange'  

// CRIANDO OUTRA TIMELINE

var tl2 = gsap.timeline({
    scrollTrigger: {
        trigger:'.three',
        start: '0% 95%',
        end: '20% 50%', //FIM DA ANIMAÇÃO (TOPO DA TELA ATINGE 50% DA ALTURA QUANDO ESTIVER 20% DA SESSÃO .three)
        scrub: true,
        markers: false, //DEPURAÇÃO
    },
});

// DEFININDO A ANIMAÇÃO DOS ELEMENTOS COM A TIMELINE 'tl2'
tl2.from(
    '.lemon1',
    {
        rotate: '-90deg', // INICIA O ELEMENTO COM CLASSE 'lemon1' ROTACIONADO
        left: '-100%', //INICIA O ELEMENTO FORA DA TELA, À ESQUERDA (-100%)
        top: '110%', //INICIA O ELEMENTO LIGEIRAMENTE ABAIXO DA TELA (110% DO TOPO)
    },
    'ca'
); //NOMEANDO ESTE TRECHO DE ANIMAÇÃO COMO 'ca' PARA SINCRONIZAÇÃO

tl2.from(
    '#cocacola',
    {
        rotate: '-90deg', // INICIA O ELEMENTO COM CLASSE 'cocacola' ROTACIONADO
        top: '110%', //INICIA O ELEMENTO LIGEIRAMENTE ABAIXO DA TELA (110% DO TOPO)
        left: '-100%', //INICIA O ELEMENTO FORA DA TELA, À ESQUERDA (-100%)        
    },
    'ca'
); //SINCRONIZADO COM A ANIMAÇÃO NOMEADA 'ca'

tl2.from(
    '.lemon2',
    {
        rotate: '90deg', // INICIA O ELEMENTO COM CLASSE 'lemon2' ROTACIONADO
        left: '100%', //INICIA O ELEMENTO FORA DA TELA, À ESQUERDA (100%)
        top: '110%', //INICIA O ELEMENTO LIGEIRAMENTE ABAIXO DA TELA (110% DO TOPO)
    },
    'ca'

); //NOMEANDO ESTE TRECHO DE ANIMAÇÃO COMO 'ca' 
tl2.from(
    '#pepsi',
    {
        rotate: '90deg', // INICIA O ELEMENTO COM CLASSE 'pepsi' ROTACIONADO
        left: '100%', //INICIA O ELEMENTO FORA DA TELA, À ESQUERDA (100%)
        top: '110%', //INICIA O ELEMENTO LIGEIRAMENTE ABAIXO DA TELA (110% DO TOPO)
    },
    'ca'
); //NOMEANDO ESTE TRECHO DE ANIMAÇÃO COMO 'ca' 

tl2.to(
    '#laranja-cortada',
    {
        width: '18%', // AUMENTA A LARGURA DE ELEMENTO COM ID 'laranja-cortada' PARA 18%
        left: '42%', //MOVE O ELEMENTO PARA 42% DA ESQUERDA
        top: '204%', //MOVE O ELEMENTO PARA 204% DO TOPO
    },
    'ca'
); // SINCRONIZADO COM A ANIMAÇÃO NOMEADA 'ca' 

tl2.to(
    '#fanta',
    {
        width: '35%', // AUMENTA A LARGURA DE ELEMENTO COM ID 'fanta' PARA 35%
        left: '33%', //MOVE O ELEMENTO PARA 33% DA ESQUERDA
        top: '210%', //MOVE O ELEMENTO PARA 210% DO TOPO
    },
    'ca'
); // SINCRONIZADO COM A ANIMAÇÃO NOMEADA 'ca' 

