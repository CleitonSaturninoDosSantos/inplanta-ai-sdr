# Arquitetura — INPLANTA AI SDR

**Status:** captação e centralização de leads descritas como publicadas no Activepieces; atendimento pelo WhatsApp em desenvolvimento. O repositório não contém exportação dos fluxos privados, credenciais ou dados reais de interessados.

## Objetivo

Receber leads originados em campanhas Meta Ads por dois caminhos diferentes, normalizar os campos e centralizar o contato no Airtable para que a equipe comercial tenha um registro consistente.

## Fluxos de entrada

~~~mermaid
flowchart TD
    ADS[Campanhas Meta Ads] --> NATIVE[Formulário nativo Meta]
    ADS --> TALLY[Formulário Tally]
    NATIVE --> SHEETS[Google Sheets]
    SHEETS --> TRIGGER[Activepieces · nova linha]
    TALLY --> WEBHOOK[Activepieces · webhook]
    TRIGGER --> NORMALIZE[Validação e normalização]
    WEBHOOK --> NORMALIZE
    NORMALIZE --> LOOKUP{E-mail já cadastrado?}
    LOOKUP -->|Sim| UPDATE[Atualizar lead no Airtable]
    LOOKUP -->|Não| CREATE[Criar lead no Airtable]
    UPDATE --> NOTIFY[Notificar equipe e interessado]
    CREATE --> NOTIFY
    NOTIFY --> AUDIT[Registrar resultado dos envios]
~~~

## Responsabilidade por componente

| Componente | Papel no fluxo descrito |
| --- | --- |
| Meta Ads | Origem das campanhas e dos formulários nativos. |
| Google Sheets | Receber novas linhas dos formulários nativos e iniciar o fluxo correspondente. |
| Tally | Formulário externo usado em anúncios que direcionam o interessado para outra página. |
| Activepieces | Receber gatilhos, normalizar campos, consultar o CRM e orquestrar ações. |
| Airtable | Centralizar o cadastro e o histórico do lead. |
| E-mail | Notificar a equipe comercial e enviar a mensagem de boas-vindas descrita no projeto. |

Segundo a descrição do projeto, a busca atual de duplicidade usa e-mail. O comportamento de fallback para telefone pertence ao desenho futuro do WhatsApp e não deve ser tratado como recurso já publicado.

## Contrato de dados sugerido

O exemplo abaixo é fictício e ilustra um formato canônico para discussão. Não é um payload exportado de uma execução real.

~~~json
{
  "name": "Lead de demonstração",
  "email": "lead.demo@example.com",
  "phone": "+5500000000000",
  "source": "tally",
  "campaign": "campanha-demo",
  "submitted_at": "2026-12-28T12:00:00Z"
}
~~~

Regras recomendadas para o contrato:

- Normalizar e validar e-mail e telefone antes da busca.
- Preservar a origem e a campanha sem sobrescrever o histórico anterior.
- Tratar e-mail ausente como exceção, sem criar correspondências frágeis.
- Tornar notificações idempotentes ou registrar tentativas para evitar mensagens repetidas.
- Registrar separadamente a gravação do lead e a entrega de cada notificação.

## Atendimento WhatsApp — escopo futuro

A proposta para a WhatsApp Cloud API inclui localizar o lead por telefone, reconhecer mensagens repetidas, manter contexto da conversa, aproveitar respostas anteriores e transferir para um corretor quando o interessado pedir atendimento humano. Esse caminho permanece em desenvolvimento e não faz parte do fluxo de captação descrito como publicado.

~~~mermaid
flowchart TD
    MSG[Mensagem recebida] --> PHONE[Normalizar telefone]
    PHONE --> FIND[Localizar lead]
    FIND --> DEDUP[Verificar ID da mensagem]
    DEDUP --> INTENT[Interpretar intenção e contexto]
    INTENT --> HUMAN{Pediu corretor?}
    HUMAN -->|Sim| HANDOFF[Pausar automação e transferir contexto]
    HUMAN -->|Não| NEXT[Enviar próxima pergunta]
~~~

## Segurança e privacidade

- Nunca versionar tokens Meta, credenciais Activepieces, Airtable PATs, links privados de webhook ou dados reais de leads.
- Usar cofre de segredos da plataforma e limitar permissões dos conectores.
- Definir base legal, aviso de privacidade, retenção e processo de exclusão antes de ampliar o tratamento de dados.
- Restringir acesso à base Airtable à equipe que precisa operar os leads.
- Não enviar dados pessoais completos em logs ou notificações desnecessárias.

## Limitações e pontos de auditoria

A documentação pública não inclui os exports do Activepieces. Portanto, não permite confirmar o mapeamento real dos campos, os retries, a configuração de idempotência, as permissões dos conectores ou a entrega de e-mails. Esses itens precisam ser revisados na plataforma sem publicar segredos.
