export const MAGNT_WORKFLOW_PROVIDER = {
  id: "rea-workflow",
  name: "magnt composed investigation workflow",
  version: "1",
} as const;

export const ARTIFACT_GRAPH_PROVIDER = Object.freeze({
  id: "rea-artifact-graph",
  name: "magnt safe artifact graph provider",
  version: "1",
} as const);

export const MANAGED_STATIC_PROVIDER = Object.freeze({
  id: "rea-dotnet-static",
  name: "magnt managed static analysis provider",
  version: "1",
} as const);

export const PE_RESOURCES_PROVIDER = Object.freeze({
  id: "rea-pe-resources",
  name: "magnt PE resource parser",
  version: "1",
} as const);

export const WINDOWS_MINIDUMP_PROVIDER = Object.freeze({
  id: "rea-windows-minidump",
  name: "magnt Windows minidump parser",
  version: "1",
} as const);

export const PE_CERTIFICATES_PROVIDER = Object.freeze({
  id: "rea-pe-certificates",
  name: "magnt PE certificate parser",
  version: "1",
} as const);

export const PE_IMPORTS_PROVIDER = Object.freeze({
  id: "rea-pe-imports",
  name: "magnt PE import parser",
  version: "1",
} as const);

export const UNIFFI_LIBRARY_PROVIDER = Object.freeze({
  id: "rea-uniffi-library",
  name: "magnt UniFFI library reader",
  version: "1",
} as const);

export const WINDOWS_SHORTCUT_PROVIDER = Object.freeze({
  id: "rea-windows-shortcut",
  name: "magnt Windows shortcut parser",
  version: "1",
} as const);

export const DEVICETREE_PROVIDER = Object.freeze({
  id: "rea-devicetree",
  name: "magnt flattened devicetree parser",
  version: "1",
} as const);

export const ELF_NOTES_PROVIDER = Object.freeze({
  id: "rea-elf-notes",
  name: "magnt ELF note parser",
  version: "1",
} as const);

export const DWARF_UNITS_PROVIDER = Object.freeze({
  id: "rea-dwarf-units",
  name: "magnt DWARF compile-unit parser",
  version: "1",
} as const);

export const DELPHI_MAP_PROVIDER = Object.freeze({
  id: "rea-delphi-map",
  name: "magnt Delphi MAP parser",
  version: "1",
} as const);

export const NATIVE_TOOLCHAIN_PROVIDER = Object.freeze({
  id: "rea-native-toolchain",
  name: "magnt native toolchain marker search",
  version: "1",
} as const);

export const ELF_DEBUG_LINK_PROVIDER = Object.freeze({
  id: "rea-elf-debug-link",
  name: "magnt ELF debug-link parser",
  version: "1",
} as const);

export const ELF_UNWIND_RANGES_PROVIDER = Object.freeze({
  id: "rea-elf-unwind-ranges",
  name: "magnt ELF unwind range parser",
  version: "1",
} as const);

export const APPLE_IPS_PROVIDER = Object.freeze({
  id: "rea-apple-ips",
  name: "magnt Apple IPS parser",
  version: "1",
} as const);

export const PROVISIONING_PROFILE_PROVIDER = Object.freeze({
  id: "rea-provisioning-profile",
  name: "magnt Apple provisioning profile reader",
  version: "1",
} as const);

export const PRIVACY_MANIFEST_PROVIDER = Object.freeze({
  id: "rea-privacy-manifest",
  name: "magnt Apple privacy manifest reader",
  version: "1",
} as const);

export const KERNEL_MODULE_PROVIDER = Object.freeze({
  id: "rea-kernel-module",
  name: "magnt kernel module parser",
  version: "1",
} as const);

export const ELF_DEPENDENCIES_PROVIDER = Object.freeze({
  id: "rea-elf-dependencies",
  name: "magnt ELF dependency parser",
  version: "1",
} as const);

export const NATIVE_INITIALIZERS_PROVIDER = Object.freeze({
  id: "rea-native-initializers",
  name: "magnt ELF and Mach-O initializer parser",
  version: "1",
} as const);

export const KERNEL_BUILD_CONFIG_PROVIDER = Object.freeze({
  id: "rea-kernel-build-config",
  name: "magnt kernel build config parser",
  version: "1",
} as const);

export const BYTE_ENTROPY_PROVIDER = Object.freeze({
  id: "byte-entropy",
  name: "magnt byte entropy",
  version: "1",
} as const);

export const FILE_STRINGS_PROVIDER = Object.freeze({
  id: "file-strings",
  name: "magnt file strings",
  version: "1",
} as const);

export const NATIVE_EXPORTS_PROVIDER = Object.freeze({
  id: "rea-native-exports",
  name: "magnt PE/ELF export table reader",
  version: "1",
} as const);

export const MANAGED_WORKFLOW_PROVIDER = {
  id: "rea-dotnet-workflows",
  name: "magnt managed-code workflows",
  version: "1",
} as const;

export const APPLE_APPLICATION_PROVIDER = {
  id: "rea-apple-application",
  name: "magnt Apple application workflows",
  version: "1",
} as const;

export const ANDROID_APPLICATION_PROVIDER = {
  id: "rea-android-application",
  name: "magnt Android application workflows",
  version: "1",
} as const;

export const HARMONY_APPLICATION_PROVIDER = {
  id: "rea-harmony-application",
  name: "magnt HarmonyOS application workflows",
  version: "1",
} as const;

export const WEB_SCRIPT_EXPORT_PROVIDER = {
  id: "rea-web-script-export",
  name: "magnt captured script export",
  version: "1",
} as const;

export const JAVASCRIPT_APPLICATION_PROVIDER = {
  id: "rea-javascript-application",
  name: "magnt JavaScript application analyzer",
  version: "1",
} as const;

export const JAVASCRIPT_RUNTIME_RECONCILIATION_PROVIDER = {
  id: "rea-javascript-runtime-reconciliation",
  name: "magnt JavaScript runtime reconciliation",
  version: "1",
} as const;

export const ANALYSIS_VIEW_PROVIDER = {
  id: "magnt-analysis-view",
  name: "magnt analysis view projection",
  version: "1",
} as const;

export const JAVASCRIPT_APPLICATION_WORKFLOW_PROVIDER = {
  id: "rea-javascript-application-workflows",
  name: "magnt JavaScript application workflows",
  version: "1",
} as const;

export const BUNDLE_COMPARISON_PROVIDER = {
  id: "rea-bundle-comparison",
  name: "magnt Evidence bundle comparison",
  version: "1",
} as const;

export const CHANGED_BEHAVIOR_PROVIDER = {
  id: "rea-changed-behavior",
  name: "magnt changed behavior investigation",
  version: "1",
} as const;

export const CALL_PATH_PROVIDER = {
  id: "rea-call-path",
  name: "magnt call path reconstruction",
  version: "1",
} as const;

export const STATIC_RUNTIME_PROVIDER = {
  id: "rea-static-runtime-correlation",
  name: "magnt static/runtime correlation",
  version: "1",
} as const;

export const RECONSTRUCTION_PROVIDER = {
  id: "rea-reconstruction-verifier",
  name: "magnt reconstruction verifier",
  version: "1",
} as const;

export const MFC_CLASSES_PROVIDER = Object.freeze({
  id: "rea-mfc-classes",
  name: "magnt MFC runtime class reader",
  version: "1",
} as const);

export const PE_UNWIND_RANGES_PROVIDER = Object.freeze({
  id: "rea-pe-unwind-ranges",
  name: "magnt PE exception-directory parser",
  version: "1",
} as const);

export const MACHO_FUNCTION_STARTS_PROVIDER = Object.freeze({
  id: "rea-macho-function-starts",
  name: "magnt Mach-O function-start parser",
  version: "1",
} as const);

export const PE_LOAD_CONFIG_PROVIDER = Object.freeze({
  id: "rea-pe-load-config",
  name: "magnt PE TLS/load-config parser",
  version: "1",
} as const);

export const PE_OVERLAY_PROVIDER = Object.freeze({
  id: "rea-pe-overlay",
  name: "magnt PE overlay parser",
  version: "1",
} as const);

export const RELEASE_EXPOSURE_PROVIDER = Object.freeze({
  id: "rea-release-exposure",
  name: "magnt release exposure audit",
  version: "1",
} as const);

export const BINARY_HARDENING_PROVIDER = Object.freeze({
  id: "rea-binary-hardening",
  name: "magnt binary hardening parser",
  version: "1",
} as const);

export const ESP_NVS_PROVIDER = Object.freeze({
  id: "rea-esp-nvs",
  name: "magnt ESP-IDF NVS partition decoder",
  version: "1",
} as const);

export const FIRMWARE_ARCHITECTURE_CANDIDATES_PROVIDER = Object.freeze({
  id: "rea-firmware-architecture-candidates",
  name: "magnt firmware architecture candidate scanner",
  version: "1",
} as const);

export const FIRMWARE_MMIO_PROVIDER = Object.freeze({
  id: "rea-firmware-mmio",
  name: "magnt firmware MMIO access disassembler",
  version: "1",
} as const);

export const FIRMWARE_VECTOR_TABLE_PROVIDER = Object.freeze({
  id: "rea-firmware-vector-table",
  name: "magnt firmware vector table decoder",
  version: "1",
} as const);

export const SOLIDITY_SOURCE_MAP_PROVIDER = Object.freeze({
  id: "rea-solidity-source-map",
  name: "magnt offline Solidity source mapper",
  version: "1",
} as const);

export const SOLIDITY_METADATA_BINDING_PROVIDER = Object.freeze({
  id: "rea-solidity-metadata",
  name: "magnt offline Solidity metadata verifier",
  version: "1",
} as const);

export const SOLIDITY_ABI_PAYLOAD_PROVIDER = Object.freeze({
  id: "rea-solidity-abi-payload",
  name: "magnt offline Solidity ABI payload decoder",
  version: "1",
} as const);
