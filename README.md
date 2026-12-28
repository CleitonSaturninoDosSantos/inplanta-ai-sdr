# INPLANTA AI SDR

**Arquitetura proposta · Automação comercial imobiliária**

[Cleiton Saturnino dos Santos](https://github.com/CleitonSaturninoDosSantos) · [Simulação interativa](https://cleitonsaturninodossantos.github.io/#inplanta) · [English](#english)

## Como passar um contato ao corretor sem fazer o cliente repetir a conversa?

Desenhei o INPLANTA AI SDR para ajudar a equipe da Inplanta Imóveis a retomar, pelo WhatsApp, conversas iniciadas em campanhas e formulários. Meu objetivo era que o corretor recebesse as preferências que o comprador já havia informado.

### Minha contribuição

Mapeei a entrada de contatos pelo Meta Lead Ads e pelo Tally e desenhei a integração com Google Sheets, Activepieces e Airtable. Para o atendimento, propus usar a WhatsApp Cloud API. Aqui apresento a arquitetura e as regras de conversa que defini. A demonstração usa dados fictícios e não envia mensagens reais.

### Como planejei a passagem para o corretor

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

Na proposta, registro a origem do contato e aproveito as informações disponíveis antes de escolher a próxima pergunta. Se o comprador já informou que procura dois quartos, por exemplo, pergunto pelo bairro. Se pedir um corretor, dou prioridade à transferência.

### Como eu validaria

Eu testaria três situações. Com uma resposta incompleta, verificaria se o agente pergunta apenas o que falta. Com uma resposta ambígua, conferiria se oferece opções. Quando o comprador pede atendimento humano, verificaria se as perguntas automáticas param e se o corretor recebe o contexto disponível.

[Explorar três cenários com dados simulados](https://cleitonsaturninodossantos.github.io/#inplanta) · [Código da demonstração](https://github.com/CleitonSaturninoDosSantos/cleitonsaturninodossantos.github.io/blob/main/index.html)

## English

**Real estate lead qualification · Solution design**

I designed a lead qualification flow for Inplanta Imóveis. I mapped how form responses could reach a real estate agent through Activepieces, Airtable and WhatsApp. My proposed handoff lets buyers speak to a person before completing the questionnaire. I use simulated conversations in this demo.

[Try the interactive example](https://cleitonsaturninodossantos.github.io/?lang=en#inplanta) · [All five projects](https://github.com/CleitonSaturninoDosSantos) · [LinkedIn](https://www.linkedin.com/in/cleitonsaturnino/)
