# Prompt para Recriar o Projeto Lambda Node.js Timezone Test

Use este prompt para recriar completamente o projeto de testes de timezone em AWS Lambda com Node.js:

---

**Crie um projeto AWS Lambda em Node.js que demonstre manipulação de fusos horários com os seguintes requisitos:**

## Estrutura do Projeto
- Crie um projeto Node.js com package.json configurado para ES modules
- Use a biblioteca Luxon para manipulação avançada de datas
- Configure o timezone padrão para America/Sao_Paulo

## Funcionalidades Principais
Implemente exemplos que demonstrem:

1. **Conversões básicas de data:**
   - UTC para UTC (entrada: "2025-09-21T00:00:00.000Z")
   - America/Sao_Paulo para UTC (entrada: "2025-09-20T21:00:00.000-03:00")

2. **Conversões para timezone local:**
   - UTC para America/Sao_Paulo (apenas data usando toLocaleDateString('sv-SE'))
   - America/Sao_Paulo para America/Sao_Paulo (apenas data)

3. **Manipulação de horários:**
   - Alterar horário (22:30) em data UTC
   - Alterar horário (22:30) em data com timezone
   - Mostrar diferença entre parse apenas com data vs data+horário

4. **Trabalho com data atual:**
   - Métodos toISOString(), toString(), getHours(), getMinutes()

5. **Cálculo de diferenças entre datas:**
   - Implementar função que calcula diferença em dias
   - Usar Luxon para o mesmo cálculo
   - Comparar data atual com data 4 anos no futuro

## Estrutura de Arquivos
- `package.json` - Configuração do projeto com Luxon como dependência
- `index.mjs` - Função Lambda principal com todos os exemplos
- `README.md` - Documentação completa com exemplos e resultados esperados

## Requisitos Técnicos
- Use ES modules (import/export)
- Configure process.env.TZ = 'America/Sao_Paulo'
- Função Lambda deve retornar statusCode 200 com mensagem de sucesso
- Todos os exemplos devem estar comentados com resultados esperados

## Documentação
Crie um README.md detalhado que inclua:
- Instruções de instalação
- Todos os exemplos de código com resultados esperados
- Principais aprendizados sobre timezone
- Boas práticas para manipulação de datas
- Estrutura da função Lambda

**O projeto deve ser funcional e pronto para deploy em AWS Lambda.**