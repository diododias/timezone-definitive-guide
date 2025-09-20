import { jest, describe, test, expect, beforeEach } from '@jest/globals';
import { obterDataFechamentoDiario, segundosAteProximoFechamento } from './fechamento-diario.mjs';

describe('Fechamento Diário', () => {
    describe('obterDataFechamentoDiario', () => {
        test('deve retornar fechamento hoje quando antes do horário', () => {
            jest.useFakeTimers();
            jest.setSystemTime(new Date('2024-12-19T13:00:00.000Z'));
            
            const resultado = obterDataFechamentoDiario(18, 30);
            
            expect(resultado.getHours()).toBe(18);
            expect(resultado.getMinutes()).toBe(30);
            expect(resultado.getDate()).toBe(19);
            
            jest.useRealTimers();
        });

        test('deve retornar fechamento amanhã quando depois do horário', () => {
            jest.useFakeTimers();
            jest.setSystemTime(new Date('2024-12-19T23:00:00.000Z'));
            
            const resultado = obterDataFechamentoDiario(18, 30);
            
            expect(resultado.getHours()).toBe(18);
            expect(resultado.getMinutes()).toBe(30);
            expect(resultado.getDate()).toBe(20);
            
            jest.useRealTimers();
        });

        test('deve retornar data específica com início do dia quando dataProcessamento fornecido', () => {
            const resultado = obterDataFechamentoDiario(18, 30, '2025-01-15');
            
            expect(resultado.getFullYear()).toBe(2025);
            expect(resultado.getMonth()).toBe(0);
            expect(resultado.getDate()).toBe(15);
            expect(resultado.getHours()).toBe(0);
            expect(resultado.getMinutes()).toBe(0);
            expect(resultado.getSeconds()).toBe(0);
        });
    });

    describe('segundosAteProximoFechamento', () => {
        test('deve retornar 3600 segundos quando 1 hora antes', () => {
            jest.useFakeTimers();
            jest.setSystemTime(new Date('2024-12-19T20:30:00.000Z'));
            
            const segundos = segundosAteProximoFechamento(18, 30);
            
            expect(segundos).toBe(3600);
            
            jest.useRealTimers();
        });

        test('deve retornar 1800 segundos quando 30 minutos antes', () => {
            jest.useFakeTimers();
            jest.setSystemTime(new Date('2024-12-19T21:00:00.000Z'));
            
            const segundos = segundosAteProximoFechamento(18, 30);
            
            expect(segundos).toBe(1800);
            
            jest.useRealTimers();
        });

        test('deve retornar no mínimo 30 segundos quando muito próximo do fechamento', () => {
            jest.useFakeTimers();
            jest.setSystemTime(new Date('2024-12-19T21:29:50.000Z'));
            
            const segundos = segundosAteProximoFechamento(18, 30);
            
            expect(segundos).toBe(30);
            
            jest.useRealTimers();
        });

        test('deve retornar segundos para fechamento do próximo dia quando já passou do horário', () => {
            jest.useFakeTimers();
            // 23:00 UTC = 20:00 horário de São Paulo (já passou das 18:30)
            jest.setSystemTime(new Date('2024-12-19T23:00:00.000Z'));
            
            const segundos = segundosAteProximoFechamento(18, 30);
            
            // De 20:00 até 18:30 do próximo dia = 22h30min = 81000 segundos
            expect(segundos).toBe(81000);
            
            jest.useRealTimers();
        });
    });
});