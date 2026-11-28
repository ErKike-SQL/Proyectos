
import { describe, it, expect } from 'vitest' 
import { isApproved } from './isApproved'

describe('isApproved', () => {
    it('Aprobado', () => {expect(isApproved(9)).toBe(true)});

    it('Suspendido', () => {expect(isApproved(3)).toBe(false)});

    it('Nota menor que 0', () => {expect(isApproved(-2)).toBe(null)});

    it('Nota mayor que 10', () => {expect(isApproved(15)).toBe(null)})
})