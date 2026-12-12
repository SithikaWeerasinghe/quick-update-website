import { site } from "./site";

type ReleaseMetadata = {
  version: string;
  installerFilename: string;
  fileSizeBytes: number;
  sha256: string;
  releasePageUrl: string;
  installerUrl: string;
  codeSigning: "signed" | "unsigned";
};

type ReleaseConfig = { platform: string } & (
  | ({ status: "on-hold" } & { [Key in keyof ReleaseMetadata]: null })
  | ({ status: "approved" } & ReleaseMetadata)
);

export function validateRelease(config: ReleaseConfig): ReleaseConfig {
  if (config.status === "on-hold") return config;

  const releasePrefix = site.github + "/releases/";
  const tag = config.releasePageUrl.slice((releasePrefix + "tag/").length);
  if (
    !config.version.trim() ||
    !config.platform.trim() ||
    !config.releasePageUrl.startsWith(releasePrefix + "tag/") ||
    !/^[A-Za-z0-9._-]+$/.test(tag) ||
    tag === "." ||
    tag === ".." ||
    !/^[A-Za-z0-9._-]+\.exe$/i.test(config.installerFilename) ||
    config.installerUrl !== releasePrefix + "download/" + tag + "/" + config.installerFilename ||
    !Number.isSafeInteger(config.fileSizeBytes) ||
    config.fileSizeBytes <= 0 ||
    !/^[a-f0-9]{64}$/i.test(config.sha256) ||
    !["signed", "unsigned"].includes(config.codeSigning)
  ) {
    throw new Error("The approved release requires complete metadata and matching official GitHub URLs.");
  }

  return config;
}

export const release = validateRelease({
  status: "on-hold",
  platform: "Windows x64",
  version: null,
  installerFilename: null,
  fileSizeBytes: null,
  sha256: null,
  releasePageUrl: null,
  installerUrl: null,
  codeSigning: null,
});
