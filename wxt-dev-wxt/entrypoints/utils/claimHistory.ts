import {Platforms} from "@/entrypoints/enums/platforms.ts";
import {FreeGame} from "@/entrypoints/types/freeGame.ts";

// The Claimed tab's list (#148): every claim a tab confirmed, newest first. Background-only writes.
export const CLAIM_HISTORY_KEY = "claimHistory";
export const CLAIM_FAILURE_HISTORY_KEY = "claimFailureHistory";
// Around 200 bytes an entry, so the cap stays far under storage.local's quota.
export const CLAIM_HISTORY_LIMIT = 2000;

export type ClaimMethod = "extension" | "unknown";
export type ClaimStatus = "success" | "error";

export interface ClaimRecord {
    title: string;
    platform: Platforms;
    source: Platforms;
    // Prime Gaming only: the store the game went to.
    store?: string;
    link?: string;
    img?: string;
    claimedAt: string;
    claimMethod: ClaimMethod;
    status: ClaimStatus;
    failureReason?: string;
}

// What a tab sends with "claimConfirmed". A title is needed only where the address can't name the
// game: Prime Gaming's claims page claims several offers, and a redeemed code's page is the store's.
export interface ClaimConfirmed {
    platform: Platforms;
    title?: string;
    store?: string;
}

const PLATFORMS: readonly string[] = Object.values(Platforms);
const MAX_TEXT_LENGTH = 200;
const LOCALE_SEGMENT = /^[a-z]{2}(-[a-z0-9]{2,4})?$/;

function isPlatform(value: unknown): value is Platforms {
    return typeof value === "string" && PLATFORMS.includes(value);
}

function text(value: unknown): string | undefined {
    const trimmed = typeof value === "string" ? value.trim().slice(0, MAX_TEXT_LENGTH) : "";
    return trimmed || undefined;
}

export function parseClaimConfirmed(data: unknown): ClaimConfirmed | null {
    if (typeof data !== "object" || data === null) return null;
    const raw = data as Record<string, unknown>;
    if (!isPlatform(raw.platform)) return null;
    const title = text(raw.title);
    const store = text(raw.store);
    return {platform: raw.platform, ...(title ? {title} : {}), ...(store ? {store} : {})};
}

// A store page without its query, locale or what follows the game's id: Epic opens /p/<slug> under
// any locale, Steam adds the game's name after /app/<id>.
export function pageIdentity(url: string): string | null {
    try {
        const {host, pathname} = new URL(url);
        const segments = pathname.toLowerCase().split("/").filter(Boolean);
        const hasLocale = segments.length > 1 && LOCALE_SEGMENT.test(segments[0]);
        const rest = hasLocale ? segments.slice(1) : segments;
        return `${host.toLowerCase()}/${rest.slice(0, 2).join("/")}`;
    } catch {
        return null;
    }
}

function comparableTitle(title: string): string {
    return title.toLocaleLowerCase().replace(/\s+/g, " ").trim();
}

// By title, else by the tab's address: a Prime Gaming offer page's heading can differ from the list's title.
export function findClaimedGame(games: readonly FreeGame[], claim: ClaimConfirmed, url: string | undefined): FreeGame | null {
    const ofPlatform = games.filter((game) => game.platform === claim.platform);
    const title = claim.title ? comparableTitle(claim.title) : null;
    const byTitle = title ? ofPlatform.find((game) => comparableTitle(game.title) === title) : undefined;
    if (byTitle) return byTitle;
    const page = url ? pageIdentity(url) : null;
    if (!page) return null;
    return ofPlatform.find((game) => pageIdentity(game.link) === page) ?? null;
}

export function claimRecord(claim: ClaimConfirmed, game: FreeGame | null, now: Date): ClaimRecord | null {
    const title = game?.title ?? claim.title;
    if (!title) return null;
    const store = claim.store ?? game?.store;
    return {
        title,
        platform: claim.platform,
        source: claim.platform,
        ...(store ? {store} : {}),
        ...(game?.link ? {link: game.link} : {}),
        ...(game?.img ? {img: game.img} : {}),
        claimedAt: now.toISOString(),
        claimMethod: "extension",
        status: "success",
    };
}

export function claimFailureRecord(
    claim: ClaimConfirmed,
    game: FreeGame | null,
    failureReason: string,
    now: Date,
): ClaimRecord | null {
    const record = claimRecord(claim, game, now);
    if (!record) return null;
    const reason = text(failureReason);
    return { ...record, status: "error", ...(reason ? {failureReason: reason} : {}) };
}

function recordKey(record: ClaimRecord): string {
    return `${record.platform}|${record.store ?? ""}|${comparableTitle(record.title)}`;
}

// A claim no listed game matched is always added: a redeem page without the game's name
// reports "GOG game" for every code.
export function addClaimRecord(history: readonly ClaimRecord[], record: ClaimRecord): ClaimRecord[] {
    const key = recordKey(record);
    const isListed = (entry: ClaimRecord) => entry.link !== undefined;
    if (isListed(record) && history.some((entry) => isListed(entry) && recordKey(entry) === key)) return history as ClaimRecord[];
    return [record, ...history].slice(0, CLAIM_HISTORY_LIMIT);
}

function isClaimRecord(value: unknown): value is Record<string, unknown> {
    if (typeof value !== "object" || value === null) return false;
    const raw = value as Record<string, unknown>;
    return typeof raw.title === "string" && isPlatform(raw.platform) && typeof raw.claimedAt === "string"
        && !Number.isNaN(Date.parse(raw.claimedAt));
}

function normalizeClaimRecord(value: unknown): ClaimRecord | null {
    if (!isClaimRecord(value)) return null;
    const raw = value;
    const status: ClaimStatus = raw.status === "error" ? "error" : "success";
    const failureReason = text(raw.failureReason);
    return {
        title: raw.title as string,
        platform: raw.platform as Platforms,
        source: isPlatform(raw.source) ? raw.source : raw.platform as Platforms,
        ...(text(raw.store) ? {store: text(raw.store)} : {}),
        ...(typeof raw.link === "string" ? {link: raw.link} : {}),
        ...(typeof raw.img === "string" ? {img: raw.img} : {}),
        claimedAt: raw.claimedAt as string,
        claimMethod: raw.claimMethod === "extension" ? "extension" : "unknown",
        status,
        ...(status === "error" && failureReason ? {failureReason} : {}),
    };
}

export function readClaimHistory(stored: unknown): ClaimRecord[] {
    return Array.isArray(stored)
        ? stored.map(normalizeClaimRecord).filter((record): record is ClaimRecord => record?.status === "success")
        : [];
}

export function readClaimFailures(stored: unknown): ClaimRecord[] {
    return Array.isArray(stored)
        ? stored.map(normalizeClaimRecord).filter((record): record is ClaimRecord => record?.status === "error")
        : [];
}

export function addClaimFailureRecord(history: readonly ClaimRecord[], record: ClaimRecord): ClaimRecord[] {
    return record.status === "error" ? [record, ...history].slice(0, CLAIM_HISTORY_LIMIT) : history as ClaimRecord[];
}

// Seeded on the update to 4.3 from what the lists mark claimed; older claims are only in the
// stores' own histories.
export function seedClaimHistory(listed: readonly FreeGame[], now: Date): ClaimRecord[] {
    return listed
        .filter((game) => game.claimed === true)
        .map((game): ClaimRecord | null => {
            const record = claimRecord({platform: game.platform}, game, now);
            return record ? {...record, claimMethod: "unknown" as const} : null;
        })
        .filter((record): record is ClaimRecord => record !== null)
        .reduceRight<ClaimRecord[]>((history, record) => addClaimRecord(history, record), []);
}

export interface MonthGroup {
    key: string;
    label: string;
    records: ClaimRecord[];
}

export function groupByMonth(history: readonly ClaimRecord[], locale: string): MonthGroup[] {
    return history.reduce<MonthGroup[]>((groups, record) => {
        const date = new Date(record.claimedAt);
        const key = `${date.getFullYear()}-${date.getMonth()}`;
        const last = groups.at(-1);
        if (last?.key === key) {
            return [...groups.slice(0, -1), {...last, records: [...last.records, record]}];
        }
        const label = date.toLocaleDateString(locale, {month: "long", year: "numeric"});
        return [...groups, {key, label, records: [record]}];
    }, []);
}

export function storeTotals(history: readonly ClaimRecord[]): Map<Platforms, number> {
    return history.reduce((totals, record) => new Map(totals).set(record.platform, (totals.get(record.platform) ?? 0) + 1),
        new Map<Platforms, number>());
}

// A cell a spreadsheet would read as a formula stays text.
function csvCell(value: string): string {
    const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
    return /[",\r\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

export function claimHistoryCsv(history: readonly ClaimRecord[], failures: readonly ClaimRecord[] = []): string {
    const events = [...history, ...failures].sort((a, b) => Date.parse(b.claimedAt) - Date.parse(a.claimedAt));
    const rows = events.map((record) => [
        record.claimedAt.slice(0, 10),
        record.status,
        record.source,
        record.store ?? record.platform,
        record.claimMethod,
        record.title,
        record.link ?? "",
        record.failureReason ?? "",
    ].map(csvCell).join(","));
    return ["date,status,source,store,claim_method,title,link,error", ...rows].join("\r\n");
}

// The Claimed tab's search field shows from this many entries; fewer fit on a screen or two.
export const CLAIMED_SEARCH_MIN = 20;

function searchable(text: string): string {
    return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase();
}

export function matchesTitleSearch(title: string, query: string): boolean {
    const wanted = searchable(query.trim());
    return wanted === "" || searchable(title).includes(wanted);
}
