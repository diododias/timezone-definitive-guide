// Configuração do timezone
process.env.TZ = 'America/Sao_Paulo';

export function obterDataFechamentoDiario(horaFechamento, minutoFechamento, dataProcessamento) {
    if (dataProcessamento) {
        const data = new Date(dataProcessamento + 'T00:00:00-03:00');
        return data;
    }
    
    const agora = new Date();
    const fechamentoHoje = new Date();
    
    fechamentoHoje.setHours(horaFechamento, minutoFechamento, 0, 0);
    
    // Se ainda não passou do horário de fechamento hoje, retorna hoje
    if (agora <= fechamentoHoje) {
        return fechamentoHoje;
    }
    
    // Se já passou, retorna o fechamento de amanhã
    const fechamentoAmanha = new Date(fechamentoHoje);
    fechamentoAmanha.setDate(fechamentoAmanha.getDate() + 1);
    
    return fechamentoAmanha;
}

export function segundosAteProximoFechamento(horaFechamento, minutoFechamento) {
    const agora = new Date();
    const proximoFechamento = obterDataFechamentoDiario(horaFechamento, minutoFechamento);
    let segundos = Math.floor((proximoFechamento - agora) / 1000);

    if (segundos < 30) {
        segundos = 30; // Garantir no mínimo 30 segundos
    }
    
    return segundos;
}

// Exemplo de uso
export const handler = (event, context) => {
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
};