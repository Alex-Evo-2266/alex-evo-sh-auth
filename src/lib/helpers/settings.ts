import type { AuthManager } from "./authManager";
import { apiFetch } from "./fatch";
import type { UserSettings, SettingsPatch, SettingsMeta } from "../types";

async function request(authManager: AuthManager, path: string, options: RequestInit = {}) {
    const resp = await apiFetch(authManager, `${authManager.config.authServer}/settings${path}`, options);
    if (!resp.ok) {
        const text = await resp.text();
        throw new Error(`Settings request failed (${resp.status}): ${text}`);
    }
    return resp;
}

export async function getSettings(authManager: AuthManager): Promise<UserSettings> {
    const resp = await request(authManager, "");
    return resp.json();
}

export async function getSetting(authManager: AuthManager, key: string): Promise<string> {
    const resp = await request(authManager, `/${encodeURIComponent(key)}`);
    const data = await resp.json();
    return data.value;
}

export async function getSettingsMeta(authManager: AuthManager): Promise<SettingsMeta> {
    const resp = await request(authManager, "/meta");
    return resp.json();
}

export async function updateSettings(authManager: AuthManager, patch: SettingsPatch): Promise<UserSettings> {
    const resp = await request(authManager, "", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings: patch }),
    });
    return resp.json();
}

export async function updateSetting(authManager: AuthManager, key: string, value: string): Promise<UserSettings> {
    const resp = await request(authManager, `/${encodeURIComponent(key)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value }),
    });
    return resp.json();
}

/**
 * Фабрика клиентского API настроек. Позволяет другим сервисам работать
 * с настройками в стиле:
 *
 *   const settingsApi = createSettingsApi(authManager);
 *   const language = await settingsApi.getSetting("language");
 *   await settingsApi.updateSettings({ language: "en" });
 */
export function createSettingsApi(authManager: AuthManager) {
    return {
        getSettings: () => getSettings(authManager),
        getSetting: (key: string) => getSetting(authManager, key),
        getSettingsMeta: () => getSettingsMeta(authManager),
        updateSettings: (patch: SettingsPatch) => updateSettings(authManager, patch),
        updateSetting: (key: string, value: string) => updateSetting(authManager, key, value),
        /** Удобный способ получить текущий язык интерфейса. */
        getLanguage: () => getSetting(authManager, "language"),
    };
}
