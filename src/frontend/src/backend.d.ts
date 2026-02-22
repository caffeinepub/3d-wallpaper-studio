import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type WallpaperPreset = Uint8Array;
export interface backendInterface {
    getAllPresetOwners(): Promise<Array<Principal>>;
    getPreset(): Promise<WallpaperPreset>;
    isPresetStored(): Promise<boolean>;
    isPresetStoredFor(presetOwner: Principal): Promise<boolean>;
    storePreset(preset: WallpaperPreset): Promise<void>;
}
