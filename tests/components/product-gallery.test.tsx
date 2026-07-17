import { createElement, type ImgHTMLAttributes } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ProductGallery } from '@/components/product/product-gallery'

interface MockImageProps {
  src: string
  alt: string
  onError?: ImgHTMLAttributes<HTMLImageElement>['onError']
}

vi.mock('next/image', () => ({
  default: ({ src, alt, onError }: MockImageProps) =>
    createElement('img', { src, alt, onError }),
}))

describe('ProductGallery', () => {
  it('selects an image through its accessible thumbnail control', async () => {
    const user = userEvent.setup()

    render(
      <ProductGallery
        images={['/first.jpg', '/second.jpg', '/third.jpg']}
        productName="زيت الورد"
      />
    )

    expect(
      screen.getByRole('button', { name: 'عرض الصورة 2' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'زيت الورد - صورة 1' })
    ).toHaveAttribute('src', '/first.jpg')

    await user.click(screen.getByRole('button', { name: 'عرض الصورة 2' }))

    expect(
      screen.getByRole('img', { name: 'زيت الورد - صورة 2' })
    ).toHaveAttribute('src', '/second.jpg')
    expect(screen.getByText('2 / 3')).toBeInTheDocument()
  })

  it('uses the canonical fallback once and keeps it after another error', () => {
    render(
      <ProductGallery images={['/missing.jpg']} productName="منتج تجريبي" />
    )

    const mainImage = screen.getByRole('img', {
      name: 'منتج تجريبي - صورة 1',
    })

    fireEvent.error(mainImage)
    expect(mainImage).toHaveAttribute('src', '/placeholder.jpg')

    fireEvent.error(mainImage)
    expect(mainImage).toHaveAttribute('src', '/placeholder.jpg')
  })
})
