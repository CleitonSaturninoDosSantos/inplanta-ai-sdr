[![INPLANTA AI SDR · Cleiton Saturnino](capa.svg)](https://cleitonsaturninodossantos.github.io/#inplanta)

# Como centralizei os contatos da INPLANTA Imóveis


[Exemplo em JavaScript](exemplos/central.cjs) · [Simulação do atendimento](https://cleitonsaturninodossantos.github.io/#inplanta) · [Meu perfil](https://github.com/CleitonSaturninoDosSantos) · [English](#english)

Na **INPLANTA Imóveis**, em Belo Horizonte, eu precisava fazer os contatos dos anúncios chegarem à equipe comercial com as informações que os compradores já tinham fornecido. Alguns preenchiam o formulário dentro do Meta Ads. Outros seguiam para o Tally.

Configurei e publiquei os fluxos de captação no **Activepieces** e usei o **Airtable** como base comum. O assistente de qualificação pelo WhatsApp é a etapa que ainda estou desenvolvendo.

## Como fiz os dois caminhos chegarem à mesma base

1. **Formulário nativo do Meta Ads.** Usei a chegada de uma linha no Google Sheets como gatilho. Organizei a leitura das colunas e separei entradas de teste e registros incompletos para conferência.
2. **Anúncio com link para o Tally.** Recebi as respostas por webhook. Tratei os dados em JavaScript e converti os campos em um objeto JSON com o formato esperado pela central.
3. **Central de leads.** Mapeei nome, telefone, e-mail, preferência de localização, quartos e faixa de investimento. Usei a busca por e-mail para decidir se precisava criar ou atualizar um registro no Airtable.
4. **Comunicação.** Configurei o aviso à equipe comercial, as boas-vindas ao interessado e o registro dos envios de e-mail no CRM. Usei o Gmail nessa etapa.

~~~mermaid
flowchart TD
 A[Meta Ads] --> B[Formulário nativo]
 A --> C[Tally]
 B --> D[Nova linha no Google Sheets]
 C --> E[Webhook]
 D --> F[Central no Activepieces]
 E --> F
 F --> G{Já encontrei o e-mail?}
 G -->|Sim| H[Atualizo no Airtable]
 G -->|Não| I[Crio no Airtable]
 H --> J[Confiro o registro e as notificações]
 I --> J
~~~

## Como verifico se funcionou

Nos testes de captação, acompanhei o cadastro na base e as notificações. Se a equipe me disser que um aviso não chegou, primeiro procuro o contato no Airtable. Depois confiro a execução no Activepieces e o retorno do envio de e-mail. Encontrar o cadastro resolve só a primeira parte da investigação.

Para explicar a regra sem expor a operação, preparei um [exemplo local](exemplos/central.cjs). Na raiz do repositório, uso Node.js 20 ou superior.

~~~sh
node exemplos/central.cjs
~~~

No exemplo, o mesmo e-mail aparece na planilha e no formulário, com diferenças de espaços e maiúsculas. A preferência muda de dois para três quartos. Termino com **um contato, duas origens e a preferência atualizada**. Encaminho uma entrada sem e-mail para revisão. Na operação, ainda preciso conferir casos de e-mail compartilhado ou digitado com erro.

### Conferência local de 31/12/2026

Comparei a inclusão de uma ficha por entrada com a atualização por e-mail normalizado. Usei o mesmo lote fictício nas duas contagens, em uma única execução.

| Entradas acumuladas | Fichas se eu apenas inserisse | Fichas no exemplo | Origens na ficha | Quartos |
| --- | ---: | ---: | --- | ---: |
| Planilha | 1 | 1 | Planilha | 2 |
| Planilha + formulário | 2 | 1 | Planilha e formulário | 3 |
| Reenvio do formulário | 3 | 1 | Planilha e formulário | 3 |

O teste também confere se uma entrada inválida preserva a ficha. Essa comparação descreve o comportamento do exemplo local. Para medir o resultado na operação, seria preciso conferir cadastros e históricos autorizados em períodos equivalentes.

## O que estou desenhando para o WhatsApp

No rascunho do AI SDR, usei a WhatsApp Cloud API como canal previsto. Planejei a busca por telefone e a conferência do identificador da mensagem para evitar repetições. Se a pessoa já disse “dois quartos”, prefiro perguntar o bairro. Se ela pedir um corretor, quero interromper as perguntas e transferir o contexto.

Na [simulação do atendimento](https://cleitonsaturninodossantos.github.io/#inplanta), uso conversas fictícias. Mantive os dados dos compradores, os links privados de webhook e os fluxos de produção fora do GitHub. O exemplo em JavaScript roda em memória e não envia e-mails nem mensagens.

[Arquitetura dos fluxos](docs/architecture.md) · [Plano de validação](docs/validation-plan.md) · [Código da simulação](https://github.com/CleitonSaturninoDosSantos/cleitonsaturninodossantos.github.io/blob/main/index.html) · [LinkedIn](https://www.linkedin.com/in/cleitonsaturnino/)

## English

I configured two intake paths for INPLANTA Imóveis in Belo Horizonte. I used Activepieces to bring Meta lead forms via Google Sheets and Tally submissions via webhook into the same Airtable base. I also configured email notifications. I am still designing the WhatsApp qualification assistant. My [interactive example](https://cleitonsaturninodossantos.github.io/?lang=en#inplanta) uses fictional messages.

---

[← CRM de Carreira](https://github.com/CleitonSaturninoDosSantos/career-crm-automation) · [Meu perfil](https://github.com/CleitonSaturninoDosSantos) · [CRM Kadmus SaaS →](https://github.com/CleitonSaturninoDosSantos/kadmus-crm-saas)
