# INPLANTA AI SDR

**Arquitetura proposta · Automação comercial imobiliária**

[Cleiton Saturnino dos Santos](https://github.com/CleitonSaturninoDosSantos) · [Simulação interativa](https://cleitonsaturninodossantos.github.io/#inplanta) · [English](#english)

## Como faço o contato chegar ao corretor com as informações certas?

Na operação da Inplanta Imóveis em Belo Horizonte, trabalhei com duas entradas de interessados em imóveis. Uma pessoa podia preencher o formulário de um anúncio no Meta Ads ou enviar as informações pelo Tally. Meu desafio era fazer os dois caminhos chegarem ao CRM de uma forma que a equipe comercial pudesse usar.

Dividi o projeto em duas partes. **A captação e a central de leads estão publicadas no Activepieces. O atendimento pelo WhatsApp está em desenvolvimento.**

### O que configurei para a captação

- **Meta Ads e Google Sheets.** Usei a chegada de uma nova linha na planilha como gatilho. Organizei a leitura dos campos e defini uma etapa para separar registros de teste ou incompletos antes do encaminhamento.
- **Tally e webhook.** Configurei um fluxo para receber os dados do formulário diretamente por webhook. Preparei os campos para que a central pudesse trabalhar com o mesmo formato usado na entrada do Meta.
- **Activepieces e Airtable.** Estruturei um fluxo central para validar os dados, procurar o e-mail na base de leads e decidir entre atualizar um contato existente ou criar um novo registro. Incluí a notificação da equipe, as boas-vindas ao interessado e o registro desses envios no CRM.

### Como conectei os canais

```mermaid
flowchart TD
 A[Meta Ads] --> B[Google Sheets]
 B --> C[Entrada Meta no Activepieces]
 D[Tally] --> E[Webhook no Activepieces]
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

I worked on lead intake for Inplanta Imóveis in Belo Horizonte. I set up published Activepieces flows for Meta Ads via Google Sheets, Tally via webhook and a shared Airtable workflow. The WhatsApp assistant is a separate draft. I use simulated conversations to illustrate qualification and handoff decisions.

[Try the interactive example](https://cleitonsaturninodossantos.github.io/?lang=en#inplanta) · [All five projects](https://github.com/CleitonSaturninoDosSantos) · [LinkedIn](https://www.linkedin.com/in/cleitonsaturnino/)
