# Plano de validação — INPLANTA AI SDR

**Status:** critérios para validar os fluxos. A documentação não afirma que estes testes tenham sido executados.

## Captação e central de leads

| ID | Cenário | Resultado esperado | Status da evidência pública |
| --- | --- | --- | --- |
| SDR-01 | Lead válido chega pelo formulário nativo Meta → Sheets. | Activepieces recebe a nova linha e normaliza os campos. | Fluxo descrito; export não publicado |
| SDR-02 | Lead válido chega pelo Tally → webhook. | Mesmo contrato canônico da entrada Meta. | Fluxo descrito; export não publicado |
| SDR-03 | E-mail já existe no Airtable. | Atualizar o registro correspondente sem duplicar o lead. | Regra descrita no README |
| SDR-04 | E-mail não existe. | Criar um novo registro. | Regra descrita no README |
| SDR-05 | Campo obrigatório ausente ou inválido. | Encaminhar para tratamento de exceção; não gravar silenciosamente dados incompletos. | Precisa de evidência do fluxo |
| SDR-06 | Falha temporária do Airtable. | Retry controlado ou fila de exceção, sem duplicar registros. | Requer implementação/verificação |
| SDR-07 | Falha de e-mail após gravação do lead. | Lead permanece salvo; estado da notificação é registrado separadamente. | Requer implementação/verificação |

## WhatsApp — testes futuros

| ID | Cenário | Resultado esperado |
| --- | --- | --- |
| WA-01 | Mensagem recebida de telefone conhecido. | Recuperar contexto do lead correto. |
| WA-02 | Mensagem repetida com o mesmo ID. | Não repetir a ação ou resposta. |
| WA-03 | Interessado informa preferência já conhecida. | Reutilizar a informação e perguntar somente o dado faltante. |
| WA-04 | Interessado pede um corretor. | Pausar automação e transferir contexto ao humano. |
| WA-05 | Telefone não corresponde a um lead. | Iniciar fluxo de identificação sem associar registros por aproximação insegura. |

## Testes de segurança e privacidade

- Verificar que tokens e URLs privadas não aparecem nos exports compartilhados.
- Confirmar que cada conector usa somente as permissões necessárias.
- Verificar que logs e e-mails não expõem campos pessoais desnecessários.
- Confirmar que o processo de exclusão/retention está definido antes de produção ampliada.

## Evidências necessárias para fechar a auditoria

1. Export sanitizado de cada fluxo publicado no Activepieces.
2. Mapeamento de campos do Meta Ads, Sheets e Tally para Airtable.
3. Evidência de execução de criação e atualização de lead com dados fictícios.
4. Histórico de retries e notificações, com identificadores e dados pessoais removidos.
5. Para WhatsApp, fluxo publicado, testes de idempotência e demonstração de transferência ao corretor.

O repositório público permanece intencionalmente livre de credenciais, bases reais e contatos de interessados.
