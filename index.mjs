import { DateTime } from "luxon";
import { obterDataFechamentoDiario, segundosAteProximoFechamento } from "./fechamento-diario.mjs";

// Definindo o fuso horário para America/Sao_Paulo
process.env.TZ = 'America/Sao_Paulo';

function diferencaEmDias(data1, data2) {
    const diffTime = Math.abs(data2 - data1);
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
}

export const handler = (event, context) => {
    // entrada data UTC > saida UTC
    console.log(`entrada data UTC > saida UTC: ${new Date("2025-09-21T00:00:00.000Z").toISOString()} \n`);

    // entrada data America/Sao_Paulo > saida UTC
    console.log(`entrada data America/Sao_Paulo > saida UTC: ${new Date("2025-09-20T21:00:00.000-03:00").toISOString()} \n`);

    // entrada data UTC > saida America/Sao_Paulo apenas data
    console.log(`entrada data UTC > saida America/Sao_Paulo apenas data: ${new Date("2025-09-21T00:00:00.000Z").toLocaleDateString('sv-SE')} \n`);

    // entrada data America/Sao_Paulo > saida America/Sao_Paulo apenas data
    console.log(`entrada data America/Sao_Paulo > saida America/Sao_Paulo apenas data: ${new Date("2025-09-20T21:00:00.000-03:00").toLocaleDateString('sv-SE')} \n`);

    // ALTERANDO HORARIO
    console.log('--- ALTERANDO HORARIO ---');
    const dataUtc = new Date("2025-09-21T00:00:00.000Z");
    dataUtc.setHours(22);
    dataUtc.setMinutes(30);
    console.log(`entrada data UTC > saida America/Sao_Paulo (alterando horas): ${dataUtc.toLocaleDateString('sv-SE')} | ${dataUtc.toISOString()}`);

    const dataPtBr = new Date("2025-09-20T21:00:00.000-03:00");
    dataPtBr.setHours(22);
    dataPtBr.setMinutes(30);
    console.log(`entrada hora com timezone America/Sao_Paulo > saida America/Sao_Paulo (alterando horas): ${dataPtBr.toLocaleDateString('sv-SE')} | ${dataPtBr.toISOString()}`);
    
    console.log("--- ALTERANDO HORARIO APENAS DATA ---");

    // NAO FACA PARSE APENAS COM DATA, SE PRECISAR PREENCHA COM "T00:00:00" OU "T00:00:00.000Z"
    const apenasData = new Date("2025-09-20");
    apenasData.setHours(22);
    apenasData.setMinutes(30);
    console.log(`[NAO UTILIZE] entrada apenas data  > saida DESCONHECIDA (alterando horas): ${apenasData.toLocaleDateString('sv-SE')} | ${apenasData.toISOString()}`);
    
    // quando faz parse da data com horario ele entende como local
    const apenasDataComHora = new Date("2025-09-20T21:00:00");
    apenasDataComHora.setHours(22);
    apenasDataComHora.setMinutes(30);
    console.log(`entrada data e horario America/Sao_Paulo > saida America/Sao_Paulo (alterando horas): ${apenasDataComHora.toLocaleDateString('sv-SE')} | ${apenasDataComHora.toISOString()}`);
    
    // testando com NOW
    // Retorna em UTC
    console.log(`testando com NOW ISOString: ${new Date().toISOString()}`); 

    // Retorna no timezone local
    console.log(`testando com NOW toString: ${new Date().toString('pt-BR')}`); 

    // Retorna no timezone local
    console.log(`NOW getHours retorna no timezone local: ${new Date().getHours()}`);
    console.log(`NOW getMinutes retorna no timezone local: ${new Date().getMinutes()}`);

    // Usando Luxon para manipulação de datas com timezone
    const dataInicio = DateTime.fromISO(new Date().toISOString());
    const date = new Date();
    date.setFullYear(2028); // Mês é 0-indexado (8 = Setembro)
    const dataFinal = DateTime.fromISO(date.toISOString());
    console.log(`diferenca em dias entre ${dataInicio.toISO()} e ${dataFinal.toISO()}: ${dataFinal.diff(dataInicio, 'days').days} dias`);
    
    console.log(`diferenca em dias (usando função) entre ${dataInicio.toISO()} e ${dataFinal.toISO()}: ${diferencaEmDias(new Date(), date)} dias`);

    const horaFechamento = 18; // 18:30
    const minutoFechamento = 30;
    
    const proximoFechamento = obterDataFechamentoDiario(horaFechamento, minutoFechamento);
    
    const segundosRestantes = segundosAteProximoFechamento(horaFechamento, minutoFechamento);
    
    return {
        statusCode: 200,
        body: JSON.stringify({
            agora: new Date().toString(),
            proximoFechamento: proximoFechamento.toString(),
            proximoFechamentoISO: proximoFechamento.toISOString(),
            segundosAteProximoFechamento: segundosRestantes
        })
    };
}