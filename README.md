# Calculadora de Anos de Cachorro

É uma calculadora bem direta: você digita a idade humana do seu cachorro, clica em calcular e ela te devolve a idade dele em "anos caninos", multiplicando por 7. Simples assim, com uma interface leve e um resultado que aparece na hora, sem recarregar a página.

Esse projeto foi minha primeira vez organizando um fluxo de build de verdade. Em vez de escrever CSS puro, usei LESS para poder trabalhar com variáveis (cor principal, cor do hover, cor do texto, gradiente de fundo) e configurei o Grunt para compilar tudo isso automaticamente de `src/less` para `dist/css`. Foi legal entender por que faz sentido separar o código fonte do código que realmente vai pro navegador, e como uma ferramenta de automação de tarefas economiza trabalho manual repetitivo. No JavaScript, o problema em si é simples — pegar o valor do input, validar se não está vazio ou negativo, fazer a conta e jogar o resultado no DOM — mas deu pra fixar bem essa lógica básica de manipulação do DOM.

Tecnologias e ferramentas: HTML, CSS via LESS, JavaScript, Grunt (grunt-contrib-less, grunt-contrib-uglify, grunt-contrib-watch) e npm para gerenciar as dependências do projeto.
