# Lambda Node.js Timezone Test

Este projeto demonstra como trabalhar com fusos horários em funções AWS Lambda usando Node.js, incluindo conversões entre UTC e America/Sao_Paulo, manipulação de datas e uso da biblioteca Luxon.

## Configuração

O projeto utiliza a biblioteca Luxon para manipulação avançada de datas e fusos horários:

```bash
npm install luxon
```

## Configuração de Timezone

```javascript
import { DateTime } from "luxon";

// Definindo o fuso horário para America/Sao_Paulo
process.env.TZ = 'America/Sao_Paulo';
```

## Exemplos de Uso

### 1. Conversões Básicas de Data

#### Entrada UTC → Saída UTC
```javascript
new Date("2025-09-21T00:00:00.000Z").toISOString()
```
**Resultado:**
```
2025-09-21T00:00:00.000Z
```

#### Entrada America/Sao_Paulo → Saída UTC
```javascript
new Date("2025-09-20T21:00:00.000-03:00").toISOString()
```
**Resultado:**
```
2025-09-21T00:00:00.000Z
```

### 2. Conversões para Timezone Local

#### Entrada UTC → Saída America/Sao_Paulo (apenas data)
```javascript
new Date("2025-09-21T00:00:00.000Z").toLocaleDateString('sv-SE')
```
**Resultado:**
```
2025-09-20
```

#### Entrada America/Sao_Paulo → Saída America/Sao_Paulo (apenas data)
```javascript
new Date("2025-09-20T21:00:00.000-03:00").toLocaleDateString('sv-SE')
```
**Resultado:**
```
2025-09-20
```

### 3. Manipulação de Horários

#### Alterando horário em data UTC
```javascript
const dataUtc = new Date("2025-09-21T00:00:00.000Z");
dataUtc.setHours(22);
dataUtc.setMinutes(30);
`${dataUtc.toLocaleDateString('sv-SE')} | ${dataUtc.toISOString()}`
```
**Resultado:**
```
2025-09-21 | 2025-09-22T01:30:00.000Z
```

#### Alterando horário em data com timezone
```javascript
const dataPtBr = new Date("2025-09-20T21:00:00.000-03:00");
dataPtBr.setHours(22);
dataPtBr.setMinutes(30);
`${dataPtBr.toLocaleDateString('sv-SE')} | ${dataPtBr.toISOString()}`
```
**Resultado:**
```
2025-09-21 | 2025-09-22T01:30:00.000Z
```

### 4. ⚠️ Cuidados com Parse de Datas

#### ❌ Não recomendado: Parse apenas com data
```javascript
const apenasData = new Date("2025-09-20");
apenasData.setHours(22);
apenasData.setMinutes(30);
`${apenasData.toLocaleDateString('sv-SE')} | ${apenasData.toISOString()}`
```
**Resultado:**
```
2025-09-20 | 2025-09-21T01:30:00.000Z
```

#### ✅ Recomendado: Parse com data e horário
```javascript
const apenasDataComHora = new Date("2025-09-20T21:00:00");
apenasDataComHora.setHours(22);
apenasDataComHora.setMinutes(30);
`${apenasDataComHora.toLocaleDateString('sv-SE')} | ${apenasDataComHora.toISOString()}`
```
**Resultado:**
```
2025-09-21 | 2025-09-22T01:30:00.000Z
```

### 5. Trabalhando com Data Atual

#### Métodos de Date com NOW
```javascript
// Retorna em UTC
new Date().toISOString()

// Retorna no timezone local
new Date().toString('pt-BR')

// Retorna no timezone local
new Date().getHours()
new Date().getMinutes()
```
**Resultado:**
```
2024-12-19T20:30:45.123Z
Thu Dec 19 2024 17:30:45 GMT-0300 (Brasilia Standard Time)
17
30
```

### 6. Cálculo de Diferença entre Datas com Luxon

```javascript
function diferencaEmDias(data1, data2) {
    const diffTime = Math.abs(data2 - data1);
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
}

// Usando Luxon
const dataInicio = DateTime.fromISO(new Date().toISOString());
const date = new Date();
date.setFullYear(2028);
const dataFinal = DateTime.fromISO(date.toISOString());

dataFinal.diff(dataInicio, 'days').days
diferencaEmDias(new Date(), date)
```
**Resultado:**
```
1461 dias
1461 dias
```

## Estrutura da Função Lambda

```javascript
export const handler = (event, context) => {
    // Seus exemplos de código aqui
    
    return {
        statusCode: 200,
        body: JSON.stringify({ message: 'Hello World' }),
    };
}
```

## Principais Aprendizados

1. **Sempre especifique o timezone**: Use `Z` para UTC ou `-03:00` para America/Sao_Paulo
2. **Evite parse apenas com data**: Sempre inclua horário (`T00:00:00` ou `T00:00:00.000Z`)
3. **Use Luxon para cálculos complexos**: Melhor precisão em diferenças de datas
4. **Configure process.env.TZ**: Define o timezone padrão da aplicação
5. **toISOString() sempre retorna UTC**: Para timezone local, use `toString()` ou `toLocaleDateString()`

## Executando o Projeto

```bash
# Instalar dependências
npm install

# Executar localmente (se configurado)
node index.mjs

# Deploy para AWS Lambda
# Configure seu deployment preferido (SAM, Serverless, CDK, etc.)
```