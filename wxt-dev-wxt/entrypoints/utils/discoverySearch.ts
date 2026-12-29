import type { ProviderCategory, ProviderDiscoveryItem } from "@/entrypoints/types/provider.ts";
import { isProviderUrl, providerById } from "@/entrypoints/utils/providerRegistry.ts";

const DISPLAYABLE_KINDS = new Set(["free-to-keep", "free-to-play", "unknown"]);

export function filterDiscoveryItems(
    items: readonly ProviderDiscoveryItem[],
    category: ProviderCategory,
    query: string,
    enabledProviderIds: ReadonlySet<string>,
): ProviderDiscoveryItem[] {
    const search = query.trim().toLocaleLowerCase();
    return items.filter((item) => {
        const provider = providerById(item.providerId);
        if (!provider || provider.category !== category || !enabledProviderIds.has(item.providerId)) return false;
        if (!isProviderUrl(item.providerId, item.sourceUrl) || !DISPLAYABLE_KINDS.has(item.kind)) return false;
        if (!search) return true;
        return [
            item.title,
            item.description,
            provider.name,
            item.assetCategory,
            item.licenseName,
            item.sourceUrl,
            ...(item.platforms ?? []),
            ...(item.tags ?? []),
        ].some((value) => value?.toLocaleLowerCase().includes(search));
    });
}
