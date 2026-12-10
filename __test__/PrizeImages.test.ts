import { describe, expect, it } from 'vitest'
import { getLocalPrizeImage, resolvePrizeImageUrl } from '@/utils/prizeImages'

describe('bundled prize images', () => {
    it('maps all legacy defaults, including saved URLs, to local assets', () => {
        for (let index = 1; index <= 5; index++) {
            expect(resolvePrizeImageUrl(`https://to2026.xyz/resource/image/image${index}.png`))
                .toBe(getLocalPrizeImage(index))
        }
    })

    it('keeps custom URLs and uploaded blob URLs unchanged', () => {
        for (const url of ['https://example.com/image1.png', 'blob:local-upload', 'data:image/png;base64,test'])
            expect(resolvePrizeImageUrl(url)).toBe(url)
    })
})
