// Public assets stay at stable URLs so saved prize settings survive new builds.
export function getLocalPrizeImage(index: number): string {
    return `${import.meta.env.BASE_URL}prizes/image${index}.webp`
}

export function resolvePrizeImageUrl(url: string): string {
    const legacy = /^https?:\/\/to2026\.xyz\/resource\/image\/image([1-5])\.png(?:[?#].*)?$/.exec(url)
    return legacy ? getLocalPrizeImage(Number(legacy[1])) : url
}
