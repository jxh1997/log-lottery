import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import ImageSync from '@/components/ImageSync/index.vue'
import { getLocalPrizeImage } from '@/utils/prizeImages'

vi.mock('localforage', () => ({
    default: { createInstance: () => ({ getItem: async () => null }) },
}))

describe('prize image display', () => {
    it('uses a bundled fallback when an upload is missing on the new origin', async () => {
        const wrapper = mount(ImageSync, {
            props: { imgItem: { id: 'missing-upload', name: '奖品', url: 'Storage' } },
        })
        await flushPromises()
        expect(wrapper.get('img').attributes('src')).toBe(getLocalPrizeImage(5))
        wrapper.unmount()
    })

    it('updates a changed prize image and falls back on a broken custom image', async () => {
        const wrapper = mount(ImageSync, {
            props: { imgItem: { id: '0', name: '奖品', url: 'https://to2026.xyz/resource/image/image1.png' } },
        })
        await flushPromises()
        expect(wrapper.get('img').attributes('src')).toBe(getLocalPrizeImage(1))
        await wrapper.setProps({ imgItem: { id: 'custom', name: '自定义', url: 'https://example.com/missing.png' } })
        await flushPromises()
        expect(wrapper.get('img').attributes('src')).toBe('https://example.com/missing.png')
        await wrapper.get('img').trigger('error')
        expect(wrapper.get('img').attributes('src')).toBe(getLocalPrizeImage(5))
        wrapper.unmount()
    })
})
