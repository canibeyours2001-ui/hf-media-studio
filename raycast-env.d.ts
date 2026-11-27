/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Primary Hugging Face Token - Use a dedicated, least-privilege Hugging Face token. Enable billing read only if you want quota reporting. */
  "token"?: string,
  /** Output Folder - Leave empty to use Downloads/HF Media Studio */
  "output"?: string,
  /** HF Token 2 - Optional authorized account profile */
  "token2"?: string,
  /** HF Token 3 - Optional authorized account profile */
  "token3"?: string,
  /** HF Token 4 - Optional authorized account profile */
  "token4"?: string,
  /** HF Token 5 - Optional authorized account profile */
  "token5"?: string,
  /** Active HF Profile - Select an authorized account. Quota exhaustion is not retried across accounts. */
  "activeProfile": "token" | "token2" | "token3" | "token4" | "token5" | "guest"
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `generate-image` command */
  export type GenerateImage = ExtensionPreferences & {}
  /** Preferences accessible in the `generate-audio` command */
  export type GenerateAudio = ExtensionPreferences & {}
  /** Preferences accessible in the `generate-music` command */
  export type GenerateMusic = ExtensionPreferences & {}
  /** Preferences accessible in the `remove-background` command */
  export type RemoveBackground = ExtensionPreferences & {}
  /** Preferences accessible in the `history` command */
  export type History = ExtensionPreferences & {}
  /** Preferences accessible in the `ai-toolbox` command */
  export type AiToolbox = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `generate-image` command */
  export type GenerateImage = {}
  /** Arguments passed to the `generate-audio` command */
  export type GenerateAudio = {}
  /** Arguments passed to the `generate-music` command */
  export type GenerateMusic = {}
  /** Arguments passed to the `remove-background` command */
  export type RemoveBackground = {}
  /** Arguments passed to the `history` command */
  export type History = {}
  /** Arguments passed to the `ai-toolbox` command */
  export type AiToolbox = {}
}

