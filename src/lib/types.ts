
export interface Privilege {
    id: string
    privilege: string
}

export interface Role {
    id: string
    role_name: string
    privileges: Privilege[]
}

export type MeData = {
    user_id: string,
    user_name: string,
    role: Role
}

export type AuthData = {
  userId: string;
  userName: string
  role: string;
  privileges: string[];
}

export type SettingsValue = string;

/**
 * Набор пользовательских настроек, возвращаемый AuthService.
 * Известные ключи типизированы (language), новые настройки добавляются
 * на стороне сервера и доступны по произвольному ключу.
 */
export interface UserSettings {
    language?: SettingsValue;
    [key: string]: SettingsValue | undefined;
}

export type SettingKey = keyof UserSettings;

export type SettingsPatch = Record<string, SettingsValue>;

export interface SettingMeta {
    key: string;
    default: SettingsValue;
    allowed_values?: SettingsValue[] | null;
}

export interface SettingsMeta {
    settings: SettingMeta[];
}