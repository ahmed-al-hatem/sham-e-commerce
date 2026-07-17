import { describe, expect, it } from 'vitest'
import {
  FREE_SHIPPING_THRESHOLD,
  calcOrderTotal,
  calcShipping,
} from '@/lib/data'

describe('shipping and order totals', () => {
  it('charges shipping for zero and amounts below the free-shipping threshold', () => {
    expect(calcShipping(0)).toBe(25)
    expect(calcShipping(FREE_SHIPPING_THRESHOLD - 1)).toBe(25)
  })

  it('provides free shipping at and above the threshold', () => {
    expect(calcShipping(FREE_SHIPPING_THRESHOLD)).toBe(0)
    expect(calcShipping(FREE_SHIPPING_THRESHOLD + 1)).toBe(0)
  })

  it('rounds the discount and calculates shipping from the discounted subtotal', () => {
    expect(calcOrderTotal(199, 10)).toEqual({
      subtotal: 199,
      discount: 20,
      shipping: 25,
      total: 204,
    })

    expect(calcOrderTotal(200, 10)).toEqual({
      subtotal: 200,
      discount: 20,
      shipping: 25,
      total: 205,
    })
  })
})
