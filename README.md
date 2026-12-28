# INPLANTA AI SDR

**Arquitetura proposta · Automação comercial imobiliária**

[Cleiton Saturnino dos Santos](https://github.com/CleitonSaturninoDosSantos) · [Simulação interativa](https://cleitonsaturninodossantos.github.io/#inplanta) · [English](#english)

## Como passar um contato ao corretor sem fazer o cliente repetir a conversa?

A equipe comercial da Inplanta Imóveis recebe contatos de campanhas e formulários. O corretor precisa saber de onde veio cada contato, o que o comprador procura e quando ele pediu atendimento humano.

### Minha contribuição

Desenhei a integração entre Meta Lead Ads, Tally, Google Sheets e Airtable. Estruturei a proposta de qualificação via WhatsApp Cloud API com Activepieces e defini os pontos de transferência para a equipe comercial. Este estudo documenta o desenho da solução. A operação completa em produção não está demonstrada aqui.

### Como a solução funciona

```mermaid
flowchart TD
 A[Meta Lead Ads] --> C[Activepieces]
 B[Tally] --> D[Google Sheets] --> C
 C --> E[(Airtable)]
 C <--> F[WhatsApp Cloud API]
 F --> G{Solicitou corretor?}
 G -->|Sim| H[Encaminhar com contexto]
 G -->|Não| I[Identificar preferência]
 I --> E
```

A proposta registra a origem e reúne preferências como bairro e número de quartos. O agente pode perguntar o que falta, oferecer opções quando a resposta for ambígua ou transferir a conversa. O pedido de falar com uma pessoa tem prioridade sobre a coleta de informações.

### Como eu validaria

Eu testaria uma resposta incompleta, uma mensagem ambígua e um pedido explícito de atendimento. No último caso, o corretor deve receber o histórico disponível e a automação deve interromper as perguntas. O exemplo não envia mensagens reais.

[Explorar três cenários com dados simulados](https://cleitonsaturninodossantos.github.io/#inplanta) · [Código da demonstração](https://github.com/CleitonSaturninoDosSantos/cleitonsaturninodossantos.github.io/blob/main/index.html)

## English

**Real estate lead qualification · Solution design**

I mapped how campaign and form leads could reach a sales team through Activepieces, Airtable and WhatsApp. The proposed assistant collects preferences and hands off to a person on request. The demo contains no customer data or production integrations.

[Try the interactive example](https://cleitonsaturninodossantos.github.io/?lang=en#inplanta) · [All five projects](https://github.com/CleitonSaturninoDosSantos) · [LinkedIn](https://www.linkedin.com/in/cleitonsaturnino/)
