# O catálogo de lançamentos que planejei para a INPLANTA

[Meu exemplo de código](catalogo.cjs) · [Minha automação comercial](../README.md) · [Meu perfil](https://github.com/CleitonSaturninoDosSantos)

Quando uma pessoa escolhe um apartamento e toca em “Falar com um corretor”, quero que o corretor saiba qual foi o imóvel escolhido. Usei esse ponto de contato como referência para definir o MVP do site da **INPLANTA Imóveis**, voltado a lançamentos em Belo Horizonte.

## O que defini para o comprador e para a equipe

Para o comprador, priorizei um catálogo de imóveis próprios, filtros por características, página de detalhes, favoritos e contato pelo WhatsApp Business. Para os corretores da imobiliária, incluí o cadastro e a edição dos empreendimentos em um painel.

Trabalhei em duas etapas com apoio de ferramentas de desenvolvimento.

| Etapa | O que preparei | Até onde avancei |
| --- | --- | --- |
| Protótipo 0.1 | Explorei a jornada da busca ao contato com HTML, CSS e JavaScript. Usei armazenamento local do navegador para exercitar favoritos e edições. | Mantive o painel e os dados no protótipo local. |
| Base 0.2 | Estruturei a evolução para Next.js, React e TypeScript, com Prisma, PostgreSQL e validação com Zod. | Deixei a autenticação, a conexão efetiva com o banco, o build e os testes de ponta a ponta para validação. |

## O que consigo demonstrar aqui

Para o GitHub, reproduzi a regra de seleção em um [exemplo independente](catalogo.cjs), com quatro imóveis fictícios. Na pasta deste estudo, executo o arquivo com Node.js 20 ou superior.

~~~sh
node catalogo.cjs
~~~

Procuro dois quartos no Centro por até R$ 580 mil. A unidade A está no limite do preço e pode aparecer. A unidade C é mais barata, mas está fora de publicação. Mesmo que eu selecione A duas vezes, mantenho um favorito e preservo o identificador no texto de interesse.

Confiro também o limite de preço, a troca do número de quartos e a tentativa de abrir um imóvel indisponível. Gero a mensagem em memória, sem abrir o WhatsApp.

Publiquei apenas esse recorte do catálogo. O site completo e o painel original ficam fora desta pasta. A [central de leads](../README.md) que configurei para os anúncios tem entradas próprias via planilha e formulário. Ainda não validei a conexão do site com essa central.
