//Importamos datos tanto del vitest como del archivo multi.js
import { describe, it, expect } from 'vitest' 
import { multi } from './multi'

//Creamos un grupo para tener dentro todos los it
describe('multi', () => {
    //Comprueba que multi existe y que sea una funcion
    it('multiplicar es funcion', () => {expect(typeof multi).toBe('function')});
    //Llama a la funcion multi y hace la operacion de los numeros positivos y esperamos como resultado 8
    it('multiplicar dos numeros positivos', () => {expect(multi(2, 4)).toBe(8)});
    //Lo mismo que el anterior pero con numeros negativos
    it('multiplicar dos numeros negativos', () => {expect(multi(-2, -4)).toBe(8)});
    //Lo mismo que los otros dos pero con un numero negativo y otro positivo
    it('multiplicar un numero negativo y uno positivo', () => {expect(multi(-2, 4)).toBe(-8)});

})