import { useEffect, useMemo, useState } from "react";
import Checkbox from "@/entrypoints/components/Checkbox.tsx";
import { getStorageItem, setStorageItem, useStorage, useStorageValue } from "@/entrypoints/hooks/useStorage.ts";
import { useOptionalAccess } from "@/entrypoints/hooks/useOptionalAccess.ts";
import type { ProviderCategory, ProviderDiscoveryCache } from "@/entrypoints/types/provider.ts";
import type { AccessToggle } from "@/entrypoints/utils/optionalAccess.ts";
import { filterDiscoveryItems } from "@/entrypoints/utils/discoverySearch.ts";
import { isProviderUrl, providerById, PROVIDER_REGISTRY } from "@/entrypoints/utils/providerRegistry.ts";
import { migrateProviderDiscoveryStorage } from "@/entrypoints/utils/providerStorageMigration.ts";
import { discoveryProviderStatus } from "@/entrypoints/utils/providerStatus.ts";
import { ITCH_IO_ASSETS_CACHE_KEY, ITCH_IO_DISCOVERY_CACHE_KEY } from "@/entrypoints/utils/itchIoDiscovery.ts";
import { GAMERPOWER_DISCOVERY_CACHE_KEY } from "@/entrypoints/utils/gamerPowerDiscovery.ts";
import { IGB_DISCOVERY_CACHE_KEY } from "@/entrypoints/utils/indieGameBundlesDiscovery.ts";
import { KENNEY_DISCOVERY_CACHE_KEY } from "@/entrypoints/utils/kenneyDiscovery.ts";
import { POLY_HAVEN_DISCOVERY_CACHE_KEY } from "@/entrypoints/utils/polyHavenDiscovery.ts";
import { formatLocale, t } from "@/entrypoints/utils/i18n.ts";

interface ProviderToggleProps {
    label: string;
    accessToggle: AccessToggle;
    checked: boolean;
    setEnabled: (value: boolean) => void;
    providerIds: string[];
    refreshErrorLabel: string;
    requestAccess: (toggle: AccessToggle, checked: boolean, setFlag: (value: boolean) => void) => void;
}

function ProviderToggle({
    label,
    accessToggle,
    checked,
    setEnabled,
    providerIds,
    refreshErrorLabel,
    requestAccess,
}: ProviderToggleProps) {
    const providerIdKey = providerIds.join(",");
    useEffect(() => {
        if (!checked) return;
        browser.runtime.sendMessage({
            target: "background",
            action: "refreshProviders",
            data: { providerIds: providerIdKey.split(",") },
        }).catch((error: unknown) => console.error(`Refreshing ${refreshErrorLabel} discovery failed:`, error));
    }, [checked, providerIdKey, refreshErrorLabel]);

    return (
        <Checkbox
            id={`discovery-${accessToggle}`}
            isName
            name={label}
            checked={checked}
            onChange={(event) => requestAccess(accessToggle, event.target.checked, setEnabled)}
        />
    );
}

function DiscoveryView() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState<ProviderCategory>("game");
    const [migrationReady, setMigrationReady] = useState(false);
    const [migrationFailed, setMigrationFailed] = useState(false);
    const [itchEnabled, setItchEnabled] = useStorage<boolean>("itchIoDiscoveryEnabled", false);
    const [gamerPowerEnabled, setGamerPowerEnabled] = useStorage<boolean>("gamerPowerDiscoveryEnabled", false);
    const [bundlesEnabled, setBundlesEnabled] = useStorage<boolean>("indieGameBundlesDiscoveryEnabled", false);
    const [kenneyEnabled, setKenneyEnabled] = useStorage<boolean>("kenneyAssetsDiscoveryEnabled", false);
    const [polyHavenEnabled, setPolyHavenEnabled] = useStorage<boolean>("polyHavenDiscoveryEnabled", false);
    const itchGames = useStorageValue<ProviderDiscoveryCache>(ITCH_IO_DISCOVERY_CACHE_KEY);
    const itchAssets = useStorageValue<ProviderDiscoveryCache>(ITCH_IO_ASSETS_CACHE_KEY);
    const gamerPower = useStorageValue<ProviderDiscoveryCache>(GAMERPOWER_DISCOVERY_CACHE_KEY);
    const bundles = useStorageValue<ProviderDiscoveryCache>(IGB_DISCOVERY_CACHE_KEY);
    const kenney = useStorageValue<ProviderDiscoveryCache>(KENNEY_DISCOVERY_CACHE_KEY);
    const polyHaven = useStorageValue<ProviderDiscoveryCache>(POLY_HAVEN_DISCOVERY_CACHE_KEY);
    const access = useOptionalAccess();

    useEffect(() => {
        let isCurrent = true;
        migrateProviderDiscoveryStorage({
            get: (key) => getStorageItem(key),
            set: (key, value) => setStorageItem(key, value),
        }).then(() => {
            if (isCurrent) setMigrationReady(true);
        }).catch((error: unknown) => {
            console.error("Migrating provider discovery settings failed:", error);
            if (isCurrent) {
                setMigrationFailed(true);
                setMigrationReady(true);
            }
        });
        return () => { isCurrent = false; };
    }, []);

    const providerRows = [
        {
            label: "itch.io",
            accessToggle: "itchIoDiscoveryEnabled" as const,
            enabled: itchEnabled === true,
            checked: migrationReady && access.isOn("itchIoDiscoveryEnabled", itchEnabled),
            setEnabled: setItchEnabled,
            providerIds: ["itch.io", "itch.io-assets"],
            refreshErrorLabel: "itch.io",
        },
        {
            label: "GamerPower",
            accessToggle: "gamerPowerDiscoveryEnabled" as const,
            enabled: gamerPowerEnabled === true,
            checked: migrationReady && access.isOn("gamerPowerDiscoveryEnabled", gamerPowerEnabled),
            setEnabled: setGamerPowerEnabled,
            providerIds: ["gamerpower"],
            refreshErrorLabel: "GamerPower",
        },
        {
            label: "Indie Game Bundles",
            accessToggle: "indieGameBundlesDiscoveryEnabled" as const,
            enabled: bundlesEnabled === true,
            checked: migrationReady && access.isOn("indieGameBundlesDiscoveryEnabled", bundlesEnabled),
            setEnabled: setBundlesEnabled,
            providerIds: ["indie-game-bundles"],
            refreshErrorLabel: "Indie Game Bundles",
        },
        {
            label: "Kenney",
            accessToggle: "kenneyAssetsDiscoveryEnabled" as const,
            enabled: kenneyEnabled === true,
            checked: migrationReady && access.isOn("kenneyAssetsDiscoveryEnabled", kenneyEnabled),
            setEnabled: setKenneyEnabled,
            providerIds: ["kenney-assets"],
            refreshErrorLabel: "Kenney",
        },
        {
            label: "Poly Haven",
            accessToggle: "polyHavenDiscoveryEnabled" as const,
            enabled: polyHavenEnabled === true,
            checked: migrationReady && access.isOn("polyHavenDiscoveryEnabled", polyHavenEnabled),
            setEnabled: setPolyHavenEnabled,
            providerIds: ["poly-haven"],
            refreshErrorLabel: "Poly Haven",
        },
    ];
    const cachesByProviderId: Record<string, ProviderDiscoveryCache | null> = {
        "itch.io": itchGames,
        "itch.io-assets": itchAssets,
        gamerpower: gamerPower,
        "indie-game-bundles": bundles,
        "kenney-assets": kenney,
        "poly-haven": polyHaven,
    };
    const statusLabels = {
        on: t("skipRulesOn"),
        off: t("skipRulesOff"),
        "access-missing": t("discoveryAccessMissing"),
    };

    const enabledProviderIds = useMemo(
        () => new Set(providerRows.filter((provider) => provider.checked).flatMap((provider) => provider.providerIds)),
        [itchEnabled, gamerPowerEnabled, bundlesEnabled, kenneyEnabled, polyHavenEnabled, access.granted, migrationReady],
    );
    const items = useMemo(
        () => filterDiscoveryItems(
            [
                ...(itchGames?.items ?? []),
                ...(itchAssets?.items ?? []),
                ...(gamerPower?.items ?? []),
                ...(bundles?.items ?? []),
                ...(kenney?.items ?? []),
                ...(polyHaven?.items ?? []),
            ],
            category,
            query,
            enabledProviderIds,
        ).sort((left, right) => left.title.localeCompare(right.title)),
        [itchGames, itchAssets, gamerPower, bundles, kenney, polyHaven, category, query, enabledProviderIds],
    );

    return (
        <div className="tab-content discovery-view">
            {migrationFailed && <p className="discovery-unverified" role="alert">{t("discoveryStorageError")}</p>}
            <section className="group discovery-sources" aria-label={t("discoverySources")}>
                <h2>{t("discoverySources")}</h2>
                <div className="discovery-source-list">
                    {providerRows.map((provider) => (
                        <ProviderToggle key={provider.accessToggle} {...provider}
                            requestAccess={access.setWithAccess}/>
                    ))}
                </div>
                {migrationReady && access.isReady && (
                    <table className="discovery-status-table">
                            <caption className="visually-hidden">{t("discoverySources")}</caption>
                            <thead>
                                <tr>
                                    <th scope="col">{t("discoverySources")}</th>
                                    <th scope="col">{t("discoveryStatus")}</th>
                                    <th scope="col">{t("discoveryLastSuccess")}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {PROVIDER_REGISTRY.map((provider) => {
                                    const setting = providerRows.find((row) => row.accessToggle === provider.accessToggle);
                                    const enabled = setting?.enabled === true;
                                    const accessGranted = setting !== undefined && access.isOn(provider.accessToggle, true);
                                    const status = discoveryProviderStatus(enabled, accessGranted);
                                    const cache = cachesByProviderId[provider.id];
                                    const checkedAt = cache?.providerId === provider.id && typeof cache.checkedAt === "string"
                                        ? new Date(cache.checkedAt)
                                        : null;
                                    const lastChecked = checkedAt
                                        && !Number.isNaN(checkedAt.getTime())
                                        && checkedAt.getTime() <= Date.now()
                                        ? checkedAt
                                        : null;
                                    return (
                                        <tr key={provider.id}>
                                            <th scope="row">{provider.name}</th>
                                            <td>{statusLabels[status]}</td>
                                            <td>{lastChecked
                                                ? lastChecked.toLocaleString(formatLocale())
                                                : t("discoveryNeverChecked")}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                    </table>
                )}
            </section>
            <section className="group">
                <h2>{t("discoveryTab")}</h2>
                <input
                    className="discovery-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={t("discoverySearch")}
                    aria-label={t("discoverySearch")}
                />
                <div className="discovery-categories" role="group" aria-label={t("discoveryCategories")}>
                    <button type="button" className={category === "game" ? "active" : ""}
                            aria-pressed={category === "game"} onClick={() => setCategory("game")}>
                        {t("discoveryGames")}
                    </button>
                    <button type="button" className={category === "asset" ? "active" : ""}
                            aria-pressed={category === "asset"} onClick={() => setCategory("asset")}>
                        {t("discoveryAssets")}
                    </button>
                </div>
                {items.length === 0 ? (
                    <p className="discovery-empty">{t("discoveryNoResults")}</p>
                ) : (
                    <ul className="discovery-results">
                        {items.map((item) => {
                            const licenseUrl = item.licenseUrl && isProviderUrl(item.providerId, item.licenseUrl)
                                ? item.licenseUrl
                                : undefined;
                            return <li className="discovery-item" key={`${item.providerId}:${item.id}`}>
                                <div className="discovery-item-heading">
                                    <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" translate="no">
                                        {item.title}
                                    </a>
                                    <span className="discovery-provider" translate="no">
                                        {providerById(item.providerId)?.name}
                                    </span>
                                </div>
                                {item.description && <p>{item.description}</p>}
                                {!!item.platforms?.length && <p>{item.platforms.join(", ")}</p>}
                                {!!item.tags?.length && <p>{item.tags.join(", ")}</p>}
                                {category === "game" && item.kind === "unknown" && (
                                    <p className="discovery-unverified">{t("discoveryOfferUnknown")}</p>
                                )}
                                {category === "asset" && !licenseUrl && (
                                    <p className="discovery-unverified">{t("discoveryLicenseUnknown")}</p>
                                )}
                                {(item.publishedAt || item.deadline || licenseUrl) && (
                                    <div className="discovery-item-meta">
                                        {item.publishedAt && <span>{item.publishedAt}</span>}
                                        {item.deadline && <span>{item.deadline}</span>}
                                        {licenseUrl && (
                                            <a href={licenseUrl} target="_blank" rel="noopener noreferrer">
                                                {item.licenseName ?? t("discoveryLicenseDetails")}
                                            </a>
                                        )}
                                    </div>
                                )}
                            </li>;
                        })}
                    </ul>
                )}
            </section>
        </div>
    );
}

export default DiscoveryView;
