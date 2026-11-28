
import { describe, it, expect } from 'vitest' 
import { fibonacci } from './fiboEnrique'

describe('fibonacci', () => {
    it('Secuencia fibonacci de 5', () => {expect(fibonacci(5)).toBe(5)});
    it('Secuencia fibonacci de 10', () => {expect(fibonacci(10)).toBe(55)});
    it('Secuencia fibonacci de 15', () => {expect(fibonacci(15)).toBe(610)})
})