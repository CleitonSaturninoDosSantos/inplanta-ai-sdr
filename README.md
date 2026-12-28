# INPLANTA AI SDR

**Automação comercial imobiliária · Captação ativa e assistente em desenvolvimento**

[Cleiton Saturnino dos Santos](https://github.com/CleitonSaturninoDosSantos) · [Simulação interativa](https://cleitonsaturninodossantos.github.io/#inplanta) · [English](#english)

## Como faço o contato chegar ao corretor com as informações certas?

Na operação da Inplanta Imóveis em Belo Horizonte, **todos os leads desse fluxo vêm de campanhas no Meta Ads**. Configurei dois caminhos para que os contatos chegassem à mesma base no Airtable. O caminho depende de onde o interessado preenche o formulário.

Dividi o projeto em duas partes. **A captação e a central de leads estão publicadas no Activepieces. O atendimento pelo WhatsApp está em desenvolvimento.**

### O que configurei para a captação

- **Formulário nativo do Meta Ads → Google Sheets.** Quando o interessado preenche o formulário no próprio anúncio, os dados chegam à planilha. Usei a chegada de uma nova linha na planilha como gatilho. Organizei a leitura dos campos e defini uma etapa para separar registros de teste ou incompletos antes do encaminhamento.
- **Anúncio no Meta Ads → formulário do Tally.** Nesse caminho, o anúncio direciona o interessado ao Tally. Configurei um fluxo para receber os dados do formulário diretamente por webhook. Preparei os campos para que a central pudesse trabalhar com o mesmo formato usado na entrada pelo Google Sheets.
- **Activepieces e Airtable.** Estruturei um fluxo central para validar os dados, procurar o e-mail na base de leads e decidir entre atualizar um contato existente ou criar um novo registro. Incluí a notificação da equipe, as boas-vindas ao interessado e o registro desses envios no CRM.

### Como reuni os leads das campanhas no mesmo CRM

```mermaid
flowchart TD
 A[Campanhas no Meta Ads] --> N[Formulário nativo do Meta Ads]
 A --> D[Formulário do Tally]
 N --> B[Google Sheets]
 B --> C[Activepieces detecta nova linha]
 D --> E[Webhook no Activepieces]
 C --> F[Central de leads]
 E --> F
 F --> G{E-mail cadastrado?}
 G -->|Sim| H[Atualizar no Airtable]
 G -->|Não| I[Criar no Airtable]
 I --> J[Aviso comercial e boas-vindas]
 J --> K[Registrar os envios]
```

Com esse desenho, consigo analisar separadamente a entrada do formulário, a gravação no CRM e o envio de e-mails. Se um corretor disser que não recebeu o aviso, por exemplo, eu começaria conferindo se o contato foi gravado e se há registro da notificação.

### O que ainda estou desenvolvendo no AI SDR

Para a WhatsApp Cloud API, desenhei uma abordagem diferente. Uma pessoa pode iniciar a conversa sem informar o e-mail. Por isso, no rascunho do Activepieces, incluí a busca por telefone, o tratamento de mensagens repetidas e regras para escolher a próxima pergunta.

Se o comprador já informou que procura dois quartos, quero aproveitar essa resposta e perguntar pelo bairro. Se pedir um corretor, quero interromper as perguntas automáticas e transferir o contexto disponível.

A demonstração abaixo usa conversas fictícias. Ela permite explorar as decisões de atendimento sem enviar mensagens. Mantive os dados dos interessados e as configurações privadas fora deste repositório.

[Explorar três cenários com dados simulados](https://cleitonsaturninodossantos.github.io/#inplanta) · [Código da demonstração](https://github.com/CleitonSaturninoDosSantos/cleitonsaturninodossantos.github.io/blob/main/index.html)

## English

**Real estate lead qualification · Solution design**

All leads in this workflow come from Meta Ads campaigns for Inplanta Imóveis in Belo Horizonte. I configured two intake paths in Activepieces. Native Meta lead forms feed Google Sheets, where each new row triggers the workflow. Other ads direct buyers to a Tally form that sends responses via webhook. Both paths feed the same Airtable CRM. The WhatsApp assistant is still in development.

[Try the interactive example](https://cleitonsaturninodossantos.github.io/?lang=en#inplanta) · [All five projects](https://github.com/CleitonSaturninoDosSantos) · [LinkedIn](https://www.linkedin.com/in/cleitonsaturnino/)

## Documentação técnica

- [Arquitetura dos fluxos](docs/architecture.md) — entradas Meta Ads e Tally, normalização, Airtable e escopo futuro do WhatsApp.
- [Plano de validação](docs/validation-plan.md) — cenários de captação, deduplicação, notificações, segurança e handoff humano.

**Maturidade:** captação e centralização descritas como publicadas no Activepieces; WhatsApp ainda em desenvolvimento. Exports privados não são publicados.
