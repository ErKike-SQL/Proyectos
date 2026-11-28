
import { describe, it, expect } from 'vitest' 
import { validateText } from './validateText'

describe('validateText', () => {
    it('campo correcto', () => {expect(validateText('Mandarina')).toBe(true)});

    it('demasiado corto', () => {expect(validateText('Hola')).toBe(false)});

    it('demasiado largo', () => {expect(validateText('Parangütirimicuaro')).toBe(false)});

    it('campo con numeros', () => {expect(validateText('Vegeta777')).toBe(false)})
})