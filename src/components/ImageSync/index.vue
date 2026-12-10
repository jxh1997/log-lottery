<script setup lang='ts'>
import type { IFileData } from '../FileUpload/type'
import type { IImage } from '@/types/storeType'
import localforage from 'localforage'
import { shallowRef, watch } from 'vue'
import { getLocalPrizeImage, resolvePrizeImageUrl } from '@/utils/prizeImages'

interface IProps {
    imgItem: IImage
}
const props = defineProps<IProps>()
const imageDbStore = localforage.createInstance({
    name: 'imgStore',
})

const fallbackUrl = getLocalPrizeImage(5)
const imgUrl = shallowRef('')

async function getImageStoreItem(item: IImage): Promise<string> {
    let image = ''
    if (item.url === 'Storage') {
        const key = item.id
        const imageData = await imageDbStore.getItem<IFileData>(key)
        image = imageData?.data instanceof Blob
            ? URL.createObjectURL(imageData.data)
            : fallbackUrl
    }
    else {
        image = resolvePrizeImageUrl(item.url as string) || fallbackUrl
    }

    return image
}

watch(() => [props.imgItem.id, props.imgItem.url], async (_, __, onCleanup) => {
    let active = true
    let objectUrl = ''
    imgUrl.value = ''
    onCleanup(() => {
        active = false
        if (objectUrl)
            URL.revokeObjectURL(objectUrl)
    })
    try {
        const url = await getImageStoreItem(props.imgItem)
        if (!active) {
            if (url.startsWith('blob:'))
                URL.revokeObjectURL(url)
            return
        }
        if (url.startsWith('blob:'))
            objectUrl = url
        imgUrl.value = url
    }
    catch {
        if (active)
            imgUrl.value = fallbackUrl
    }
}, { immediate: true })

function handleImageError() {
    if (imgUrl.value !== fallbackUrl)
        imgUrl.value = fallbackUrl
}
</script>

<template>
  <img v-if="imgUrl" :src="imgUrl" :alt="imgItem.name || '奖品图片'" class="object-cover h-full rounded-xl" @error="handleImageError">
</template>

<style lang='scss' scoped>

</style>
