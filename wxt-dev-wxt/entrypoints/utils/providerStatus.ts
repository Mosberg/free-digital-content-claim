export type DiscoveryProviderStatus = "on" | "off" | "access-missing";

export function discoveryProviderStatus(enabled: boolean, accessGranted: boolean): DiscoveryProviderStatus {
    if (!enabled) return "off";
    return accessGranted ? "on" : "access-missing";
}
