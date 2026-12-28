# Changelog

## 8.0.0

- **Breaking** This project is now called magnt. The command is `magnt`, the package is `magnt`, settings start with `MAGNT_`, the user configuration file is `magnt.json`, and agents see an MCP server named `magnt`. Settings, registrations and caches made for REA are not read or changed; run `magnt setup` once.

- **Breaking** Installs and updates come from this repository's GitHub releases instead of the npm registry. See the [installation guide](docs/getting-started/installation.md).

- Changes made before the rename follow, in their original wording.

- Read Unity 2018 `global-metadata.dat` files with the older version 24 layouts (272-byte header). `inspect_il2cpp_metadata` names the layout in `version_layout`; linking a binary to these files is not supported yet. #25537.

- Stop validating a retained Protobuf descriptor report when MCP cancels a summary request. The original report remains available. #1065.

- Stop validating and summarizing a retained OCI image layout when MCP cancels the request. The original report remains available. #1065.

- Stop validating and counting the files in a retained desktop directory when MCP cancels a summary request. The original report remains available. #1065.
- Report malformed PE export directories when a required address, name, or ordinal table has a zero RVA. The failure names the field and its file offset. #25678. Thanks @2SinceJuly.

- Read the ARM64 PE exception directory in `inspect_pe_unwind_ranges`, with the packed or `.xdata` unwind fields of each entry. Packed entries have no unwind record, so `unwind_rva` can now be `null`, as can `end_rva` when an entry cannot be decoded. #25011.

- Identify the application and its state directories in desktop entries that use a qualified Flatpak reference. #25651. Thanks @2SinceJuly.

- Include event counts and continuation offsets in CSV and TSV output from EVTX and .NET trace inspection. #25669. Thanks @ShuaixinHuang.

- **Breaking** Repeated `--filter-output` paths to one field now return the same value as a single selector. Scripts that use the former object wrapper should read the selected value directly. CSV and TSV accept repeated paths to one collection. #25631. Thanks @ShuaixinHuang.

- Report the saved snapshot path when a batch is cancelled after publication.

- Distinguish Go string literals omitted by an output limit from incomplete string discovery in retained Evidence views.

- Report partial Debian package coverage when the first control paragraph lacks a package name, version, or architecture. #25665. Thanks @ShuaixinHuang.

- Avoid reporting a possible continuation in `inspect-file-strings` when the visible byte of a split UTF-16 code unit rules out a printable character.

- Read positive zero-padded PAX record lengths in TAR and Debian packages, including archives written by OCaml tar. #25657. Thanks @2SinceJuly.

- Recognize sparse TAR members marked by `SCHILY.realsize` or `SUN.holesdata` so archive and Debian package inspection avoid reporting their stored bytes as complete files. #25613. Thanks @ShuaixinHuang.

- Honor cancellation while Go binary and PE resource inspections wait for an earlier file handle to close. The existing cleanup continues.

- Omit empty .NET runtime and native group markers from desktop file inventories. #25638. Thanks @ShuaixinHuang.

- Stop validating a retained SQLite report when MCP cancels a summary request. The original report remains available. #1065.

- Preserve pre-1970 modification times in Qt resource inventories for standalone and embedded resources. #25675. Thanks @2SinceJuly.

- Compare non-interlaced 8-bit grayscale PNGs with RGB screenshots while preserving alpha and grayscale transparency keys. #25607. Thanks @ShuaixinHuang.

- Keep a Copilot project server visible beside invalid entries. Update owned registrations in place and remove only REA-owned entries when a file uses both top-level and wrapped servers. #25635.

- Resolve local Electron renderer URLs with backslashes in the query or fragment while keeping the original URL in the report. #829.

- Preserve the exclusive upper OS version in macOS installer package reports when a Distribution declares `before`. #25674. Thanks @2SinceJuly.

- Protect duplicate settings in `rea.json` from being dropped during an edit. Keep one declaration of the named setting, then retry the original `rea config` command. #25585. Thanks @ShuaixinHuang.

- **Breaking** `rea config --set` refuses conflicting values for the same setting before writing `rea.json`. Pass one intended value per setting. #25619. Thanks @ShuaixinHuang.

- Keep the final SQLite row count in desktop task drafts after bulk edits. #25693. Thanks @ShuaixinHuang.

- Compare complete SQLite rows after a primary key migration so generated desktop task checks detect the actual row edits. Reuse row counts for values such as BLOBs. #25673. Thanks @ShuaixinHuang.

- Report Maven POM dependency versions written as `LATEST` or `RELEASE` as dynamic selectors, preserving the authored values. #25667. Thanks @2SinceJuly.

- Report the offending byte offset in structured DfuSe image errors from artifact inspection and extraction. #25670. Thanks @2SinceJuly.

- Report a WebAssembly module-name subsection with a missing length as uninterpretable while retaining the core inspection and WAT.
- Report WebAssembly debug-name maps with a missing entry count as uninterpretable while retaining decoded module names, core inspection, and WAT.

- Capture the screen of Android devices with several displays when `screencap` prints a warning before the PNG. `limitations` notes the notice and `raw_result.screencap_notice` holds its full text.

- Run hosted artifact and provider checks when their shared fixture or cleanup helpers change. The Apple formats job also runs for changes to its bundle fixture, artifact scope, or file digest helper. #740.

- Run real JVM source verification when its CLI launcher, fixture, cleanup, complete Evidence, or Windows process ownership code changes. #740.

- Run hosted Ghidra checks when the Xtensa fixture toolchain or the ARM and Xtensa verifier interruption helper changes. #740.

- Run the hosted Apple formats checks when their keyed archive, asset catalog, dispatch, or Interface Builder fixtures change. #740.

- Run real Chrome source-map verification when a source-map parser changes. #740.

- Run native MCP registration and JVM source verification when the Windows cross-compiler action changes. #740.

- Run the CLI and MCP inspection tests when the VSIX parser changes. #2190.

- Run CLI and MCP acceptance tests for saved Kubernetes audit logs when their reader changes. #2190.

- Run hosted checks that use the checkout CLI when its launcher changes, including Go, browser and packet capture verification. #2190.

- Stop projecting JVM debug tables when MCP cancels `inspect_jvm_debug_metadata`, including during the local-variable scan of one method. #1065.

- Apply the configured archive member limit when inspecting JVM debug metadata from a JAR. The error identifies `artifact.member_count` and how to raise it.

- Report partial coverage for truncated JVM debug tables while retaining readable rows. Report unmatched type entries only when the local-variable table is complete. #12709.

- Run real JVM archive verification when the debug metadata CLI command or shared CLI and MCP service wiring changes. #740.

- Run real JVM archive verification when the shared debug metadata tool contract changes. #740.

- Run real JVM class identity checks when the artifact CLI command, shared artifact tool contracts, or the ZIP fixture that packages the compiled classes change. #740.

- Warn MCP clients at startup when their scope prevents listing Unknowns and exporting Evidence bundles. Restarting to add `session` loses unsaved history. #8682.

- Let setup and `rea mcp add` register REA in supported JSONC client files that contain only comments. Keep the notes, line endings and original backup. #25570. Thanks @ShuaixinHuang.

- Require a value immediately after each spaced `rea mcp add` option. If a global output or timing flag separates the two, report the missing value before writing client settings. #25517. Thanks @ShuaixinHuang.

- Preserve existing YAML prompt values when setting up or uninstalling REA in Hermes, Goose, and DeepSeek Harness. #25391. Thanks @ShuaixinHuang.

- Stop LM Studio setup and uninstall when the home pointer is unreadable or its link has no target. Repair the pointer to select the intended profile before retrying. #25610. Thanks @ShuaixinHuang.

- Distinguish Python framework availability from other Hopper script failures in macOS startup timeout guidance. #7954.

- Run the public CLI and MCP archive acceptance tests when the Unix AR reader changes. #2190.

- Read POSIX archives whose GNU tar folder lists (`tar -g`), volume label (`-V`) or volume file name (`-M`) are not UTF-8. REA stopped at the first such record. #25281. Thanks @Plastic-time.

- Report newer Android sparse minor versions as unknown inventory coverage while keeping the decoded fields and expanded image readable. #25009. Thanks @XiaoBinGan.
- Read Git path inventories larger than the default Node.js subprocess buffer when planning CI. #24326. Thanks @MalikAhed.

- Run real Android CLI and MCP verification on Linux and Windows x64 when Android provider or verifier inputs change. #740.
- Use `binary-ninja` to inspect a file already open in the Binary Ninja GUI. REA checks the file identity, reads code across page boundaries and restores the previous view when the session closes. GUI provider. Thanks @ewrogers, @BigLongs0 and @coygeek.

- Set `REA_GHIDRA_DIAGNOSTICS_DIR` to keep Ghidra logs after a session closes. A manifest records which logs were saved, incomplete or unavailable. #8199.
- Report optional Cargo development dependencies as invalid declarations. Keep the dependency and its source location in the manifest report. #25573. Thanks @ShuaixinHuang.

- Count the resolver reported by `inspect_cargo_manifest` against its retained fact budget. #25616. Thanks @2SinceJuly.

- Identify Maven POM and OpenAPI JSON files by content in `inspect-artifact` and suggest the matching reader, even when the files have been renamed.
- Set the retained-facts allowance for local OpenAPI and GraphQL inspection with `max_fact_bytes`. #14237.

- Show the required size or known lower bound separately from the next action when an artifact reader reaches a limit. The CLI names the matching `--artifact-limits` flag. #4815.

- Stop calling a linker `.map` file a JavaScript source map in `inspect-artifact`. REA linked `app.map` from GNU ld or LLD to the program beside it as if it mapped JavaScript source. Opened on its own, such a file is now refused as an unsupported format, as any other text file is. #25383. Thanks @Plastic-time.

- Report the fixed input ceiling when a YARA rule or scanned file exceeds 64 GiB. Within that ceiling, the error gives the measured size for retry. #25554. Thanks @2SinceJuly.

- Report the fixed 4 GiB input ceiling for Electron fuse inspection when the file exceeds it. Give the exact retry size for files within the ceiling. #25591. Thanks @2SinceJuly.

- Report when ELF, DWARF, native toolchain and package readers can retry with an exact file size. Inputs above a reader’s maximum get a fixed limit, including Windows minidumps. #11456.

- Stop reading devicetree structure and deriving references when MCP cancels `inspect_devicetree`. #1065.

- Report the observed file size when `inspect_devicetree` reaches its byte budget. Give the exact retry size when the file fits within the supported ceiling, and show the fixed ceiling when it exceeds it. #25488. Thanks @2SinceJuly.

- Keep Flutter libraries whose APK records `.` as the ABI visible to `identify_flutter_build` and selectable in `inspect_dart_aot`. Apply the library path limit to the recorded member name.
- List and extract the QML files, images and other resources inside programs and libraries built with Qt, and in `.rcc` files. `inspect-artifact` and `extract-artifact` read them without Qt and without running the program. #3630.

- Report unknown inventory coverage when a Bink 2 file declares zero frames, width or height. The offset table and any readable frame bytes stay available. #25551. Thanks @2SinceJuly.
- Report unknown Bink 2 coverage when the largest declared frame exceeds the frame data after the offset table. Trailing bytes do not count toward that space. #25731 by [@ShuaixinHuang](https://github.com/ShuaixinHuang).

- Report Anvil sector allocations that extend past the end of the file while retaining intact chunk payloads. #24667. Thanks @XiaoBinGan.
- Report unknown bFLT coverage for unrecognized revisions or flags used by the format. Preserve coverage when a revision 2 loader ignores stored flags.

- Open MIPS32 debug files in `inspect-artifact` when `objcopy --only-keep-debug` removed the bytes of their ABI flags record. The flags stay unknown. #25284. Thanks @Plastic-time.

- Analyze more MIPS router and camera programs with Ghidra: executables and shared libraries that declare the o32 ABI for MIPS-I, MIPS-II or MIPS32 Release 1. For these ISAs and Release 2, also open files that don't say how they pass floating-point values. #25526. Thanks @Entrpi.

- Load only the managed commands needed for inspection or Evidence workflows. Schema requests and missing-input errors now skip unrelated output schemas. #15080.

- Give IL2CPP metadata and companion binaries their own file-size ceilings. Report the observed size and offer an exact retry when the selected file fits within its ceiling. #25492. Thanks @2SinceJuly.

- Run CLI input-limit checks when IL2CPP file-size budgets or their provider change. #2190.

- Report a Windows event log without records as complete. REA called it `partial` because Windows writes `-1` as the record identifiers of an empty chunk. #25283. Thanks @Plastic-time.
- Reject NRO segments that overlap only part of the header or claim it as data. Keep homebrew text that starts at offset zero and includes the complete header. Thanks @XiaoBinGan.

- Keep angle brackets, backticks and other literal punctuation in the argument and option examples shown by rendered CLI Markdown manifests. #25514. Thanks @ShuaixinHuang.

- Validate shared command examples only when requested and reuse the result for later tool listings. #15080.

- Keep the regions of an Intel HEX or S-record image when other content follows its termination record. Coverage is `unknown` and a limitation names the first such line. Previously REA refused the file. #25285. Thanks @Plastic-time.

- Start a managed-only session without loading Ghidra, Hopper, IDA and Kuna implementations. #15080.

- Name the MFC base classes of programs built with MFC 4.2, such as `mmc.exe` and `eudcedit.exe`, and list the classes that `inspect-mfc-classes` left out of `mfc42u.dll` and the 64-bit `certmgr.dll`. #25376. Thanks @Plastic-time.

- Skip building JavaScript comparison examples when a CLI or MCP session does not request them. #15080.

- Reuse completed size checks when linking and reading the same immutable MCP Evidence. Each read still checks the session and its current response limits. #1065.
- Honor MCP cancellation that arrives while sizing the final part of a retained Evidence read. The retained record stays available for another request. #1065.
- Stop indexing retained Evidence when an operation-filtered MCP summary or record request is cancelled. A retry rebuilds the index and returns the complete counts. #1065.
- Honor MCP cancellation queued during the last encoding chunk of an immutable tool reply or a typed error. Saved Evidence remains available on retry. #1065.
- Stop validating and ranking a retained managed-feature inventory when MCP cancels the summary. The original Evidence remains available. #1065.

- Stop scanning retained Python wheel contents when an MCP summary is cancelled. Retrying returns the complete counts for the same Evidence. #1065.

- Report the file offset and command-local byte counts for incomplete Mach-O segment headers and section tables during Apple metadata selection.

- Return an `invalid_request` error with the tool name, validation details and a recovery action when a served environment rejects MCP arguments. Replay answers and errors keep their target-content marker. #18939.

- Report missing or invalid MCP tool output as `unreadable_output` with the tool name and a recovery action. #18939

- Add `views` to a custom MCP tool selection to page saved results without loading the entire application family. Existing packs keep the same tools. #1065.

- Read short symbolic links with large or separately stored extended attributes in ext4 images that use `bigalloc` or `ea_inode`. REA showed a wrong target or could not read it. #25374. Thanks @Plastic-time.

- Read GGUF models with tensor names longer than 64 bytes, such as Stable Diffusion checkpoints converted by stable-diffusion.cpp. REA called these files malformed. #25421. Thanks @Plastic-time.

- Report supported quantized PyTorch weights and their storage spans. Keep readable per-channel scales and zero points when the weight layout is unknown. #25581. Thanks @ShuaixinHuang.

- Shorten the shared MCP `detail` guidance and keep the paging instructions for retained Evidence. #13302.

- Preserve source parameters when the first row of a retained Evidence array fits the page allowance with those parameters. #1065.

- Flag conflicting KTX and KTX2 face declarations while keeping readable mip levels, including the single stored level of a paletted KTX texture. #25567. Thanks @2SinceJuly.

- Read a HAR file that Chrome or Edge DevTools saved before a page finished loading. REA refused the whole file because its page load time was `null`. #25306. Thanks @Plastic-time.
- Report the exact input size when a Rust binary exceeds its inspection limit so CLI and MCP callers can retry at that size.

- Report the available and declared file bytes for truncated ELF export tables when the size can be represented exactly.

- Report the true file extent when a .NET `.resources` header field extends past the end of the file, even when a smaller header read is configured. #12709.

- Open ext4 images that combine `bigalloc` with 1 KiB blocks. REA took a wrong block for the group descriptors and refused the image. #25375. Thanks @Plastic-time.

- Keep MCP Evidence recovery within the connection's input allowance and offer bundle export when paging cannot fit. #1065.
- Read WPF documents whose merged dictionary holds an inline style without a leading `x:Key`. The .NET Framework compiler writes a dictionary key without a value for them, and `inspect-baml` refused the whole document. #25435. Thanks @Plastic-time.

- Keep completed MCP comparison Evidence recoverable after cancellation and report any failed source retention separately. #1065.
- Report complete initializer coverage for ELF object files built with compressed debug sections (`gcc -g -gz`). `inspect-native-initializers` checked debug relocations against the compressed size and could report `unknown`. #25297. Thanks @Plastic-time.
- Read BEAM modules that Erlang stores compressed with gzip, as in stripped releases. `inspect-erlang-beam` called these files malformed. Reports give the decompressed module's offsets, size and SHA-256. Errors identify any offset measured in decompressed bytes. #25426. Thanks @Plastic-time.

- Keep Unicode characters intact when shortening an MCP error preview, including when only a smaller preview fits the response budget. #18939.
- List both leaves when a PE file repeats a resource language, as in Microsoft's signed `System.ValueTuple.dll`. `inspect-pe-resources` refused the whole file. #25299. Thanks @Plastic-time.
- Open Nintendo DS homebrew that ndstool packs with a 0x200-byte header. REA called these ROMs an unsupported format because ndstool writes a loader where the Nintendo logo goes. #25432. Thanks @Plastic-time.

- Skip remeasuring omitted diagnostics once a CLI or MCP error summary meets its schema. #1065.

- Read mitmproxy 12.2.3, 12.3.1 and 12.3.2 HAR files that contain a failed request, such as a refused connection or a failed DNS lookup, in `inspect-web-network-capture`. #25377. Thanks @Plastic-time.

- Read Playwright 1.64.1, 1.65.1 and 1.65.2 `recordHar` files that hold a WebSocket, an open event stream or an unfinished request, and files from `mode: "minimal"`. Their unmeasured times are `-1`, and one such entry made REA refuse the whole file. #25313. Thanks @Plastic-time.

- Stop measuring forwarded build screenshots when the MCP client cancels the request.

- Compare long or high-density screenshots with `compare_web_screenshots` by raising `max_working_memory_bytes` above the 256 MiB default, up to 2 GiB. When the pair needs more than 2 GiB, capture smaller screenshots or compare fewer regions. #14234.
- Stop encoding large MCP error replies when the client cancels the request. #1065.
- Report the exact file size needed to retry BEAM and V8 code cache inspections, and flag files beyond the largest accepted parameter as fixed limits.

- Stop encoding MCP replies with known metadata when the client cancels. The complete Evidence remains available in the session. #1065.
- Keep available partial Evidence when an MCP request is cancelled and skip building a summary or error report for the cancelled reply. #1065.
- Stop sizing errors with partial Evidence when the MCP caller cancels, while keeping the recorded Evidence recoverable. #1065.
- Stop sizing resource links when an MCP caller cancels after the error Evidence is recorded. The complete error remains available in the session. #1065.
- Stop ranking inline Evidence omissions in oversized MCP error replies when the caller cancels. #1065.
- Stop building a binary-layout name index when MCP cancels an exact-name lookup. The retained layout remains available for retry. #1065.
- Stop validating retained bundle comparison and file strings pages when the MCP request is cancelled. #1065.
- Stop authenticating embedded Evidence records when opening a snapshot is cancelled. The prior target and investigation stay available. #1065.
- Honor cancellation while preparing an authenticated Evidence import. The investigation changes only after the complete import is ready to commit. #1065.

- Honor cancellation while building the retained Evidence manifest for `close_binary` with a snapshot. A retry can save the full snapshot before closing the target. #1065.
- Honor cancellation while selecting a target's Evidence for a saved snapshot, including when the session's Evidence manifest is already cached. #1065.
- Stop validating bundle comparison summaries when an MCP caller cancels. The comparison stays available for a later read. #1065.
- Stop validating file-string summaries when the MCP caller cancels. The completed string inventory remains available in the session. #1065.
- Stop filtering retained managed member rows when an MCP request is cancelled. The original member Evidence stays available for retry. #1065.
- Stop indexing LabVIEW sections when MCP cancels a page request. The retained report remains available for retry. #1065.
- Stop scanning filtered MCP inventory pages when the request is cancelled. The source Evidence remains available. #1065.
- Stop building retained MCP inventory occurrence pages when the request is cancelled, including pages without a sort or filter. The original inventory stays available. #1065.
- Stop preparing filtered MCP extraction pages when the request is cancelled. The recorded extraction remains available. #1065.
- Stop preparing retained MCP extraction pages and inventory collections when the request is cancelled. The original extraction or inventory Evidence stays available. #1065.
- Stop decoding BAML records when an MCP request is cancelled. The verified file identity remains available. #1065.

- Stop validating and counting BAML elements when MCP cancels a retained summary. The saved document report remains available for another request. #1065.
- Stop building an MCP summary if the request is cancelled after its producer finishes, including saved web capture and binary layout inspection. The completed Evidence remains recoverable. #1065.
- Stop preparing MCP tool catalog and completion replies if the client cancels before they are sent. #1065.

- Stop adding workflow questions when a request is cancelled. Keep the completed Evidence and report how many questions were already recorded. #1065.

- Keep completed investigation Evidence without adding a new Unknown when an MCP client cancels during final progress. #1065.
- Stop sizing oversized MCP errors on cancellation and skip recording a new failure report for the cancelled reply. #1065.
- Stop sizing full or partial Evidence for a budgeted summary when the MCP request is cancelled. The original Evidence remains recoverable. #1065.

- Stop sizing a large MCP error reply when the request is cancelled, before saving an Evidence record for the undelivered error. #1065.
- Stop an MCP `tools/list` reply if the client cancels while REA creates or checks the page cursor. #1065.

- Stop converting the remaining tool schemas when an MCP client cancels an on-demand discovery. The cancelled request leaves tool visibility unchanged. #1065.

- Stop sizing an MCP tool catalog page if the client cancels during pagination, including while sizing one large tool definition. #1065.
- Skip retrying a previous MCP HTTP session's cleanup when a client cancels its queued connection request. #1065.
- Stop encoding a `list_unknowns` reply when the MCP request is cancelled. The recorded Unknowns remain available. #1065.
- Stop validating retained file-string rows when an automatic MCP summary is cancelled. The full string results remain recoverable. #1065.
- Honor cancellation while authenticating records in a saved Evidence bundle. An interrupted import leaves the session's retained records intact and can be retried. #1065

- Stop building retained Evidence snapshots when a full bundle request or reconstruction verification is cancelled. #1065.
- Import historical Evidence and Unknown revisions from a validated analysis snapshot without reopening the target. #8655.
- Stop checking missing direct links when an MCP Evidence record request is cancelled. #1065.
- Stop inventory validation and occurrence counting when an MCP inventory summary is cancelled. The retained inventory stays available. #1065.

- Retrieve a completed file inventory by Evidence ID when MCP `inspect_artifact` reports that its inspection session could not close. #740.
- Retry retained MCP artifact cleanup when closing a binary. If cleanup is still incomplete, the result names the resources and how to retry. Published files and investigation Evidence remain available. #740.
- Run the dependent verifier workflows when the shared command runner changes, including the separate JVM source workflow. #740.

- Run packet, web network, and signal capture verification when their shared fixture helpers change. #2190.
- Keep completed directory inventory recoverable when MCP `inspect_artifact` is cancelled during reader cleanup or reports a reader close failure. #740.
- Leave the destination unchanged when snapshot publication is cancelled before it starts. MCP `close_binary` keeps the document open in this case. #740.
- Run browser and source-map verification when the shared browser provider factory or CLI adapter changes. #740.
- Run browser, web runtime, and source-map verification when the shared Chrome fixture launcher changes. #740.
- Require Windows packet-capture stub checks when the Windows batch fixtures change. #2190.
- Measure incomplete Node.js SEA section tables within their Mach-O segment command, including when the carrier is a universal binary.
- Report the offset and available bytes when a Node.js SEA Mach-O load command header is incomplete, and flag invalid command framing as malformed. #25516. Thanks @2SinceJuly.

- Stop `inspect_artifact` before path classification if the request is already cancelled, or before opening a file or scanning a directory if cancellation arrives during classification. #1065.
- Stop validating and counting extracted files for cancelled requests for MCP extraction summaries. The complete extraction remains available. #1065.
- Run hosted Chrome runtime and source-map checks when their CDP provider, shared provider operations, connection, or target schema changes. #740.
- Run hosted Chrome browser checks when the HTTP fixture helper used by the request and network verifiers changes. #740.

- Name each instance of a CMSIS-SVD register array in `inspect_firmware_mmio` for split-immediate architectures, such as `CH0` and `CH1` for `CH%s`. Before, the first instance was named `CH%s` and the others had no register name. Thanks @keithdawson.

- Keep CMSIS-SVD register expansion finite when a derived cluster refers to an ancestor, with ancestry storage proportional to nesting depth. #23591. Thanks @Unknown420-alt and @keithdawson.
- Report the fixed input size ceilings for firmware architecture candidates, MMIO, and vector tables when the image exceeds the tool's largest accepted file budget. #25498. Thanks @2SinceJuly.

- Keep the interrupt name in a firmware vector table when multiple CMSIS-SVD peripherals agree on it. Leave the peripheral unspecified and report conflicting names as ambiguous. #24617. Thanks @AryanGurav106.
- Identify the PE signature and COFF header, section table or mapped section that exceeds the file, including its offset and byte counts.

- Report lower bounds when a PE resource walk stops early, and give an exact entry-budget retry only when the full inventory count is known and fits the ceiling. #25533. Thanks @2SinceJuly.

- Report unknown inventory coverage when a PS-X EXE has nonzero reserved header bytes. Available header and text members remain readable. #24719. Thanks @XiaoBinGan.

- Report the recorded Delphi MAP program entry coordinate and its line in the MAP, including the first conflicting declaration if present. #2373

- Read recorded Delphi MAP segment lengths, module names, and attributes with `inspect_delphi_map` or `rea inspect-delphi-map --collection segments`. #2373.

- Read the Delphi MAP linker segment summary with `rea inspect-delphi-map --collection segment_summary`. Each row preserves its recorded start, length, name, class, and MAP line. #2373.

- Keep later source locations on a Delphi MAP line when a malformed line number or coordinate leaves the pair boundaries clear. #2373.

- Check for cancellation while reading source line mappings packed onto a single Delphi MAP line. #2373.

- See what a macOS app runs in the background and who may talk to its helpers. Give `project_apple_application_graph` the app's `artifact_path` to list its declared launchd jobs, Mach and XPC services, privileged helpers with both signing requirements, login items and system extensions. Unreadable declarations are reported as unknown. Works on any operating system. #4303.
- Find all code that uses a table, structure or string, not only code that refers to its first byte. `procedure_references` takes a `size` in bytes for incoming references (`--size` in the CLI) and keeps the exact target of each one. Ghidra only. #8569.
- Check an app's privacy manifests on any operating system. `inspect_privacy_manifests` (`rea inspect-privacy-manifests`) finds every `PrivacyInfo.xcprivacy` in an app or IPA, reports keys and values that Apple does not accept, and lists the required-reason APIs that each executable imports without a declaration. #4304.

- Require an observed OS build for the rollback fixture verifier to pass. A blank build, nonzero exit or timeout from the macOS build probe leaves the file and process cleanup results available. #382.
- Run the SQLite compatibility matrix when its test runner, project list, or Vitest configuration changes. #740.
- Run hosted Go binary verification when its cleanup lease, fixture, or release helper changes. #740.
- Run AgentEnv verification when its verifier loading and workspace helpers change. Run AgentEnv, package, browser, source-map and Apple verification when the shared package command helpers change. #740.

- Follow setup, approval, Doctor and maintenance in order in the installation guide, with commands for both npx and installed copies. #2156.
- Start the CLI on supported Node.js releases with valid build metadata. #25250.
- Show how to compare a historical JavaScript source tree with a current application using the CLI. #2156.

- Tell callers to ask the JEB project owner to close the active project when the engine requires it before opening another project. #15319.

- Link JNA and UniFFI bindings in Android apps to their native exports. `inspect_android_jni_bindings` reads which library each binding class passes to JNA and matches its methods by name, so Rust libraries without `Java_*` exports are covered. #4447.
- Keep the exports of an Android native library when its JNI table scan reaches a limit. Before, large Rust libraries were reported as failed. #4447.
- Preserve the measured Mach-O header and load-command byte counts in both buffered and positional binary image inspection.

- List the code that uses an Objective-C `@"literal"` in `trace_feature` and `rea trace`. Before, the trace stopped at the data record between the code and the text. #5344.

- Report the payload offset and available and required bytes for a truncated Windows minidump Memory64 range when its file offset and length are exact.

- List code in `trace_feature` and `rea trace` that uses the end of a longer string, with Ghidra. The trace excludes terminators and offsets inside encoded characters. #8569.

- Find a known function in another build. `derive_byte_signature` (`rea derive-byte-signature`) builds a unique byte pattern with address bytes left open, ready for `search_bytes`. Ghidra only. #4395.

- Stop JavaScript application analysis during HTML parsing and script discovery when the client cancels, and retain observations from completed files.
- Stop resolving a selected JavaScript application path after cancellation reaches any filesystem step. #1065.
- Stop the JavaScript graph cache check when a request is cancelled after sealing its Evidence. The finished Evidence remains available. #1065.
- Stop `compare_process_captures` before validating the second capture if the MCP client cancels during the first. #1065.
- Stop `compare_artifacts` before opening the next source or computing the comparison when cancellation reaches the tool after an inspection. Keep completed source observations. #1065.
- Filter retained managed type rows by exact `namespaces` and search named collections with `name_contains` before paging. #4815.

- Page namespace totals, types ranked by returned fields and methods, and string length counts from retained managed member Evidence. Each view keeps the original selection and coverage. #4815. Thanks @fp2s92d5pd-bit.

- Show how many bytes remain at a Go build-info section when its declared ELF or Mach-O size exceeds the file.

- Report the measured size of an oversized Go binary so callers can retry with the exact input budget when the file fits the runtime maximum. #11456.

- Stop indexing or scanning retained JavaScript facts when the MCP request is cancelled. #1065.
- Honor MCP cancellation while preparing JavaScript application summary coverage. A retry can still return the complete coverage from the same retained Evidence. #1065

- Stop indexing and scanning retained JavaScript modules and importers when the MCP request is cancelled. The original application Evidence remains available. #1065.
- Stop validating or scanning retained source-to-bundle views when the MCP request is cancelled. The comparison Evidence remains available. #1065.
- Stop scanning retained artifact inventory matches for a ranked page when the MCP request is cancelled. #1065.
- Stop validating a retained artifact comparison when an MCP summary or page request is cancelled. The comparison Evidence remains available. #1065.
- Stop following retained Evidence links when the caller cancels a call path, changed-behavior analysis, static/runtime correlation, or reconstruction verification. #1065.
- Stop sizing large diagnostic details when an automatic MCP failure summary is cancelled. #1065.
- Give the Kuna provider your own function boundaries with `open_binary.function_bounds_path` or `--function-bounds`, and limit the inventory to them with `function_bounds_only`. Needs Kuna 1.1021 or later. #15049.
- Analyze large JavaScript bundles with less CPU by not repeating two whole-program checks. Results are unchanged. #7510.
- Keep Expo Router route candidates when JavaScript member-mutation analysis reaches its limit. Route coverage stays partial. #7510.
- Reuse object-literal setter candidates when JavaScript analysis encounters repeated writes through an unknown computed key. #14150.
- Read ZIP, JAR and APK members that follow each other in larger blocks, which cuts file operations by about 60% on archives with many small members. #14276.

- Stop `cluster_artifacts` before computing a result when the client cancels during inventory selection or source-link collection. #1065.
- Stop building the member index when a clustering request is cancelled. The original inventory reports remain available. #1065.

- Stop walking large retained Evidence source graphs when a `cluster_artifacts` client cancels. #1065.
- Stop validating comparison rows when an MCP client cancels an explicit `compare_artifacts` summary. The complete comparison stays available in retained Evidence. #1065.

- Keep Electron windows, bridges and IPC calls from Webpack bundles whose loaded modules may be patched at run time, such as Mattermost Desktop, as unproven findings. `summary.unproven` counts them, so a zero no longer hides them. #7253.
- Stop a Chrome or Chromium that REA started on Linux even after the browser overwrites its environment. Cleanup used to report a missing run token and leave every browser process running. #13153.

- Finish Ghidra cleanup without waiting for the shutdown timeout if the bridge closes its connection before replying. The log still reports an unconfirmed shutdown. #18960

- Keep `open_binary` responsive after cancelling the first Ghidra query. Reopening the same file leaves import and analysis until the next query once cleanup succeeds. #18960.

- Start Ghidra sessions faster on Linux and macOS by keeping the compiled bridge between sessions. Ghidra used to compile the same Java sources again every time a binary was opened. #18959.
- Distinguish incomplete reads of admitted Go build-info bytes from declared ranges that extend past the file.

- Run ordered tool calls in one local session with `rea batch`. Read JSONL results as they finish or save each call to a separate file. #2927. Thanks @matbrgz.

- Show why cleanup could not be confirmed when a command finishes. An earlier command error, timeout or cancellation still takes precedence.

- Run reconstruction readiness when its CLI launcher, Evidence reader, MCP transport, or cleanup helper changes. #740.

- Stop reading the process table when a capture first omits a changed or new process sample at its limit. Earlier samples stay available and process coverage stays partial. #13280.

- Avoid an extra process scan when starting a supervised command on macOS and Linux. REA recognizes the completed inventory command in its own listing and still checks other processes that disappear.

- Start JavaScript analysis workers faster by keeping archive readers and runtime version checks out of the source analysis process.

- Include available and required byte counts when a binary field or table runs past its input buffer. Omit sizes that would lose precision.

- Keep JavaScript `Headers.get()` lookups out of the endpoint inventory after a call to `Headers.getSetCookie()`. #24206. Thanks @XiaoBinGan.

- Report available and required bytes from the pickle opcode start when a fixed operand, length field, payload or FRAME is cut short.

- Keep MCP tool calls in progress while validating arguments and loading tools, so shutdown waits for active work. Invalid arguments now get field-level guidance directly from the validator. #18939

- Run Chrome browser, runtime, and source-map verification and the JVM source workflow when their verifier source loader changes. #740.

- Cancel Evidence and captured web script exports waiting for earlier file cleanup. Cargo manifest, API contract, Windows event log, .NET trace, NTFS journal, byte entropy, and file string inspections can also stop waiting for cleanup. #740.
- Report incomplete Cargo manifest coverage when a dependency has an invalid version, path, Git URL type or workspace flag. Keep any usable source and identify the malformed field. #25312. Thanks @ShuaixinHuang.
- Report conflicting Cargo Git selectors and selectors without a Git source. Keep readable dependencies and mark the source coverage partial. #25503. Thanks @ShuaixinHuang.
- Retry cleanup only for bundle resource clients that still need it. Earlier unexpected close errors stop reporting pending cleanup after the retry succeeds. #740.
- Run AgentEnv verification when recorded HTTP body, media type, or route template handling changes. #740.
- Run AgentEnv verification when validation of portable environment bundle names changes. #2190.
- Run the hosted verifiers that use the owned MCP stdio launcher when it changes. #740.

- Page matching secondary names when one procedure exceeds the MCP response limit. The suggested retry reads the original search without running it again. #8814

- Stop `verify_reconstruction` between claims when the MCP client cancels. #1065.

- Stop `compare_web_captures` before computing or retaining a result when the client cancels as the selected captures are resolved. #1065.

- Let MCP clients reuse cached analysis profiles, provider choices and limitations on repeated calls. The full Evidence stays available in the session. #15315. Thanks @kllin8154-arch.

- Choose `--tool-pack native` in setup to inspect Windows, Mac and Linux program files with a smaller MCP tool list. #17345.

- Choose `--tool-pack files` in setup to inspect local files, archives and packages with a smaller MCP tool list. #17345.

- Use `--tool-pack evidence` during setup to reopen saved Evidence bundles and page through results with fewer MCP tools. #17345
- Supervise the MCP startup and module profiling checks during package verification. Keep the end of startup diagnostics and retry failed closes before releasing the workspace.

- Report MCP startup and module profile cleanup failures during package verification. Attempt both closes even when the first fails, and keep the original probe error.

- Run the verifier jobs that use the shared complete-Evidence MCP or CLI helper when it changes. #2190.
- Run ZIP64 inventory, extraction, package and desktop tests when the shared ZIP64 tail reader changes. #2190.

- Run the Delphi MAP CLI and MCP acceptance tests when their parser changes. #2190.
- Run the real-JDK archive checks when the JVM debug metadata service changes. #2190.
- Run the SQLite runtime matrix when the default MCP service wiring changes. #740.

- Report a Mach-O slice with nonzero `LC_ENCRYPTION_INFO_64` padding as malformed. Keep the command fields and leave its encryption range unknown. #24925 Thanks @XiaoBinGan.

- Reject a nonzero reserved field in a selected FAT64 architecture consistently across Mach-O readers. Other slices can still be inspected independently.

- Report a Mach-O fileset entry with a nonzero reserved field as malformed and identify the field offset. #25333. Thanks @XiaoBinGan.

- Keep measured byte counts in Mach-O debug companion UUID failures when reporting a slice-relative error at its file offset.

- Show the size of the tool list and its largest schemas in `rea mcp doctor` so you can compare tool packs. Thanks @rancy777.

- Keep cold tools hidden when an MCP client cancels `discover_tools` before loading starts. #1065.
- Keep cold tools hidden when an MCP client cancels `discover_tools` while its reply is being encoded. #1065.

- Report incomplete reads of ELF debug sections as read failures so a short read cannot supply a partial alternate build ID or make a valid debug link look malformed.

- Defer analysis startup while an MCP client discovers tools over stdio with both a family selection and on-demand loading. #13275.

- Treat incomplete PE load configuration reads as file read failures, including reads of the image headers and callback table. #24457. Thanks @xu91102.

- Report a read failure when a PE exception directory or unwind data read returns fewer bytes than requested, even if the returned bytes contain a complete header.

- Skip Bun section lookup when an ELF carrier has an unsupported header version or declares a header smaller than its fixed fields or larger than the file. Thanks @XiaoBinGan.

- Reject incomplete Rust compiler path reads before reporting inferred rustc commits. A short scan window could silently drop a commit at its boundary.

- Reject incomplete positional reads during ELF dependency scans before decoding a partial dynamic table.
- Stop counting retained ELF version requirements when an MCP dependency view is cancelled. Retrying uses the same Evidence and returns the full count. #1065.

- Report measured `available_bytes` and `required_bytes` for truncated WebAssembly sections and section-size integers in `inspect-rust-binary` / `inspect_rust_binary`, and for short custom-section-name reads from direct `ByteSource` callers.

- Report structured byte counts for truncated PyInstaller cookies and PYZ headers, including the absolute cookie offset and the decoded PYZ size.

- List the events recorded in a saved .NET trace (`.nettrace`) with `rea inspect-nettrace`, including counts by provider and events the recorder lost, without contacting a running process. #2370.

- Decode recorded .NET exception types, messages, and runtime fields from a saved EventPipe trace when requested. Events with unresolved types retain their headers and payload locations. #2370.

- Stop validating a retained .NET trace report when MCP cancels a summary request. The original trace report remains available. #1065.

- Distinguish a short ELF extended section index from an invalid symbol position and report the bytes available for that entry. #24865. Thanks @XiaoBinGan.

- Report how many bytes were available and required in a short ELF symbol, dynamic entry, table declaration or note header. Note headers now respect the end of their table even when the read buffer continues.

- Measure truncated ELF load segments from their file offset and report the declared file bytes separately from the in-memory size.

- Report how many bytes remain and how many are required at a truncated legacy PyTorch storage count or record.

- Stop decoding a saved .NET trace when the caller cancels, including while reading a large event block or metadata record.

- Report short reads of Go string headers and literal bytes as incomplete reads so a valid Go binary is not described as truncated. #24469. Thanks @xu91102.

- Stop native toolchain scans on short reads so missing bytes cannot hide a compiler marker or turn a longer string into a false match.

- Stop suggesting `raw-binary` and the any-file tools when an ELF, Mach-O or MZ header is cut short; the refusal now points at the reported truncation instead. #23586. Thanks @njagan04.

- Keep Java runtime resources listed with unknown contents when a compression stage is not marked final, even if the sizes match. #24728. Thanks @XiaoBinGan.

- Keep readable ZIP entries and report how many bytes remain when the end comment is cut. #24193.

- Report the declared end and available bytes when a DOS MZ load module or relocation table is truncated. #24372. Thanks @XiaoBinGan.
- Report short ELF hardening reads as integrity failures before interpreting the interpreter path or dynamic search paths.

- Report nonzero alignment padding between Erlang BEAM chunks as partial coverage. Payload ranges and digests still exclude the padding. #24620. Thanks @XiaoBinGan.

- Recognize hyphenated tRPC procedure names when JavaScript analysis can corroborate the tRPC client. #24161. Thanks @XiaoBinGan.

- Complete quoted option values in Bash. For example, pressing Tab after `rea doctor --provider="gh` now completes `"ghidra"`.

- Match shell completion to the output formats accepted for schema, version, LLM manifest and `mcp add` help requests. #24430. Thanks @ShuaixinHuang.

- Return a structured error when `rea completions --schema` is missing a shell. Use `rea completions --help` to see the supported shells.

- Return structured JSON or JSONL errors for invalid `rea completions` commands. #23723.

- Return an error in the requested output format when `rea --schema` is missing a command. #24291. Thanks @ShuaixinHuang.

- Running `rea mcp --schema` without a subcommand now returns `PARSE_ERROR` in the requested format and exits with status 1. Use `rea mcp --help` for the help page or `rea mcp add --schema` for the registration schema. #25051. Thanks @ShuaixinHuang.

- Preserve array, object and empty-string option defaults as readable JSON in `rea --llms-full`. #24288. Thanks @XiaoBinGan.

- Report byte offsets and measured bounds for malformed MIPS GNU attribute lengths, including declarations shorter than their headers. #24420. Thanks @XiaoBinGan.

- Identify the decoded table position of an invalid UnityFS node path without reporting it as a file offset.

- Locate nonzero block padding in plain and gzip tar archives and report unknown inventory coverage while retaining readable members. #23551.

- Apply Solaris `X` headers to the following member in tar archives and Debian packages, using the recorded path, size and link target. #25208. Thanks @ShuaixinHuang.

- Recognize ISO 9660, ext4 and EROFS images even when the reserved area starts with `GDPC` or `UnityFS` without a matching archive header. #16515

- Keep ISO 9660 images recognizable when their system area starts with `NSO0` and contains no complete Switch executable layout. #16515.

- Reject invalid DER booleans and redundant integer sign bytes in Apple property lists. Keep required sign bytes on positive and negative integers. #24939 Thanks @XiaoBinGan.

- Reject DER property lists with indefinite lengths or extra length octets, including inside a dictionary entry. #24846. Thanks @XiaoBinGan.

- Keep the parsed Apple IPS report and flag incomplete Mach-O reads as integrity failures instead of reporting an unreadable image.

- Report a capacity limit when declared artifact member sizes exceed the expansion allowance. Keep memory limits for decoded copies and inflation. #16518.

- Report available and required byte counts from the start of the missing ASAR Pickle prefix or declared header range.

- Report incomplete Mach-O hardening reads as integrity failures so a short import name read cannot hide stack protector evidence.

- Report truncated Windows Prefetch signatures when the captured bytes identify the format. #24376. Thanks @XiaoBinGan.

- Keep the original file error when reading JSON input in the CLI, so a permission denial still reports which file needs read access even if its error code is available only once.

- Explain when a CLI JSON input path is missing or points to a directory. If the file handle could not be closed, the CLI asks you to check cleanup before retrying. #25303.

- Ignore error-shaped data inside a failed CLI report when suggesting flags. Keep the flags recorded by the report itself or its analysis. #18940.

- Keep recorded limits and partial observations in successful CLI results unchanged. Only command failures get recovery flags from error details. #18940.

- Return a failing exit status when an analysis command reports a failure without a structured error. Keep its original CLI output and use the error envelope for `--full-output`. #18940.

- Keep the seed document in its desktop entry's file slot when exporting a replay launcher.

- Report invalid `Hidden` and `Terminal` values in Linux desktop entries. Application ID lookup reports the malformed entry when an invalid `Hidden` value makes override behavior uncertain. #25477. Thanks @XiaoBinGan.
- Reject invalid percent field codes in desktop entry `Exec` values. Escaped percent signs still expand to a literal percent. #25742 by [@XiaoBinGan](https://github.com/XiaoBinGan).

- Stop encoding environment replay replies when the MCP caller cancels. #1065.

- Honor queued MCP prompt cancellation before validating a saved process capture for ID completion. #1065.

- Stop scanning for the first divergence in saved process captures when an MCP client cancels the comparison. #1065.

- Mach-O slice selection reports the file offset and available and required command bytes for truncated chained-fixups, dyld-info and dependency commands.

- Preserve line breaks in long indented values when exporting CLI results as YAML.
- Preserve long text selected with `--filter-output` in YAML exports. Line wrapping could turn a literal `---` or `...` into a document boundary.
- Write shared values inline in CLI YAML exports so readers can load repeated rows without hitting alias limits. #24366.
- Preserve Unicode line separators and tabs in CLI YAML keys and values, including file paths and filtered output. #25563. Thanks @ShuaixinHuang.
- Preserve path strings and distinct keys such as `yes` and `on` when CLI YAML output is read by YAML 1.1 or 1.2 readers. #25486. Thanks @ShuaixinHuang.

- Inventory and extract the stored chunk payloads of Minecraft Anvil region files (`.mca`), with coordinates, timestamps and compression types. #3702.
- Inventory and extract Ren'Py `.rpa` archives (versions 2.0 and 3.0) without executing their pickled index. #3648.

- Reject a bare CLI argument separator instead of printing help when a later token looks like a help flag. #23983.

- Report a runtime string limit when Node cannot format a completed CLI result. Keep any saved Evidence reference and the original failure code and category.

- Report a failed CLI output write when the output callback throws a value that cannot be inspected.
- Finish semantic analysis of minified JavaScript with large groups of variables that alias each other, such as the pdf.js OpenJPEG fallback, instead of stopping at the member-mutation limit. #2498.

- Stop `compare_source_to_bundle` when the request is cancelled after loading its reference or while scoring candidates. #1065.
- Honor JavaScript application cancellation while indexing package manifests, before preload discovery starts a source worker. #1065.

- Report Electron windows and other direct Electron calls in Webpack bundles that load chunks on demand, such as Bitwarden desktop, when `electron` is loaded before any chunk can be. #7253.

- Keep Electron findings in files that bundle a path setter such as `dot-prop` or `zod`, whose receiver loop previously cast doubt on every `require("electron")`. #7253.

- Keep Electron windows, IPC handlers and preloads when `--source-path` / `source_paths` selects a `.js` file without its `package.json`. REA now reads the nearest one for the module type. #7253.

- Locate truncated Node SEA ELF descriptors and measure the shortfall inside the declared note table, excluding following file bytes.

- Locate a cut Node SEA fuse sentinel by file offset and report its byte shortfall even when it spans scan windows.

- Report nonzero KTX mip padding as unknown coverage, with the byte count and first offset, instead of complete. #24045.

- Compare the contents of files in a macOS package with their recorded SHA-1, SHA-256 or MD5 `extracted-checksum`, so a damaged file is an integrity mismatch instead of a plain entry.

- Raise the default `javascript.member_mutation_alias_states` from 524,288 to 1,048,576, so large bundles such as Bitwarden desktop's 5 MB `main.js` are analyzed without changing a setting. #7253.

- Complete Fish filenames starting with a dash after `--`, including names with spaces and directories. #25073.

- Restore Fish filename completion when REA has no matching completion suggestion. #23986.

- Restore Nushell filename completion when REA has no matching completion suggestion. #24082.

- Emit an explicit Nushell filename fallback response after the `--` end-of-options marker.

- Restore Zsh filename completion when REA has no matching completion suggestion. #24033.
- Let Zsh insert a space after a unique completion so the next argument stays separate. Typing `y` after completing `--format` could produce `--formaty`.
- Complete filenames starting with a dash in Zsh after the `--` option terminator.

- Keep RISC-V initializer coverage complete for TLS instructions that fit at the end of a section. Check alignment padding against its declared length and report truncated padding. #24796. Thanks @XiaoBinGan.

- Report unknown coverage in `inspect_native_initializers` for ELF slots with an unknown relocation width, including named imports. #23578. Thanks @Ali-Raza-Arain.

- Name the section that holds an ELF initializer or finalizer slot, such as `.init_array`, in `inspect_native_initializers`. It named zero-filled thread-local data (`.tbss`) declared at the same address. #24663. Thanks @Plastic-time.

- Stop Ghidra's threads from changing the functions listed for a MIPS program between runs, by analyzing it on one thread.
- Report unsupported ELF header flags when Ghidra refuses a recordless MIPS executable. #10420. Thanks @Bobtoshi.

- Report available and required decoded bytes for truncated UnityFS blocks-info tables and directory node fields.

- Decode local Solidity calldata, return data, revert data and event logs with an ABI you select, keeping every matching entry instead of guessing. #2391.

- Report non-NUL bytes hidden in MQL resource slot padding as unknown inventory coverage instead of complete. #23409.

- Keep ESP32-family image segments readable and report unknown coverage when the extended header has nonzero reserved bytes. #25367. Thanks @XiaoBinGan.
- Report the count and first offset of unexpected reserved bytes in ESP app descriptors while keeping their known fields readable. Thanks @XiaoBinGan.
- Report the first nonzero padding byte before an ESP image checksum and mark inventory coverage unknown. #23549.

- Report data left in uninitialized ESP-IDF NVS pages and in slots marked empty as partial coverage with its first offset, instead of complete. #24017. Thanks @Plastic-time.

- Report partial coverage when an ESP-IDF NVS page has non-erased reserved header bytes. Keep the other pages readable and report the first unexpected byte. #25363. Thanks @XiaoBinGan.

- Start REA when `REA_IDA_MCP_CONFIG` is invalid. IDA reports the setting to correct and stays unavailable, and every other tool works. #8821.

- Report incomplete FIT and iNES file reads as read errors. FIT inspection now stops before comparing a partial image with its declared digest, even with `record-and-continue`.

- Report unknown FIT inventory coverage when its devicetree contains memory reservations. The limitation gives the count and first offset and points to `inspect_devicetree` for the records. #24070. Thanks @Iyanuoluwa007.

- Recognize a FIT when large root properties push the top-level `/images` node past 4 KiB but its name still fits in the available prefix. Thanks @XiaoBinGan.

- Report the fixed NativeAOT summary byte allowance when even a partial report cannot fit. The error no longer suggests waiting for another analysis to finish. #14235.

- Explain which fixed file size limit stopped Ghidra from reading an analysis profile input. Oversized seed files and extension archives now report the limit in bytes and how to recover. #11456.

- Start REA when only the Ghidra settings are invalid. Ghidra reports the setting to correct and stays unavailable, and every other tool works. #8821.

- Identify the GraphQL document and parser step that reached a runtime limit. A stack or size error now explains how to adjust the document without pointing to an unrelated worker memory setting.

- Stop OpenAPI and GraphQL decoding when a request is cancelled after the file read. Keep the verified file details available. #1065.

- Stop validating OpenAPI YAML mappings and anchors when MCP cancels the request. The verified file details remain available. #1065.

- Report fixed file-size limits for Cargo manifests and API contracts that exceed the accepted range. Smaller files still report the measured retry size. #25501. Thanks @2SinceJuly.

- Name the format field and its accepted alternatives when an API contract cannot be parsed as JSON. CLI failures include the flag that sets it. #24060. Thanks @arfin-parween.

- Include the byte offset and the requested and returned byte counts when an artifact reader supplies too few or too many bytes.

- Report the measured file size alongside the limit when native readers, plist, EVTX or NetTrace reject an oversized file. #11456.

- Stop validating a retained Windows event log report when MCP cancels a summary request. The original report remains available. #1065.

- Report the file size when a Windows shortcut or Python bytecode file exceeds `max_file_bytes`. Suggest an exact retry only when it fits within the supported maximum. #11456.

- Report mismatched Windows Event Log chunk record-data checksums and keep readable records available. #9174.

- Report the measured bytes needed for Apple crash reports and their join files, native initializers, ELF unwind ranges, kernel modules and kernel build configurations. Files beyond the largest supported input get a fixed ceiling. #11456.

- Install REA on x86_64 or aarch64 Linux with [a Nix profile or the NixOS module](docs/getting-started/installation.md#nixos). Set `programs.rea.enable` in the NixOS module for a system installation or in the [Home Manager module](docs/getting-started/installation.md#home-manager) for one user. Check which launcher to use for the default profile, XDG state directory or per-user system packages. Run `rea setup` per user. Thanks @flakesonnix for the original flake and smoke tests.

- Keep Claude Code, Codex and Cursor on the selected Nix generation through upgrades and rollbacks. Run the chosen profile’s `bin/rea setup` to switch profiles or repair stale paths. Setup through a symlink to a profile’s `bin` directory now saves the profile command, so you can remove the symlink. If an older registration still names a missing symlink, [restore it before setup](docs/getting-started/installation.md#nixos). Setup through a temporary build link saves the verified store paths. [Uninstall before removing the profile entry](docs/getting-started/installation.md#remove-a-nix-installation) so REA can identify its client registrations. If the launcher is already gone, restore the profile before retrying. This also works with Home Manager profiles and prerelease packages. Thanks @XiaoBinGan.

- Report nonzero reserved words in a Godot PCK header as unknown coverage, with the byte count and first offset, instead of complete. #24046.

- Format the flake and package files with `nix fmt -- flake.nix nix/*.nix`. The Nix checks use the same pinned formatter.

- Honor uppercase and lowercase npm registry environment settings when checking for REA updates. #24398.

- Respect `NPM_CONFIG_UPDATE_NOTIFIER=false` and mixed-case npm settings on macOS and Linux. Turning off notices also stops automatic update checks.

- Identify NixOS with `rea doctor` and update REA through Nix. For mise installations, the Aube shim finds system helpers even with an empty search path. Automatic Hopper installation stays disabled on NixOS.

- Use `nix develop` for pinned Node.js, npm, native headers and TypeScript checks. Nix verifies the Node.js archive for `.nvmrc` and builds from the npm lockfile, skipping downloads for incompatible optional packages. Edits to script tests, other excluded tests, fixtures or CI helpers no longer trigger package rebuilds. The npm integrity pin still applies. The installed runtime omits the build headers. Thanks @XiaoBinGan.

- Run `nix flake check` to verify the development shell, native npm tools, installed CLI, MCP server, client setup and NixOS module. The [Home Manager guest test](docs/getting-started/installation.md#home-manager) checks that the saved MCP command follows the user's package through a switch and rollback when a system copy is also available. [Boot a NixOS guest](docs/getting-started/installation.md#declarative-nixos-installation) with `nix build .#nixos-test --no-link -L` to test system and per-user installations.

- Run hosted Nix installed checks when the packaged CLI launcher helpers change. #740.

- Report unknown coverage for UBI images whose free eraseblocks still hold data, with their count and the offset of the first one. #24037. Thanks @Plastic-time.

- Suggest the matching argument from the tool’s input fields when a caller mixes up `address` and `procedure` or `pattern` and `query`. Skip the suggestion for nested fields and when the expected argument is already present. #13302

- Give a slow Java 15 seconds to answer the Ghidra readiness check, and suggest trying again instead of replacing the JDK when it does not answer in time.

- Report an incomplete EDK2 variable store header when its full GUID appears at the end of the image, without mistaking data in a known variable for another store.

- Treat a DWARF reference to the end of an abbreviation or string section as outside the section. A final NUL byte still names an empty string. #24900. Thanks @XiaoBinGan.

- Report an incomplete DWARF unit when its abbreviation declares a null tag. A zero abbreviation code still ends the table. #24848. Thanks @XiaoBinGan.

- Prefer the compile unit when ELF object files store DWARF 5 type units in section groups. Coverage remains partial for unread type units. #24244.

- Report partial coverage in `inspect_dwarf_units` when a file keeps DWARF 4 type units in `.debug_types`, which the reader does not decode, instead of complete. #23892. Thanks @Plastic-time.

- Report data hidden in MCUboot header padding as unknown inventory coverage with its first offset, instead of complete. #24018. Thanks @Plastic-time.

- Include the offset and measured byte counts for a short XAR header in the macOS installer package inventory.
- Report the offset and byte counts for truncated XAR headers, tables of contents, and member data in macOS installer packages. Earlier readable members stay available. #25482. Thanks @2SinceJuly.

- Keep earlier macOS package members and report unknown coverage when an odc pathname lacks its final NUL or ends early. #24025. Thanks @2SinceJuly.

- Report the offset and the available and required bytes when a macOS installer payload ends inside an odc header, member name, or member body. #24423. Thanks @XiaoBinGan.

- Check the table of contents checksum stored in a macOS installer package, and report a mismatch as unknown inventory coverage instead of complete. #24069.

- Read macOS installer packages whose `Distribution` uses the older `<installer-script>` root instead of reporting them as component packages with unknown coverage. #23530. Thanks @Plastic-time.

- Keep the advice to raise `artifact_limits.expanded_bytes` when a macOS installer member exceeds its size allowance, even if its path contains the setting name.

- List every bundle, `preinstall` and `postinstall` script a macOS package's `PackageInfo` declares, including bundles described inside `<bundle-version>` or another bundle, and scripts that belong to one bundle. #23659. Thanks @Plastic-time.

- Report the available and required byte counts for a short Mach-O section header. #24554. Thanks @XiaoBinGan.

- Keep timestamps on classic Mach-O reexport and upward library commands even when the timestamp matches the marker for modern load flags. #24782. Thanks @XiaoBinGan.

- Report the byte counts for a short Mach-O segment header. When the complete command declares too few bytes, the image reader identifies the invalid size and its file offset. #24669. Thanks @XiaoBinGan.

- Identify the offset and field of an undersized Mach-O load command. Include the available and required bytes when a command read ends early. #24470. Thanks @xu91102.
- Report a Mach-O slice as malformed when it declares its install name twice. Dylib resolution leaves the candidate match unknown. #25732 by [@2SinceJuly](https://github.com/2SinceJuly).

- Report a short Mach-O header or load command table with byte counts bounded to the selected slice. Keep impossible command counts distinct from truncation.

- Flag an El Torito boot catalog sector outside the declared ISO 9660 volume and point to the first boot record that names it. #24938 Thanks @XiaoBinGan.

- Report nonzero reserved bytes in primary and selected Joliet ISO 9660 volume descriptors while keeping the directory listing. #24897. Thanks @XiaoBinGan.

- Keep Joliet directory trees readable and report unknown coverage when a volume descriptor has nonzero bytes after its escape sequence. #25365. Thanks @XiaoBinGan.

- Reuse repeated recording timestamp decodes while listing ISO 9660 directories.

- Report ISO 9660 bytes after the declared volume space, and a declared volume larger than the image, as unknown coverage instead of complete. #23411.

- Report boot code, partition tables and other nonzero bytes in the first 32 KiB of an ISO 9660 image, as found on USB-bootable installer images, with unknown coverage instead of complete. #24313. Thanks @Plastic-time.

- Report the full expansion budget needed to read the available compressed segments in a Nintendo Switch NSO file. Retrying with an earlier partial count could leave another segment unreadable. #16518.

- Report Nintendo Switch NSO segment compression in artifact inventory, including unsupported ZBIC. Uncompressed segments stay readable, and truncated segments keep their own error. #23112. Thanks @viniciusdsandrade and @XiaoBinGan.

- Report how many bytes are available when an Amiga Hunk input ends before the four-byte magic is complete.

- Report the file offset and available and required byte counts for a truncated Debian package member. Keep the inventory of earlier members. #14239.

- Report the measured file size needed to retry Debian package inspection. Files above the 512 MiB ceiling report a fixed limit. #25535. Thanks @2SinceJuly.

- Report partial Debian package coverage when a control field is repeated. Omit the ambiguous field and keep the other fields and the file inventory. #25588. Thanks @ShuaixinHuang.

- List the files in a Debian package when other bytes follow a gzip stream inside it, instead of refusing the archive. Nonzero bytes after a gzip or Zstandard stream now make the inspection partial and appear in its limitations. #24611. Thanks @Plastic-time.

- Report nonzero bytes after Amiga Hunk name terminators as unknown coverage, with the byte count and first offset, instead of complete. #24047.

- Report nonzero bytes in GGUF alignment padding, with their count and first offset, when `inspect-model-artifact --hash full` reads the whole file. #24048. Thanks @Plastic-time.

- List the files in Godot 4.6 and later patch packs that store deltas instead of refusing the whole pack, and say which members are deltas. #23666. Thanks @Plastic-time.

- Report unknown inventory coverage when a Nintendo Switch NSO has nonzero data in its reserved header ranges. #24072. Thanks @Iyanuoluwa007.

- Report unknown inventory coverage when a Nintendo Switch NRO has nonzero data in its reserved header word or records an additional header that REA does not read. #24570. Thanks @Plastic-time.

- Report unrecognized Nintendo Switch NRO header flags and mark inventory coverage unknown while retaining readable segments and assets. #25349. Thanks @XiaoBinGan.

- Check every Mach-O slice range before listing the first slice, so a later out-of-bounds range cannot leave a partial listing.

- Report SWF buttons with invalid reserved header bits as malformed before reading their event handlers. #24681. Thanks @XiaoBinGan.

- Reassemble older SWF JPEGs that share one `JPEGTables` record. Keep the original image tag when the tables are missing, repeated or invalid, including zero quantization values and impossible Huffman code lengths.

- Skip MP3 streams that declare 5.5 kHz in `SoundStreamHead2` and report incomplete SWF coverage. Later valid streams remain available.

- Report unknown SWF inventory coverage when a streaming sound header declares a reserved compression format. Valid streams before and after the skipped data remain readable. #25301. Thanks @ShuaixinHuang.

- Report MP3 event sounds with the forbidden 5.5 kHz rate as malformed SWF data. #24774. Thanks @XiaoBinGan.

- Reject reserved SWF event sound formats and name the invalid format in the error. Defined codecs without a converter still keep their original payloads. #24701. Thanks @XiaoBinGan.

- [Extract SWF event sounds](docs/guides/artifacts/swf-artifacts.md#extract-event-sounds) by character ID. MP3 files keep their original frame bytes. The signed playback offset appears separately in the inventory. Extract PCM and decode Flash ADPCM as WAV files. If a byte limit prevents WAV export, the original samples remain available with the minimum allowance needed.

- Skip SWF audio streams with nonzero reserved header bits and distinguish them from headers with an invalid length. Later valid streams remain available. #24695. Thanks @XiaoBinGan.

- [Extract SWF streaming audio](docs/guides/artifacts/swf-artifacts.md#extract-streaming-audio) by stream and frame. Movie and sprite timelines keep their own blocks, sample counts and signed MP3 seek values. Extract an MP3 stream as one MP3 file or a PCM or ADPCM stream as WAV. Individual blocks remain available.

- [Inspect and extract ActionScript](docs/guides/artifacts/swf-artifacts.md#find-a-script-body) from FWS, zlib-compressed CWS and LZMA-compressed ZWS movies through the CLI and MCP. REA reads scripts without executing them. You can extract the original bytecode even when the reader cannot reconstruct a method. #3614.

- Preserve reflect, repeat and linear RGB settings on both SVG endpoints of SWF morph gradients. Keep the original tag bytes for reserved modes. #24759. Thanks @XiaoBinGan.

- [Export SWF vector shapes](docs/guides/artifacts/swf-artifacts.md#extract-vector-shapes) with solid or gradient fills, styled strokes and quadratic curves as SVG. Shapes that switch style tables keep their drawing layers in order. Extract the start and end of a morph as separate SVGs with solid colors or linear and radial gradients. Other shapes keep their original tag data.

- Read AMF0 and AMF3 packet headers, messages and values in SWF binary data, including typed vectors and dictionaries. Each extracted file keeps its original bytes.

- [Extract embedded SWF images](docs/guides/artifacts/swf-artifacts.md#extract-embedded-images) as JPEG, PNG or GIF without re-encoding the pixels. Save JPEG3 and JPEG4 opacity data in its original form and as a grayscale PNG mask. Convert indexed, RGB555 and direct-color lossless bitmaps to RGB or RGBA PNG.

- Save opaque 24-bit SWF bitmaps from Flash Professional as PNG. It sets their reserved byte to 255. The reserved bit of RGB555 bitmaps is ignored too. #25760. Thanks @Plastic-time.

- Keep [SWF JPEG2, JPEG3 and JPEG4 image tags](docs/guides/artifacts/swf-artifacts.md#extract-embedded-images) as raw bytes when the movie version predates the tag. #24727. Thanks @XiaoBinGan.

- Extract SWF JPEG images that carry stray end and start markers between their tables and frame header, together with their separate opacity data. The corrected JPEG shares the movie’s media allowance. #24602. Thanks @Plastic-time.

- Report unsupported AVM1 source when a SWF file uses a push value or constant pool introduced by a later version. #24751. Thanks @XiaoBinGan.

- Preserve the order of calls in ActionScript 2 array initializers. Show the calls in evaluation order and their results in array order. Read arrays of results that MTASC has already saved in function registers.

- Show conditional expressions in ActionScript 2 when both branches produce a value without changing earlier operands.

- [Preview a trusted local SWF](docs/guides/artifacts/swf-artifacts.md#preview-a-trusted-movie-with-ruffle) from a checkout with a user-supplied Ruffle Web build and Chromium. Save a frame and a bounded trace in a new directory. Prefer WebGL to preserve translucent bitmap colors.

- Recover ActionScript 2 `for…in` loops with local or register keys. Follow nested loops, jumps to the next key and early exits. Recognize a key loop immediately after a switch when MTASC reuses register zero.

- Follow initialization actions, sprite timelines and [button and movie clip events](docs/guides/artifacts/swf-artifacts.md#read-handler-declarations), including key conditions and multiple handlers. This includes images placed by class name without a character ID in `PlaceObject3` and `PlaceObject4`. Thanks @XiaoBinGan.

- Read [ActionScript 1 and 2](docs/guides/artifacts/swf-artifacts.md#read-actionscript-1-and-2) functions, prototype assignments, calls, collections and deletions. Follow frame and label navigation, branches, counted loops, `do` loops, switches with shared labels and fallthrough, and exception handlers. REA distinguishes unnamed constructors from a property named `"undefined"` and accepts the last available register as a catch binding. Thanks @XiaoBinGan.

- Read startup scripts that use the four global registers and pass `this` to an entry point. Follow guarded class definitions that save a constructor and reuse its prototype. Track local register zero and register writes in MTASC functions targeting SWF 6. Follow switches that save the selector in that register, including nested switches and cases that return early. Show the counter step in a `for` loop when the first test skips the update, including nested counters and conditional `break` and `continue` statements. Use subtraction for standalone numeric steps so MTASC can compile them even when the movie redefines `Number`. Print ordinary ActionScript 2 object keys as identifiers and preserve their order so MTASC can recompile object literals without reversing iteration order. Keep local names from the constant pool separate from generated function register names.

- Match ActionScript parameter names regardless of case in SWF 5 and 6. Keep differently capitalized names distinct in SWF 7 and later.

- Inspect [ActionScript 3 classes and methods](docs/guides/artifacts/swf-artifacts.md#read-actionscript-3-methods) in ABC 46.16 blocks. Follow inheritance, interfaces, traits and static assignments before and after class export. Read Apache Royale ASC declarations that use scope zero and duplicate the base class. Signatures show types, defaults, nested vectors and argument arrays. When both argument flags are set, REA reports the rest array. Thanks @XiaoBinGan.

- List the ActionScript 3 classes and methods of SWF files whose compiler recorded an empty `try` as a zero-length exception range. The method with that range is reported as `unsupported`. #25755. Thanks @Plastic-time.

- Distinguish [ActionScript 3 XML operations](docs/guides/artifacts/swf-artifacts.md#read-actionscript-3-methods) that escape element content, escape attribute values or check the input to an XML filter. #24718. Thanks @XiaoBinGan.

- Distinguish [XML descendant searches](docs/guides/artifacts/swf-artifacts.md#read-actionscript-3-methods) such as `data..item` from direct child reads and attribute searches in ActionScript 3.

- Follow [writes and deletions](docs/guides/artifacts/swf-artifacts.md#read-actionscript-3-methods) in ActionScript 3 when a script changes an XML attribute or looks up a property by a runtime key.

- Read [computed property and XML attribute names](docs/guides/artifacts/swf-artifacts.md#read-actionscript-3-methods) in ActionScript 3. See the runtime key and namespace set together, including an index applied to filtered rows.

- Tell [direct and descendant XML attribute reads](docs/guides/artifacts/swf-artifacts.md#read-actionscript-3-methods) apart in ActionScript 3 listings. Both keep the original name index and attribute spelling.

- Follow [ActionScript 3 XML filter loops](docs/guides/artifacts/swf-artifacts.md#read-actionscript-3-methods) from each row's attribute or child lookup to its conditional write into the result list.

- Read [ActionScript 3 property enumeration](docs/guides/artifacts/swf-artifacts.md#read-actionscript-3-methods) when a method saves the result of `hasnext2` in a local variable before reading the updated object or index. Follow keys and values stored in new locals inside the loop body.

- Keep the namespace and member name visible in [ActionScript 3 interface calls](docs/guides/artifacts/swf-artifacts.md#read-actionscript-3-methods), including lookups on Haxe maps. Distinguish private fields by their namespace pool entries, even when the namespace strings match. Preserve the value before a scope lookup in assignments to those fields.

- Follow parameters and initial values captured by closures, including strings, numbers, Booleans, nulls, empty collections and calculated values. Source positions and local debug records can appear during closure setup, class export and exception handling, and before switch cases. Thanks @XiaoBinGan.

- Trace calls, constructors, casts, enumeration and default XML namespaces. When a property search spans namespaces, the listing keeps the lookup index, name and strictness of the search. Public members named like keywords use brackets.

- Read field and index updates in evaluation order, including conversions of a saved copy. A method such as `text.charCodeAt(counter.pos++)` receives the old value after the counter changes. The listing saves earlier arguments and evaluates calls before swapping their results. Prefix and postfix returns keep the correct value even when a temporary register is cleared. Thanks @XiaoBinGan.

- Read negative 16-bit constants in ActionScript 3 methods, closures and catch initializers when Apache Royale writes a sign-extended `pushshort` operand.

- Distinguish `Number` updates from 32-bit integer arithmetic. Listings show Boolean and numeric conversions and keep the null check in `AVM2.convert_o(value)`. Thanks @XiaoBinGan.

- Read the scripts and binary data of SWF movies that contain a `DefineButton` tag ending right after its button records, instead of rejecting the whole movie. Such a button lists no handler. Thanks @mvanhorn.

- Keep SWF scripts and embedded data readable when legacy buttons carry the filter and blend fields supported by FFDec and Ruffle. #24282. Thanks @XiaoBinGan.

- Reject actionless SWF buttons whose character records end before their terminator. #24373. Thanks @XiaoBinGan.

- Reject PlaceObject2, PlaceObject3 and PlaceObject4 tags in SWF files that predate them, even when they carry no clip actions. #24764. Thanks @XiaoBinGan.

- Reject SWF buttons with invalid character records or a misplaced terminator before their action list. #24490. Thanks @XiaoBinGan.

- Read FWS and CWS movies that have extra bytes after the movie instead of refusing the file, and report those bytes as unknown inventory coverage. #24039. Thanks @Plastic-time.

- Preserve the `else` branch in an ActionScript 3 listing when each case in the preceding switch returns or throws.

- Follow nested loops, counter updates in loop tests and conditional exits. Switch arms can contain loops, share labels, fall through to the next case, branch, return or break to a common exit. A final case can rejoin that exit after a conditional return or end at a verified enclosing break. A `continue` inside a case can skip the rest of the enclosing loop body. A labeled `break` can exit the loop through nested switches. Follow nested ActionScript 3 switches with their own breaks, including Haxe output with an extra jump after each return. The last cases of two nested switches can resume at the same statement. Calls and fallback returns after the switch stay outside its arms.

- Read larger numeric labels in ActionScript 3 switches, including negative shorts, unsigned integers and fractional values. Keep numbers distinct from strings with the same digits.

- Keep [ActionScript 3 loop bodies](docs/guides/artifacts/swf-artifacts.md#read-actionscript-3-methods) readable when a compiler leaves a jump back to the test after an early return or throw. Read sparse switch cases when Apache Royale compares numbers or strings after the case bodies, including adjacent labels without a default. Haxe can also compile a switch into a series of comparisons. Listings preserve `break` and `continue` in those branches and recognize direct conditional exits in optimized ActionScript.

- Follow both branches of an ActionScript 3 case when one continues the enclosing loop and the other breaks out of it, including builds with debug records between jumps. A conditional branch can contain a switch table, including a branch in a sequence of sparse case comparisons. Listings also keep the code after the branch when every case returns or throws, or when both blocks share a final void return. A case can also contain an `if` that guards another switch. Its last case can return conditionally before the shared fallback.

- Read named and typed catches, rethrows and guarded returns. Follow local variables initialized from short constants and read-only parameter copies into handlers. A guarded field initializer keeps the original receiver while preparing its value. The listing keeps setup calls outside `try` and can show a protected block inside a loop. Thanks @XiaoBinGan.

- Read Safari HAR exports that contain a cookie without an expiry date instead of refusing the whole capture. #23658. Thanks @Plastic-time.

- Report the file offset, available bytes and minimum length when a Mach-O bind or rebase operand or a bind symbol ends early. #24459. Thanks @xu91102.

- Report nonzero bytes hidden in universal Mach-O slice alignment padding instead of claiming complete coverage. #23405.

- Read embedded Linux kernel configs that contain an option without a value, such as `CONFIG_X=`, instead of reporting the whole config as malformed. #23665. Thanks @Plastic-time.

- Flag an APK v3 or v3.1 signer whose minimum Android SDK is above its maximum. A range covering a single SDK version remains valid. #24928 Thanks @XiaoBinGan.

- Report nonzero reserved bytes in selected Android super metadata headers without dropping partitions or counting unused backups. #24868. Thanks @XiaoBinGan.
- Report unknown coverage for undefined Android super metadata header flags while keeping the raw flags and decoded partitions available. #25428. Thanks @XiaoBinGan.

- Report nonzero bytes in Android super geometry padding and the raw image's reserved area as unknown coverage while keeping the listed partitions. #24068.

- Report bytes after an Android super template's metadata as unknown coverage while keeping the listed partitions. #23406. Thanks @PCTEJA.

- Report nonzero bytes between or after the blocks of a flattened devicetree as partial coverage, and as unknown coverage in FIT images, instead of complete. #24021. Thanks @Plastic-time.

- List Android super images whose metadata names a Virtual A/B `-cow` partition instead of refusing the image or losing that slot. #23532. Thanks @Plastic-time.

- Show suggestions and help faster when you mistype a top-level `rea` command.

- Report a read-coverage failure when an ELF note scan receives only part of an admitted range, even if the returned bytes end at a complete note.

- Match Greek guide searches across accents and forms of sigma, leave closed sections out of breadcrumb metadata, and leave the Notes demo unchanged when you cancel an export. #23410. Thanks @XiaoBinGan and @RAJ-IITROORKEE.

- Stop pairing unrelated ELF, PE and Mach-O programs by the `entry` name that Ghidra's loader gives every entry point. The symbol now has `loader_role: "entry-point"` when the file declares no symbol with that name. #8257.

- Look up public symbols and source lines recorded in a local Delphi MAP using `rea inspect-delphi-map` or the matching MCP tool. The result preserves aliases, original segment coordinates, and the MAP file digest. Artifact inspection recognizes MAP table headers and suggests the lookup tool. Symbol names keep their spaces, and malformed public rows are counted. #2373.

- Print Markdown and structured `rea --llms` indexes faster using command details recorded during the build.

- Stop OCI image inspection when `oci-layout` declares an unsupported version. Keep the file size and hash so callers can identify the rejected layout. #24927 Thanks @XiaoBinGan.

- Report incomplete platform declarations in OCI image indexes while keeping the image and readable fields available. #25639. Thanks @ShuaixinHuang.

- Report partial OCI image coverage when a decoded image config lacks an operating system or architecture. Readable config and layer facts remain available. #25712. Thanks @2SinceJuly.

- Preserve the author recorded for each OCI image history entry in inspection results and saved Evidence. #25595. Thanks @2SinceJuly.

- Report an unsupported OCI root filesystem type and omit its layer diff IDs while keeping other image facts. #25023. Thanks @XiaoBinGan.

- Report the artifact type and subject that an OCI manifest or index declares, so an attached signature or SBOM names its content and the image it belongs to. #23528. Thanks @Plastic-time.

- Get faster shell completions when choosing a top-level `rea` command.

- Speed up shell completion after global output options such as `--json` and `--format`. #25389. Thanks @ShuaixinHuang.

- Show help faster for `rea`, `rea --help` and `rea -h` by reading the command list recorded during the build.

- Decode inline `data:` source maps in web bundle analysis without fetching them, and report only `data:` for them in passive script inventory. #23275. Thanks @sx4im.

- Attribute observed browser worker scripts and activity to selected targets, retain unknown ownership when the browser cannot establish it, and include approved worker sources in script exports. Inline source-map declarations retain the `data:` marker. #883. Thanks @cyanseek.

- Run the hosted Web Runtime verifier when changes touch the shared command or MCP launchers used by its browser worker checks. #2190.

- Compare partially known HTTP response samples within a per-comparison work limit. Report unresolved comparisons alongside any confirmed changes. #2068. Thanks @cyanseek.

- Accept Playwright 1.65.2 HAR captures that contain a failed request or an IPv6 server address. #23531. Thanks @Plastic-time.

- Report .NET resource name records that the hash table does not list as unknown inventory coverage, instead of complete. #24020. Thanks @Plastic-time.

- Refuse BER and M-Module files during packet capture inspection when Wireshark presents them as one whole-file record. #23786. Thanks @XiaoBinGan.

- Distinguish an active IL2CPP seed export from shutdown and unfinished cleanup. Closing the writer now waits for an accepted export to finish. #11456.

- Link IL2CPP metadata past a false MetadataRegistration candidate whose count fields are imported ELF relocations. #23332. Thanks @thiagonaalmeida.

- Explain that matching process samples can miss short-lived descendants, including in saved captures without a sampling warning. CLI and MCP comparisons list each distinct limitation once. #333.

- Compare normalized function text faster when many qualified symbols share the same suffix.

- Avoid reusing a recorded editor name when the request supplies the editor ID and only one field starts with `last`. #23128. Thanks @Plastic-time.

- Report Pi’s user registration and launcher scopes when a project configuration aliases the user profile. #23207. Thanks @ShuaixinHuang.

- Show active Ghidra requests, caller cancellation and queue depth in `binary_session.analysis_activity`. #18960.

- Report forced Ghidra Program resets after cancellation in `binary_session`, with guidance to check the current state of edits before reapplying them. #23226. Thanks @2SinceJuly.

- Detect Flutter APKs that bundle the engine without an AOT payload and report that the payload is missing. #23350. Thanks @Sharique-Hassan-Malik.

- Show how to select the page in the compact `analyze_web_bundle` input schema and shorten the guidance on memory and time limits. #13302

- Stop counting bytes once an MCP tool list or forwarded reply exceeds its delivery budget.

- Keep the active build computer ID and show how to request a smaller screenshot when the original image exceeds the MCP response budget. #1065.

- Choose a smaller MCP tool set for Android, web and Electron, .NET or firmware during setup. Calls outside the selection now name the missing family and explain how to switch.

- Name the missing tool families when a caller requests excluded tools through `discover_tools` and explain how to include them. A rejected request leaves the loaded tools unchanged.

- Find the full record behind a summary with `get_evidence_bundle` even when the MCP tool list has no page reader. The tool description now gives the exact filter. #1065.

- Tell MCP clients how many exact tool names fit after a discovery preview. When only a search can fit, explain that it may load other matches. #1065.

- Shorten MCP descriptions for .NET metadata, feature inventories and protobuf descriptors. Each tool keeps its paging instructions and uses `detail` for shared delivery guidance. #1065.

- Shorten nine MCP file tool descriptions. The `detail` field explains how to retrieve a full result, and each tool describes its own summary or paging options. #17345.

- Trim repeated MCP guidance for artifact inventories and compact input schemas. Keep source choices, coverage limits and paging instructions available in the tool list. #17345.

- Keep custom MCP tool lists small when a tool is missing. If no focused pack fits, REA suggests a setup command that keeps the selected families and adds only the missing ones. #17345.

- Suggest one focused MCP tool pack when it covers the current selection and all the families missing from a `discover_tools` request.

- For oversized MCP calls, suggest Evidence references and file views when the input allowance can fit them. Name the bundle import tool or its discovery step when available on the connection. #18939.

- Keep the selected MCP tool families when suggesting a pack for a disabled tool. #24464.

- Reuse the full MCP catalog when every current tool family is selected, including `--tool-pack all`. The saved family list still controls which tools appear after an upgrade.

- Install the shared skill with `rea setup --skill` even when a client is already registered. #22910. Thanks @Plastic-time.

- Find Electron preload scripts and Node calls such as `cp.spawn` behind the import helpers of TypeScript, esbuild and Rolldown. Leave builtin identities unresolved when mutations or calls to unknown code make the original module uncertain. #23250. Thanks @ambujone.

- Reject incomplete PE import reads before caching a window or diagnosing the target as truncated.

- Report how many of the 40 bytes are available when a PE section header ends early. #24401. Thanks @XiaoBinGan.

- Report a missing DLL name when a PE import descriptor has a zero Name RVA, and keep the functions and later descriptors visible. #20776. Thanks @Lew1sWong.

- Report bytes that a PyInstaller PYZ table of contents does not account for as unknown inventory coverage, because an unlisted module may be stored there. #24019. Thanks @Plastic-time.

- Suggest static WebAssembly inspection for regular `.wasm` files in a directory. #22056.

- Report the measured size of oversized WebAssembly inputs and omit parameter retries when the file exceeds the runtime maximum. #25544. Thanks @2SinceJuly.

- Stop sizing a retained WebAssembly text page when its MCP request is cancelled. The original Evidence stays available for retry. #1065.

- Read Mach-O files with zero-size virtual segments, including macOS kernels with a file-backed `__CTF` segment, without assigning unmapped bytes a virtual address. #23488.

- Suggest the existing JVM class, SQLite, EVTX and Python bytecode readers when artifact inspection finds those files in a directory. #22057. Thanks @Zarl-prog.

- Resolve Node Worker paths built with the `URL` constructor from `node:url` during JavaScript analysis. #23272. Thanks @pedrocormann.

- Avoid adding leading zeros when a list count or query total loses a digit. #22902. Thanks @Plastic-time.

- Keep Unicode letters, marks, numbers, pictographs and currency symbols when matching list filters, sort keys and write references. #22882. Thanks @Plastic-time.

- Read minified boolean values in reconstructed Electron web preferences. #23273. Thanks @pedrocormann.

- Report the `registry-index` URL that `cargo package` writes for a dependency from an alternate registry, instead of presenting the dependency as if it named no registry. #23336. Thanks @Plastic-time.

- Keep a matching word visible in long guidance search excerpts. #23125. Thanks @Plastic-time.

- Stop ranking bundled guidance sections when an MCP client cancels a search. #1065.

- Deny microphone and camera consent requests during active Electron capture on macOS. #20587. Thanks @pedrocormann.

- Report missing or blank required headers in Python wheel METADATA and WHEEL files even when their RECORD entries verify. #25626. Thanks [@ShuaixinHuang](https://github.com/ShuaixinHuang).

- Compare Python wheel compatibility tags without regard to case while preserving their original spelling. #23308. Thanks @2SinceJuly.

- Explain when Python wheel inspection cannot compare compatibility tags because the decoded WHEEL file has no nonempty Tag field. #23424. Thanks @2SinceJuly.

- Report when the build tag in a Python wheel filename conflicts with the Build field in WHEEL, retaining both original values. #25661. Thanks @2SinceJuly.

- Report a limitation when the distribution in a Python wheel filename disagrees with the name in METADATA. Coverage stays unchanged. Equivalent spellings still match. #25594. Thanks @ShuaixinHuang.

- Report missing license files declared in Python wheel metadata, preserving whitespace in the paths. #25703. Thanks [@ShuaixinHuang](https://github.com/ShuaixinHuang).

- Keep Python wheel members with an empty first path component in the inventory and omit that component from `top_level`. #25640. Thanks @2SinceJuly.

- Require a numeric response member to track different item IDs before replaying it as the ID of an update or delete. #22873. Thanks @Plastic-time.

- Keep unselected values from filtered CSV and TSV rows out of their metadata while preserving adjacent context. #24014. Thanks @ShuaixinHuang.

- Keep the next page cursor, continuation flag and match count in CSV and TSV export metadata. #23129. Thanks @Plastic-time.

- Keep the text, data and relocations of a compressed bFLT executable when bytes follow its gzip stream, and report those bytes instead of joining a second stream or skipping zero padding. #23338. Thanks @Plastic-time.

- Report how many bytes follow a legacy `torch.save` checkpoint without tensor data, such as a second object saved to the same file. #24038. Thanks @Plastic-time.

- Preserve spaces in YAML fields that contain only blank lines. #22860. Thanks @Plastic-time.

- Reduce temporary work when `--filter-output` selects a field across adjacent rows and a slice of the same array. #24571. Thanks @ShuaixinHuang.

- Reduce temporary allocations when `--filter-output` selects multiple whole fields across rows, such as an operation’s method and path. #25564. Thanks @ShuaixinHuang.

- Reject a doubled opening bracket in a single `--filter-output` index before running the command. #22827. Thanks @Plastic-time.
- Apply the same page bounds to recorded lists and queries for `take`, `count`, `itemsPerPage` and `skip`. #23126. Thanks @Plastic-time.

- Preserve leading zeros in string counters when replaying recorded creates and updates. #22851. Thanks @Plastic-time.

- Reuse up to 1,048,576 UTF-16 code units of serialized JSON for `--token-count` so multi-buffer documents and individual JSON Lines records that fit need only one serialization. #23461. Thanks @ShuaixinHuang.

- Recommend JSON when a CSV or TSV discovery request fails, since `rea mcp add --schema` also rejects JSON Lines. #22906. Thanks @Plastic-time.

- Report the capabilities that Gradle variants offer and dependencies request, so requests for different variants of one module stay distinct. Reject malformed capability lists and bound them with `report_limits.capabilities`. #23339. Thanks @Plastic-time.

- Preserve emoji and single-space lines in long double-quoted YAML output. #22779. Thanks @Plastic-time.

- Apply `--filter-output` to command schemas and structured command manifests before counting or slicing tokens. #23124. Thanks @Plastic-time.

- Report measured durations for `rea mcp add` and honor `--timings` on registration success and failure. #22886. Thanks @Plastic-time.

- Load the TOON encoder only when the CLI encodes a TOON result. #23235. Thanks @XiaoBinGan.

- Report the package and applet AIDs, versions and components of Java Card CAP files. #3645.

- Preserve vertical tabs at the edges of Markdown table headers and cells. #22678. Thanks @Plastic-time.

- Keep global npm updates working when the user enables workspaces in their npm configuration. #22874. Thanks @Plastic-time.

- Print the compiled CLI version for bare `rea --version` without loading the full command runner. #23462. Thanks @ShuaixinHuang.

- Run CodeQL on pull requests from forks when GitHub withholds repository variables.

- Include the verifier CDP command inventory in fast CI test selections for JavaScript and TypeScript script changes. #23127. Thanks @Plastic-time.

- Prevent Knip from caching unresolved CLI and worker imports in an unbuilt checkout. #22673. Thanks @Plastic-time.

- Reject URLs and port-qualified values in `MCP_HOST` and `rea mcp --http --host` before binding the listener. #22898. Thanks @MalikAhed.

- Keep MCP HTTP requests and shutdown available after a response source fails while streaming.

- Report one validation error for an empty or whitespace-only HTTP listener host.

- Reject JSON Lines before `rea mcp add` writes client settings. #22602. Thanks @Plastic-time.

- Report incomplete reads inside a Deno compile section as file read errors with their position in the original file. Invalid section contents still report format errors.

- Report cut MCUboot, Ogg, Android super, Deno, JVM class and UEFI volume signatures as truncated when inspection recognizes the incomplete header. #22107. Thanks @XiaoBinGan.

- Report a non-ZIP Playwright trace as unrecognized and an incomplete ZIP signature as truncated. #23438. Thanks @Ali-Raza-Arain.

- Refresh the CLI update notice when the selected npm registry changes. #22870. Thanks @Plastic-time.

- Reject unsupported report formats before `rea config`, `evidence-export`, `setup` or `update` changes files. #22735. Thanks @Plastic-time.

- Have `rea doctor` name the client or shared skill in setup commands for missing registrations or a missing skill. #22570. Thanks @Plastic-time.

- Save persistent REA launcher paths on Windows when setup runs through an fnm shell. Run `npx rea-agents@latest setup` to refresh registrations that use an active shell path. #24035. Thanks @eyverop.

- Omit current skill copies from the setup plan when another selected copy needs installation or repair. #22834. Thanks @Plastic-time.

- Preserve quoted strings, including numeric and multiline values, when emitting or counting complete TOON CLI output. #22926. Thanks @MalikAhed.

- Keep complete Unicode characters that fit exactly in CLI and MCP failure summaries. #22956. Thanks @MalikAhed.

- Preserve trailing blank lines in YAML output from the CLI. #22556. Thanks @Plastic-time.

- Keep `totalNumberOfItems` at the number of matches when paging a simulated list. #22608. Thanks @Plastic-time.

- Fit retained PTX text and metadata within the response budget and return a continuation when more text remains. #22927. Thanks @MalikAhed.

- Suggest just the matching MCP tool when a call uses its CLI spelling or different capitalization. For example, `inspect-signature` now points to `inspect_signature`.

- Find a tool by its CLI spelling in `discover_tools`. A full name ranks ahead of a partial name, and exact loading still uses the MCP name. #23253. Thanks @MalikAhed and @viehgroup.

- Reuse catalog digests for the Android, Web and Electron, .NET and firmware MCP tool packs on the first session status request. Custom family selections and schema budgets still use their own digests. #1065.

- Skip hashing the tool catalog when the first tool cannot fit on a `tools/list` page. REA still checks every continuation against the current catalog. #23567. Thanks @ShuaixinHuang.

- Bound batch decompile pseudocode pages by response bytes and return a batch summary when the minimum page exceeds the allowance. #23204. Thanks @XiaoBinGan.

- Match equivalent percent-encoded collection names in simulated environments. #22518. Thanks @Plastic-time.

- Sort mixed numeric and text values consistently across simulated list pages. #22481. Thanks @Plastic-time.

- Reject simulated bulk writes that would replay a response keyed by the original target ids. #22587. Thanks @Plastic-time.

- Recognize bracketed directions such as `sorters[0][dir]` in simulated list queries. #22502. Thanks @Plastic-time.

- Keep recorded list membership in simulated environments when `hasNextPage: true` or `isLastPage: false` indicates more results. #22454. Thanks @Plastic-time.

- Serve recorded creates in newest-first lists that started empty. A list holding one entity no longer decides where later creates go. Thanks @mvanhorn.

- Keep simulated list pages that use `maxSize`, `maxResults` or `max_results` when later items add optional fields. #22491. Thanks @Plastic-time.

- Require the recorded values for a simulated document write when its reply echoes only the request body. #22650. Thanks @Plastic-time.

- Avoid choosing a simulated slug source by request field order when several fields yield the same slug. #22785. Thanks @Plastic-time.

- Complete enum values for repeatable CLI options such as `rea doctor --provider`, including the `--provider=value` form. #22433. Thanks @Plastic-time.

- Reject invalid enum values even when a later occurrence of the same CLI option is valid. #22928. Thanks @MalikAhed.

- Recognize list references such as `tagIDs` and `TAG_IDS` in simulated writes. #22645. Thanks @Plastic-time.

- Match text in recorded update values even when it contains quotes or backslashes. Ignore matches in property names. #22807. Thanks @Plastic-time.

- Set `compact: true` for Evidence summary and link pages in the CLI or MCP to share repeated metadata when that makes the page smaller. #23978. Thanks @kllin8154-arch.

- Skip formatting selected MCP Evidence views after cancellation reaches delivery. The retained view and its parent remain available.

- Stop grouping retained JavaScript observations when an MCP caller cancels a fact-group request. #1065.

- Avoid adding listeners to closed provider pipes when cleanup needs another attempt.

- Preserve completed analysis and the original failure if session cleanup fails unexpectedly. A retained artifact session can retry its cleanup. #740.

- Stop encoding a retained Evidence resource when its MCP read is cancelled. The record stays available for another read.

- Recommend only available recovery tools when a retained Evidence resource exceeds the MCP response budget. Sessions with bundle export can save the Evidence even when paging is outside the selected tool families. #1065.

- Reject output paths ending in a separator, `/.` or `/..` before writing an Evidence bundle or snapshot. On Windows, this keeps directory spellings from creating or replacing a file.

- Reject directory spellings for `batch --snapshot` before creating the output directory or running any calls. Report the original path. Thanks @ShuaixinHuang.

- Stop encoding a complete MCP Evidence bundle when the caller cancels. The retained bundle remains available for another request. #1065.

- Reuse file declarations when several Evidence records describe the same artifact.

- Skip MCP HTTP initialization when the client disconnects during a session drain or transport connection.

- Offer only available recovery tools when an MCP error is too large to send. A catalog with Evidence paging can now retrieve the complete retained error without exporting the session. #18939.

- Stop sizing complete Evidence links when an MCP call is cancelled during summary or error delivery. Retained records stay available to other requests.

- Stop counting direct links in a cancelled MCP Evidence summary. Retrying still counts each distinct link once per record. #1065.

- Honor cancellation before projecting summaries from MCP file inspections, including saved .NET traces and Windows event logs. The completed inspection stays available. #1065.

- Stop walking retained Evidence links when the caller cancels an inspection. Later requests can still inspect the retained records. #1065.

- Honor cancellation while scanning Evidence summaries, filtered records, and direct links, including one-row pages. #1065.

- Reject trailing bytes after XAR member zlib streams in macOS package inspection and streaming reads. Thanks @Plastic-time.

- Recover oversized MCP `trace_feature` responses with a page of retained matches or a summary when the first match is too large. Keep exact JSON paging available without storing another record. #8373

- Check for cancellation while scanning an Evidence record for its first JSON page. A retry can read the same record.

- Stop a cancelled jump to a distant JSON page in oversized Evidence. Subsequent pages still return the exact record text.

- Check 1-to-15-byte Godot PCK alignment gaps and tails for nonzero bytes before reporting complete coverage. Thanks @Plastic-time.

- Report the fixed ZIP expansion allowance and distinguish exact byte counts from partial totals for PyTorch, Flutter and Playwright archives. Preserve the PyTorch ZIP decoder window limit. #16518.

- Report the full Godot PCK expansion budget and distinguish a partial ZIP total from an exact retry value in CLI and MCP errors. #16518.

- Report a lower bound on the bytes needed when tar or macOS package reads stop at the expansion limit. The first chunk over the limit can fall short of the full size. #16518.

- Stop a cancelled JavaScript application package-scope scan before starting a source worker.

- Omit successful `rea mcp add` reports and schemas when a TOON token window selects a missing field. #22881. Thanks @Plastic-time.

- Skip main JavaScript source analysis when cancellation arrives during preload analyzer cleanup.

- Stop cancelled JavaScript artifact inventory indexing before checking source selectors or rereading source files.

- Avoid copying the entire list of matching artifact entries when filtering a retained inventory by one entry kind.

- Set `eraseblock_bytes` and `eraseblock_count` under `artifact_limits.ubi_image`. A refusal names the adjustable parameter in `details.reader_limit`. #23084. Thanks @dark13b.

- Report cancellation during JavaScript artifact reader cleanup before classifying the input.

- Honor JavaScript artifact cancellation when the final nested ASAR reader finishes closing, before sorting or validating the collected source files. #1065.

- Stop projecting JavaScript source-map declarations when the MCP caller cancels. Keep completed file observations available as partial Evidence. #1065.

- Index only referenced source-map target paths when constructing artifact inventory edges.

- Stop `compare_source_to_bundle` from reporting a removed file such as `index.js` as `modified` or `split` when the matching files, such as `lib/index.js`, still have the exact bytes of a longer historical path. The removed file is now `unknown`. Thanks @mvanhorn.

- Validate the Linux resource limiter before firmware and JavaScript recovery commands run, and report the output from the probe that failed. #20700. Thanks @555aaditya.

- Validate the Linux resource limiter before EVM interface inspection, preserve retryable host-capacity failures, and report unreadable probes or a changed executable before the worker starts. #20701. Thanks @555aaditya.

- Optionally return Apktool's decoded resource ID declarations in the Android resource inspection result.

- Mark Android boot image coverage as unknown for undecoded header or ramdisk table extensions and nonzero reserved bytes in an AVB footer. Decoded components remain readable. #24184. Thanks @xu91102.

- Report Android boot images with nonzero bytes in AVB gaps or page padding as unknown coverage instead of complete. #23413. Thanks @PCTEJA.

- Mark Android boot and vendor-boot image coverage unknown when trailing bytes are not decoded as an AVB footer. Thanks @Plastic-time.

- Report declared access flags in Android class and method inspection. #22609. Thanks @sx4im.

- Report APK native library ABI directories in Android application graph results.

- Stop reporting a Windows Android verifier's MCP server PID after the connection closes and keep the last diagnostic lines for failed checks. #24905. Thanks @sx4im.

- Compare a locally rebuilt Windows addon with a release manifest offline using `npm run verify:windows-native:artifact -- --reference-manifest PATH`. #4099.

- Keep the Windows addon digest stable across checkout paths when rebuilding with the same MinGW toolchain. #4099.

- Report Java observer shutdown errors alongside the original verification failure on Windows. An observer error already reported during startup, acquisition or exit appears once.

- Preserve SystemRoot in isolated client verification environments so Node.js can start on Windows. #22879. Thanks @Plastic-time.

- Skip Microsoft Store app execution aliases during Windows command lookup so a regular executable later on PATH can be selected; when an alias is the only match, explain that REA cannot launch it and ask for a non-Store install or full path. #23491. Thanks @sx4im and @Plyxen.

- Release a cancelled MCP request while the runtime is starting. Other requests can keep using the same startup.

- Keep the investigation ledger unchanged when a queued MCP cancellation arrives before a saved Evidence bundle is imported. #1065.

- Stop validating more saved process captures when a caller cancels during an Evidence bundle read or export. #1065.

- Stop hashing authenticated Evidence bundles when a caller cancels a comparison. A retry can compare the same bundles. #1065.

- Send the final process cleanup status to MCP clients that cancel a capture when the progress channel is free. Cleanup can finish even if the client stops reading.

- Release a cancelled MCP analysis request while a progress notification is waiting for the transport. Provider work starts only while the request is active. #1065.

- Skip computing selected application views when the MCP request is already cancelled. #1065.

- Show only the Hopper resources that still need cleanup after a retry, including in earlier errors from the same session.

- Report Hopper late-reply recovery only after observing the matching timed-out request drain on the same bridge. Bound the health probe so a stalled request still reaches cleanup. Publish the verification result after cleanup. #340.

- Share one shutdown attempt when cancellation triggers another close call, and allow a retry if cleanup fails. #22964. Thanks @MalikAhed.

- Drain buffered MCP stdio requests when stdin ends during eager startup.

- Run the Ghidra bridge checks when the shared Ghidra and Hopper startup and shutdown coordinator changes. #740.

- Keep a website draft route available after a failed write and report whether the page was created if staging cleanup fails. #22283. Thanks @ShuaixinHuang.

- Report overlapping hash or signature ranges and nonzero undeclared bytes in Android vbmeta authentication blocks as unknown coverage. Thanks @Plastic-time.

- Speed up `npm run verify:module-boundaries` by reading each source file synchronously before parsing it. #22590. Thanks @Plastic-time.

- Report Python analysis-efficiency tests that unittest would silently skip because of their filenames. #22348. Thanks @Plastic-time.

- Select ESP-IDF NVS namespace definitions by page sequence number and entry index. The decoded-size limit accounts for the retained name. #22828. Thanks @Plastic-time.

- Run the real-browser and browser source-map checks when browser script export changes.

- Run the web runtime and source map verifiers when their shared browser MCP helper changes.

- Run real source-map verification for changes to the MCP source location binding.

- Run the packet-capture verifier when its MCP tool bindings change.

- Run the hosted Linux packet-capture checks when their POSIX stubs or stub test helper change. #740.

- Run the signal-recording verifier when its MCP tool bindings change.

- Include tests that reference a changed file through a module URL with a query or fragment in CI test selection. #22368. Thanks @Plastic-time.

- Suggest a Windows drive path when a binary target written as `/c/...`, `/mnt/c/...` or `/cygdrive/c/...` is missing. REA only opens the path you select. #4815.

- Let `rea doctor` check a fully qualified target path even when the working directory is unavailable. #4815

- Resolve fully qualified Windows paths even when the working directory is unavailable. #23456. Thanks @Unknown420-alt.

- Run changed Windows-only tests on Windows when a pull request needs the full portable suite.

- Run affected Windows tests when a PR also selects the Windows package lane. #2190.

- Include tests that read fixture URLs with template expressions in affected-test plans. Keep the full test plan when exact fixture coverage is unknown. #22360. Thanks @MalikAhed.

- Validate JVM Code exception_table bounds and catch_type references before reporting method bytecode present. Thanks @Plastic-time.

- Skip unrelated source files when discovering numeric environment limits in the CI guard. #22176. Thanks @Plastic-time.

- Report the remainder of a stopped `batch_decompile` batch: `total` counts every requested address and `remaining` counts those without a retained item result, in the partial result, retained Evidence, and summary view.

- Summarize a recorded native UI scenario and page its steps without repeating the full recording. #23558. Thanks @AnonAmit.

- Explain how to read all pages of retained Evidence without filling investigation storage when the requested analysis view is unsupported.

- Keep the complete MCP result reachable when investigation storage runs out while saving its selected view. The error includes a way to read the retained result without storing page copies. #1065.

- Read members in desktop ZIP views and exported Python checks when the directory ends with one complete signature record. #24734. Thanks @XiaoBinGan.

- Keep the files in desktop ZIP views and exported Python checks when a comment resembles an empty or invalid ZIP directory footer.

- Report the missing bytes in an empty ZIP64 footer when its declared size is valid. An undersized declaration no longer produces a misleading byte count. #24775. Thanks @XiaoBinGan.

- Reject partial ZIP extra-field headers in desktop state views, exported Python checks and trailing ZIP64 offset lookups. #24737. Thanks @XiaoBinGan.

- Mark created, deleted, unreadable, format-change and binary desktop state
  changes incomplete instead of reporting them complete with zero counts.

- Refuse to publish extraction output with an in-flight write or a file whose write failed. Rollback keeps ownership until cleanup finishes. #22083. Thanks @PCTEJA.

- Document how to find extracted RIFF chunks by filename and byte range, including when an incomplete chunk appears only in metadata. #22305. Thanks @2SinceJuly.

- Read RIFF/XMA2 files with metadata or padding chunks before `fmt `. Preserve chunk order and extraction offsets. #25323. Thanks @ShuaixinHuang.

- Preserve an independent recovery snapshot when the first setup backup path is a hard link, instead of accepting the shared inode as the backup and restricting the live file's mode.

- Check and repair private permissions on the cached Windows helper and its folder before loading it. Refuse to load the helper if REA cannot verify ownership or private access. If a temporary copy stays locked, REA reports the cleanup failure and retries removal before using the cached helper. #22378. Thanks @imawais004.

- Avoid copying earlier checked environment records when grouping another read under the same query. #22177. Thanks @Plastic-time.

- Speed up staged comment checks by reading both versions of changed sources in one Git batch. #22633. Thanks @Plastic-time.

- Skip TypeScript parsing for files that cannot contribute fixed ceilings or authored-only refusals during lint. #22225. Thanks @Plastic-time.

- Resolve mixed-case Windows environment references in `HERMES_HOME` for both Hermes configuration and skill paths. #22304. Thanks @Plastic-time.

- Keep package verification from selecting client configurations and skill directories outside its temporary home through inherited environment variables. #22509. Thanks @Plastic-time.

- Run Windows package checks for changes to supported client definitions, shared configuration paths, MSIX storage and the helpers used by the Windows package verifier. #22799. Thanks @Plastic-time.

- Honor explicit `--threads` and `--type-aware` options in `npm run lint:typed` without passing duplicate flags to Oxlint. #22383. Thanks @Plastic-time.

- Skip the full MCP tool catalog when checking one-shot CLI input or reporting a missing target. IDA loads its input checks when a session needs them.

- Skip loading the full MCP tool catalog during CLI artifact inspection. #23465. Thanks @ShuaixinHuang.

- Keep the generated product catalog and its provider digest stable across build locales. #22325. Thanks @Plastic-time.

- Clarify the YARA fast-scan flags and why reported match counts are lower bounds. #22506. Thanks @XiaoBinGan.

- Show how to repair an incomplete plugin installation when the launcher or MCP runtime path is missing or has the wrong file type. #22340. Thanks @ShuaixinHuang.

- Repair MCP registrations that point to the `rea-agents` launcher in an npx cache entry npm has removed. Run `npx rea-agents@latest setup`.
- Repair REA client registrations after their Bun cache entry disappears, including registrations saved through a launcher alias. Run `npx rea-agents@latest setup`.

- Preserve exact JSON values when `rea setup` migrates existing ZCode fallback servers. #22365. Thanks @MalikAhed.

- Report when Qwen Code will not load REA because `mcp.allowed` in its settings does not list it, including when the list is empty. `rea doctor` and setup name the settings file to change. Thanks @mvanhorn.

- Keep `npx rea-agents@latest setup` in the packaged skill so users can update setup-owned installations. Recovery commands still use the shipped version. #22393. Thanks @Plastic-time.

- Fix `rea update` reporting an npm 404 when the configured default tag is missing but `latest` exists. #22493. Thanks @Plastic-time.

- Report unexplained bytes around ZIP end records as unknown coverage in ZIP, VSIX, NuGet and Python wheel listings. #19758. Thanks @PCTEJA.

- Keep NuGet package members ending in `.rels` in their folder role unless they sit directly in a `_rels/` folder or under `package/`. Thanks @mvanhorn.

- Stop counting retained NuGet dependency groups when an MCP summary is cancelled. A retry returns the full counts for the same Evidence. #1065.

- Check titled and reference-style Markdown links in installed skills and ignore link examples in code. #22271. Thanks @Plastic-time.

- Report stale optional dependency declarations before a build without requiring optional packages to be installed. #22331. Thanks @Plastic-time.

- Skip parsing files that lack the text `extends` when checking for local limit error classes. #22233. Thanks @Plastic-time.

- Stop suggesting CSV, TSV and `--columns` in shell completions for `rea mcp add`. #22292. Thanks @Plastic-time.

- Report an NTFS MFT file cut inside its four-byte `FILE` magic as truncated.

- Reuse parsed MFT slots when correlating NTFS journal references.

- Report recognized binary plist headers cut to two through seven bytes as truncated in `inspect_artifact`. #22012. Thanks @sx4im.

- Report byte bounds for truncated binary plist objects and give the minimum size for the header and trailer together. #24190. Thanks @xu91102.

- Clarify that auditd duplicate and interleaving checks cover the first 4,096 distinct events in file order.
- Recognize auditd logs whose first line ends inside a record header and report damaged records in coverage. #22947. Thanks @XiaoBinGan.

- Distinguish DWARF form operands above the exact integer range from truncated values and keep reading later attributes when the operand ends. #24898. Thanks @XiaoBinGan.

- Report a malformed DWARF abbreviation table when only its attribute name or form is zero, instead of decoding a zero-name attribute as part of a complete unit DIE. Thanks @Plastic-time.

- Report a MetaTrader MQL program cut inside its three-byte `EX-` or `EX5` magic as truncated.

- Reuse a bounded read buffer and skip byte-by-byte counting for zero-filled padding in Mach-O universal files and MetaTrader programs. Inventory still reports the first nonzero byte and any unchecked ranges.

- Skip repeated Mach-O checks when the file signature rules out a universal binary.

- Stop reading padding between .NET bundle members when inspection is cancelled or the reader is closed.

- Check contributor credit in release notes when a commit link uses uppercase hexadecimal digits or a mixed-case GitHub host. #22245. Thanks @Plastic-time.

- Report a DDS texture cut inside its four-byte `DDS ` magic as truncated.

- Check DDS payload sizes for legacy Direct3D formats 116 and 117 and packed `UYVY` and `YUY2` pixels. Report unknown coverage when a numeric FourCC could name either a Direct3D 9 or DXGI format. #24568. Thanks @Plastic-time.

- Check DDS payload sizes for DXGI YUY2, Y210, and Y216 packed pixels, including partial payloads. #25547. Thanks @2SinceJuly.

- Return exit code zero for a successful environment comparison even when a recorded value contains an error object. #18940.

- Return a failing status when a CLI command writes partial output and rejects without an error message. #22334. Thanks @ShuaixinHuang.

- Keep error reporting and cleanup running when a thrown value cannot be converted to text. #23476. Thanks @Unknown420-alt.

- Recognize short ar archives and Godot packs that contain a tar marker. Report a cut-off tar header even if the first filename starts with `GDPC`.

- Report a tar archive, or a Debian package control or data tar, as malformed at a second per-file pax header, GNU long name or long link before the member they describe, instead of silently choosing between them. #22237. Thanks @Plastic-time.

- Accept a leading UTF-8 BOM in npm manifests and lockfiles during `deps:check`. #22261. Thanks @Plastic-time.

- Report a plain Mega Drive ROM cut inside its four-byte `SEGA` magic as truncated. #22121. Thanks @XiaoBinGan.

- Stop validating and summarizing a retained VSIX package when MCP cancels the request. The original inspection remains available. #1065.

- Report a VS Code extension (.vsix) cut inside its four-byte ZIP signature as truncated.

- Distinguish Java classes from universal Mach-O binaries in VSIX inventories and recognize FAT64 Mach-O members in both byte orders. #25328. Thanks @ShuaixinHuang.

- Ignore a trailing ZIP candidate when its first entry points to another disk or lacks a complete ZIP64 disk number. #24725. Thanks @XiaoBinGan.

- Read optional ZIP64 archives even when the archive comment ends with bytes that resemble another directory footer. #23766. Thanks @XiaoBinGan.

- Report truncated ZIP archives whose entry sizes follow the data, with an undetermined entry boundary when the descriptor cannot be established. #23477. Thanks @Febrianggi.

- Report invalid UTF-8 in Ogg Opus user comments, including comments split across pages. Vendor metadata and audio remain available. #25637. Thanks @ShuaixinHuang.
- Report invalid UTF-8 in long Ogg Opus vendor strings, including strings split across pages. The vendor display limit and audio extraction stay unchanged. #25700. Thanks [@ShuaixinHuang](https://github.com/ShuaixinHuang).

- Report an Ogg Opus file whose OpusTags packet ends inside its vendor or comment list as truncated, instead of listing the bytes after it as complete audio. #22565. Thanks @Plastic-time.

- Report a macOS package CPIO payload cut inside its odc magic as truncated.

- Verify whether a caller-selected Solidity metadata file matches the IPFS commitment in local EVM bytecode. #14967. Thanks @akshad-exe.

- Map EVM byte PCs to Solidity source locations using a selected compiler artifact. Include snippets when the supplied source bytes match the compiler metadata. #23509. Thanks @imawais004.

- Inspect saved Solidity compiler JSON through the CLI and MCP. Select the source file, contract, and creation or runtime bytecode to see the recovered interface with compiler-artifact provenance. #12743. Thanks @akshad-exe.

- Pin Solidity source-map attribution to a trusted compiler-output SHA-256. Snippets from unpinned artifacts are marked as candidates.

- Report an HFS+ or HFSX volume header cut before its version as truncated.

- Raise limits per call for web projections, audit logs, Android mappings and Vineflower output. Clients should read `details.limit` or `details.reader_limit` when a refusal reports `adjustable_budget` in place of `fixed_ceiling`. #24293. Thanks @gaurav-d03.

- Set separate file and retained fact limits for `inspect_cargo_manifest`. On refusal, clients should read `details.limit` in place of `fixed_ceiling`. #21928. Thanks @dark13b.

- Report an Electron executable that ends inside its fuse sentinel as a truncated fuse wire.

- Preserve empty query and fragment delimiters in exported Markdown and localized website links. #21988. Thanks @MalikAhed.

- Reject directory-index URLs for website assets and report broken SVG filter image references. #22467. Thanks @ShuaixinHuang.

- Explain how to read a larger JavaScript analysis in the setup guide and request the complete record in the Electron walkthrough that uses its graph.

- Add a runnable Notes export trace to the Electron walkthrough. It points to the IPC call and handler in the example source.

- Keep the previous website link audit report when a write fails and preserve its file permissions when replacing it. #22212. Thanks @ShuaixinHuang.

- Refuse a website link audit report destination that would overwrite authored Markdown or write through a file symlink. #22287. Thanks @ShuaixinHuang.

- Keep website link audit reports outside the generated preview to preserve published files. #22382. Thanks @ShuaixinHuang.

- Keep titled icon links in downloaded guide Markdown, including icons nested inside visible wrappers. #22478. Thanks @ShuaixinHuang.

- Check SVG paint fragments against the documents that link or import their stylesheets. #22475. Thanks @ShuaixinHuang.

- Keep the Aegis demo interactive while translations load and refresh labels on results already displayed. #21412. Thanks @XiaoBinGan.

- Set file, signing block, signer and report limits per call to `inspect_apk_signature`. On refusal, clients should read `details.limit` for the parameter to change. #21989. Thanks @dark13b.

- Report ESP32-family images with a known chip ID and a cut fixed header as truncated. #21386. Thanks @XiaoBinGan.

- Report a UF2 file cut inside its first 512-byte block after the start magic as truncated.

- Read V8 code caches from Electron 45.8.2 and other builds whose header has a 32-byte source field, instead of refusing them as malformed. When that field holds a digest, the result reports an unknown source length. Thanks @mvanhorn.

- Report a NuGet package cut inside its ZIP signature as truncated.

- Include named npm install steps in CI job timing reports. Thanks @Plastic-time.

- Keep duplicate scan reports when paths are passed after jscpd's `--` separator. Thanks @Plastic-time.

- Keep the last lint diagnostics when requesting Oxlint help, version, rules, configuration, or file lists through the lint report script or `npm run lint:typed`. #21731. Thanks @Plastic-time.

- Report IL2CPP metadata that ends inside the version 108 header as truncated. #21452. Thanks @XiaoBinGan.

- Set `max_dynamic_symbols` for ELF dynamic symbol tables and GNU hash decoding. `max_imports` limits retained imports separately. Clients should allow for a missing `required_value` when the scan stops before the total is known. #22000. Thanks @dark13b.

- Report Mega Drive SMD dumps cut inside the first block as truncated.

- Point Ghidra doctor at the installation instead of a new JDK when the installation's Java bounds cannot be read. #21765. Thanks @Plastic-time.
- Keep Linux and macOS Ghidra launches from leaving HotSpot performance files in a shared temporary directory. #21480. Thanks @Entrpi.

- Report the field, offset and minimum byte counts for incomplete NIBArchive tables and values. #24189. Thanks @xu91102.

- Report a NIBArchive file whose surviving bytes end before its declared tables as truncated.

- Report a UnityFS file cut just before its signature terminator as truncated with the required byte count. #21553. Thanks @XiaoBinGan.

- Tell people to add the REA registration, not refresh it, when doctor finds a client with no REA registration. #21784. Thanks @Plastic-time.

- Keep edits to the detailed duplication check and its npm hooks on the code CI lane instead of also starting installed-package runtime checks. Thanks @Plastic-time.

- Keep runtime qualification for unknown CI inputs that share the static task context recorder's basename. #22186.

- Keep the full CI test fallback for fixture paths shown only in comments and for dynamic relative import arguments. #21513. Thanks @2SinceJuly.

- Read and edit REA user settings saved with a UTF-8 byte order mark, such as files written by Windows PowerShell 5.1 with `Set-Content -Encoding utf8`. #21794. Thanks @Plastic-time.

- Trace static Vitest template arguments when selecting affected tests. #21519. Thanks @XiaoBinGan.

- Include tests affected by changed dependencies reached through static CommonJS `require()` calls. #21556. Thanks @2SinceJuly.

- Keep native Windows tools available when Windows drops the requested access restrictions on a new private file or folder. REA reapplies the permissions and verifies them before use. #17364. Thanks @ARUTC.

- Report why native Windows cannot run the Kuna provider separately from what to do instead, so doctor no longer repeats the same text as both detail and remediation. #21800. Thanks @Plastic-time.

- Report truncated MetaTrader EX4 and EX5 resource sections with their available and required byte counts. #21358. Thanks @XiaoBinGan.

- Keep existing duplication reports when listing jscpd formats or semantic models, or printing its merged configuration. Thanks @Plastic-time.

- Keep both file names in Windows duplicate-code reports relative to the checkout when they are on its volume. #21829. Thanks @Plastic-time.

- Require pending fixed ceilings to name a positive tracking issue number. #21589. Thanks @2SinceJuly.

- Report a .NET bundle cut before or inside its bundle ID as truncated with the missing byte extent.

- Report the aligned offset and available bytes when a systemd journal ends before a declared object header is complete. Keep unrelated trailing bytes separate.

- Report a systemd journal cut inside its eight-byte `LPKSHHRH` signature as truncated with its available and required byte counts. Thanks @Plastic-time.

- Report Game Boy ROMs with a recognized logo and an incomplete header as truncated. #21373. Thanks @XiaoBinGan.

- Report IL2CPP metadata that ends inside its four-byte magic as truncated. Thanks @Plastic-time.

- Report a Game Boy Advance ROM with a recognized logo and an incomplete header as truncated. #21441. Thanks @XiaoBinGan.

- Distinguish SQLite allocation failures from JavaScript heap exhaustion. A native allocation failure no longer reports the worker’s JavaScript heap size as the cause.

- Report a SQLite database cut inside its 16-byte signature as truncated, with the available and required header byte counts. Thanks @Plastic-time.

- Report Kuna as unconfigured in both the doctor inspection and its installation check when `REA_KUNA_COMMAND` is unset on an unsupported host. #21806. Thanks @Plastic-time.

- Reject malformed Unicode in saved provider paths before loading or writing settings. #22957. Thanks @MalikAhed.

- Report a Hermes bytecode file cut before its version is complete as truncated, with the available and required byte counts. #21426. Thanks @XiaoBinGan.

- Read an IDA MCP registration saved as UTF-8 with a byte order mark, such as one written by Windows PowerShell 5.1 with `Set-Content -Encoding utf8`. #21819. Thanks @Plastic-time.

- Set `max_file_bytes`, `max_sentinels_per_slice` and `max_fuses` per call to `inspect_electron_fuses`. Read `details.limit` for the parameter to change. The fuse limit covers all slices together. #22001. Thanks @dark13b.

- Report a Windows shortcut cut after its signature as truncated, with its available and required header byte counts. #21445. Thanks @XiaoBinGan.

- Report a Bink 2 file that ends after the `KB2` magic as truncated with its available and required header byte counts.

- Report SWF files ending before the final signature byte as truncated with the fixed header’s required byte count. #21580. Thanks @XiaoBinGan.

- Report truncated NSO segments with their file offset and available and required byte counts. #21392. Thanks @XiaoBinGan.

- Count zero mip padding as level alignment in KTX2 files that use PVRTC, ASTC 3D, A8, single-plane 4:2:2, packed 16-bit or ARM extension formats, so their coverage is no longer reported as unknown. Thanks @mvanhorn.

- Report Android DTBO files cut before the final signature byte as truncated. #21577. Thanks @XiaoBinGan.

- Report a kernel configuration as incomplete when its embedded gzip signature ends after the first byte. #21681. Thanks @XiaoBinGan.

- Report Vulkan pipeline cache files cut one byte before the complete signature as truncated. #21609. Thanks @XiaoBinGan.

- Recognize the Mega Drive EEPROM save type `0xE8` in the ROM header instead of reporting it as unknown, so it no longer marks inventory coverage unknown. Thanks @mvanhorn.

- Include requested and received byte counts for short Rust dependency section reads, including separate PE padding reads.

- Report a Rust dependency section cut inside its zlib stream as truncated. #21503. Thanks @XiaoBinGan.

- Keep ISO 9660 file trees and Kubernetes audit records visible when a name contains the Switch signature `NRO0`. A lone signature still identifies a damaged NRO when no stronger match is available. #16515.

- Keep Unix `ar` archives recognizable when the first member name contains `NRO0` at the position used by a Nintendo Switch executable signature.

- Report a cut ar member header as truncated and keep readable members in the partial inventory.

- Classify empty files and unrelated inputs up to eight bytes as `unrecognized` in `inspect_model_artifact`. A lone pickle protocol marker still reports a truncated file. #23428.

- Report a model file cut after the pickle protocol marker as truncated. #21446. Thanks @XiaoBinGan.

- Report unindexed GGUF bytes before and between declared tensors and mark tensor-range coverage partial when those gaps are present. #21706. Thanks @PCTEJA.

- Recognize explicit MCP client validators in parenthesized options, including objects with comparison expressions and trailing commas. #21581. Thanks @XiaoBinGan.

- Report truncated NRO segments and assets with the required and available byte counts.

- Report unknown coverage for Android sparse images with undecoded file or chunk header bytes. Keep the expanded image available. #24551. Thanks @XiaoBinGan.

- Locate nonzero reserved bytes in Android sparse chunk headers and mark inventory coverage unknown without changing expanded image bytes. #24026. Thanks @2SinceJuly.

- Report Android sparse images cut before the final magic byte as truncated at the fixed header. #21594. Thanks @XiaoBinGan.

- Flag GitHub blob links that lack a file path or point to a directory. #21458. Thanks @XiaoBinGan.

- Report the count and first offset of nonzero bytes outside declared regions in the Nintendo DS cartridge unreadable area. Coverage remains unknown when those bytes are present. #24067. Thanks @sx4im.

- Name the ARM9i and ARM7i binaries a Nintendo DSi or DSi-enhanced ROM header declares and report unknown inventory coverage instead of complete. Thanks @mvanhorn.

- Report broken GitHub source links that point at a submodule. #21583. Thanks @XiaoBinGan.

- Keep GitHub source links unverified when the Contents API returns an unrecognized response type. #22170.

- Keep GitHub topics, sponsorship, and marketplace links in the website audit without probing for repositories. #21616. Thanks @2SinceJuly.

- Report the first non-erased byte after an MCUboot image without counting the entire tail as non-erased. #23448.

- Report truncated MCUboot unprotected TLV headers with their required and available byte counts. #21380. Thanks @XiaoBinGan.

- Pass the sibling `.dSYM` to Ghidra for x86_64 slices of universal Mach-O files whose linker sets the `CPU_SUBTYPE_LIB64` bit, as LLVM's lld does. Thanks @mvanhorn.

- Select a matching Mach-O dSYM explicitly for Ghidra analysis through `--dsym-path` or `open_binary.dsym_path`. The selected companion is verified against the executable's CPU slice and UUID. #1193. Thanks @jimpablo.

- Name the MCUboot `ENC_X25519_SHA512` (`0x34`), decompression (`0x70`..`0x73`) and UUID (`0x74`, `0x75`) TLV types, and list an `ENC_X25519_SHA512` wrapped key in `encryption_tlvs`. Thanks @mvanhorn.

- Report a PS-X EXE file that ends inside its eight-byte magic after `PS-X` as a truncated header. Thanks @Plastic-time.

- Flag an incomplete Android boot or vendor boot header page even when the image declares no components. Report the available and required header bytes. #24406. Thanks @XiaoBinGan.

- Report Android boot and vendor boot images with a seven-byte signature cut at EOF as truncated. #21548. Thanks @XiaoBinGan.

- Report a Bun standalone file with its trailer marker and an incomplete suffix as truncated. #21424. Thanks @XiaoBinGan.

- Report measured `offset`, `field`, `available_bytes`, and `required_bytes` for truncated Bun standalone sections, length prefixes, and trailers across CLI and MCP failures.
- Report the full expansion budget needed to retry a Bun standalone, Node.js SEA, Deno standalone, wxapkg or ISO 9660 listing, including repeated references to the same bytes. #16518

- Report an incomplete Image4 file read as an integrity failure when the requested bytes fit in the file. A container that declares data past its end still reports truncation. #25214. Thanks @xu91102.

- Ignore Image4 magic outside the declared outer sequence. #24361. Thanks @XiaoBinGan.

- Report a cut Image4 magic as truncated with the observed and required byte counts. #21607. Thanks @XiaoBinGan.

- Name the loader section and report its file offset and byte counts when a PEF loader header is incomplete. #24315. Thanks @XiaoBinGan.

- Report a cut Apple partition-map signature in a disk image as truncated in inventory and target resolution. #21662. Thanks @XiaoBinGan.

- Translate separate website paragraphs when their optional closing tags are omitted.

- Translate website pages that omit closing head or body tags. #21465. Thanks @XiaoBinGan.

- Discover indexable website pages once for both the sitemap and Markdown downloads.

- Refuse website draft routes that would turn a published Markdown download into a directory, including translated routes. #22373. Thanks @ShuaixinHuang.

- Report a .NET resource set cut inside its four-byte magic as truncated. Thanks @Plastic-time.

- Resolve each runtime script path once per page when collecting website translation messages. #21559. Thanks @ShuaixinHuang.

- Translate definition lists with omitted item end tags, including grouped descriptions. #21403. Thanks @XiaoBinGan.

- Reject BAML text records missing a required converter ID or literal source coordinates. #24840. Thanks @XiaoBinGan.

- Recognize a BAML file cut inside its MSBAML signature so `inspect_baml` reports it as truncated. Thanks @Plastic-time.

- Report missing form label and datalist target IDs during website verification. #21586. Thanks @ShuaixinHuang.

- Report missing details, error message, and reading-order targets in website accessibility checks. #21682. Thanks @XiaoBinGan.

- Place translation fallback notices in the visible main region and report pages where no such region exists. #21546. Thanks @ShuaixinHuang.

- Place the guide section-copy button beside the visible heading and use that heading for its accessible name. #24328. Thanks @MalikAhed.

- Keep headings in hidden sections out of the website contents list and skip their copy-link buttons. #21714. Thanks @XiaoBinGan.

- Translate website list items when their optional closing tags are omitted. #21356. Thanks @XiaoBinGan.

- Report a WebAssembly module cut inside its header as truncated in `inspect_rust_binary`, with the header field and its available and required bytes. Thanks @Plastic-time.

- Require a translated page’s English hreflang link to point to its own route. #21595. Thanks @2SinceJuly.

- Reject new website pages whose routes are already generated for a translation. #21468. Thanks @ShuaixinHuang.

- Read Android DTBO version 2 entry tables, which the Android 17 `mkdtboimg` can write, with their flags and eleven custom words instead of refusing the image. Thanks @mvanhorn.

- Report an APK cut inside its four-byte ZIP signature as truncated. Thanks @Plastic-time.

- Require the default language link in each website translation group to point to its English edition. #21558. Thanks @ShuaixinHuang.

- Translate website table captions with inline markup as a single unit. #21447. Thanks @XiaoBinGan.

- Translate visible button input captions while preserving named submit values. #21588. Thanks @ShuaixinHuang.

- Translate website tables with omitted cell, row, and section end tags. #21421. Thanks @XiaoBinGan.

- Report a macOS package Payload that holds only the first gzip magic byte as a truncated gzip stream instead of unsupported compression. Thanks @Plastic-time.

- Translate website selection choices when option and group end tags are omitted. #21438. Thanks @XiaoBinGan.

- Translate ARIA placeholders and braille labels on the website. #21599. Thanks @2SinceJuly.

- Translate visible labels on website options, groups, and media tracks. #21460. Thanks @2SinceJuly.

- Translate spoken widget values and role descriptions while preserving numeric values and element references. #21573. Thanks @ShuaixinHuang.

- Preserve visible breadcrumb metadata after self-closing templates inside SVG and MathML.

- Preserve the current breadcrumb label when it follows a wrapped navigation link. #21587. Thanks @ShuaixinHuang.

- Report a LabVIEW RSRC file cut inside its six-byte magic as a truncated header, with the available and required byte counts. Thanks @Plastic-time.

- Use image alternatives when publishing breadcrumb names for search engines. #21629. Thanks @ShuaixinHuang.

- Preserve breadcrumb links and labels when authored HTML uses self-closing paragraph or link tags. #21374. Thanks @XiaoBinGan.

- Report the smallest possible file size for a truncated wxapkg member table or data region. #24149. Thanks @xu91102.

- Report an encrypted WeChat mini-program package that ends just before the last byte of its `V1MMWX` magic as truncated. Thanks @Plastic-time.

- Protect authored favicon and social image paths from generated website output. #21544. Thanks @ShuaixinHuang.

- Report a GPU code object file cut inside its CUDA fatbinary, Clang offload bundle or CCOB magic as a truncated header, with the available and required byte counts. Thanks @Plastic-time.

- Report measured Clang offload bundle limits, keeping directory bytes as a lower bound for report size and suppressing retries above the accepted ceiling. #25522. Thanks @2SinceJuly.

- Preserve sharing metadata and the document body when authored HTML uses `<head/>` or `<body/>`.

- Verify that each contributor card points to the GitHub profile of the declared user. #21591. Thanks @ShuaixinHuang.

- Keep website verification diagnostics when a local path cannot be resolved. #21475. Thanks @ShuaixinHuang.

- Preserve website titles and page metadata that appear after an early head closure, up to the start of the body. #21428. Thanks @XiaoBinGan.

- Keep the generated preview usable if publication is interrupted, and report any backup left by interrupted cleanup. #22255. Thanks @ShuaixinHuang.

- Keep the original preview build error and report the staging path if cleanup also fails. #22381. Thanks @ShuaixinHuang.

- Reject social preview PNGs whose pixels cannot be decoded, even when their checksums pass. #21532. Thanks @2SinceJuly.

- Protect authored discovery files before publishing the website’s generated skill archive and catalogs. #21578. Thanks @XiaoBinGan.

- Preserve translation markers and message scripts when an HTML page omits the opening head tag. #21493. Thanks @XiaoBinGan.

- Use the declared ROM size for Mega Drive checksum checks, including ROMs mapped at nonzero addresses.

- Report an NSO or NRO file that ends just before the last byte of its magic as a truncated header. Thanks @Plastic-time.

- Pause showcase rotation while the page is hidden and resume from the same progress.

- Keep the selected showcase tab when a queued rotation finishes just after a manual choice. #21741. Thanks @2SinceJuly.

- Report a uImage file that ends just before the last byte of its signature as a truncated header. Thanks @Plastic-time.

- Keep the dinosaur demo playable while labels load or when they fail. #21406. Thanks @XiaoBinGan.

- Update the website theme color when its metadata name uses mixed case. #21562. Thanks @2SinceJuly.

- Include byte counts for short iNES and NES 2.0 headers and for payloads with an exactly representable end. #24185. Thanks @xu91102.

- Report the offset of the first nonzero reserved byte in classic iNES headers. Thanks @XiaoBinGan.

- Report a Nintendo 64 ROM that ends just before the last byte of its z64, v64 or n64 magic as a truncated header. Thanks @Plastic-time.

- Keep middle and right pointer presses from triggering the dinosaur demo. #21521. Thanks @XiaoBinGan.

- Recognize an Android OTA payload cut inside its four-byte `CrAU` magic and report its header as truncated with the available and required byte counts. Thanks @Plastic-time.

- Report nonzero bytes hidden between .NET single-file bundle members or before the manifest as unknown inventory coverage instead of complete. #12709.

- Keep browser shortcuts available while the dinosaur demo canvas has focus. #21482. Thanks @XiaoBinGan.

- Preserve focus and leave the dinosaur demo idle when a modified primary click lands on its canvas. #21604. Thanks @XiaoBinGan.

- Keep browser shortcuts available when a showcase tab has focus. #21365. Thanks @2SinceJuly.

- Recognize a uClinux bFLT executable cut inside its four-byte `bFLT` magic and report its header as truncated with the available and required byte counts. Thanks @Plastic-time.

- Move keyboard focus to Reset after finishing a calculation in the percentage demo. #21484. Thanks @2SinceJuly.

- Keep the current page’s disclosures closed when a fragment opens in a new tab through an inherited target. #21598. Thanks @2SinceJuly.

- Keep canonical links, language links, and image preloads aligned with how browsers split HTML link relations. #21673. Thanks @2SinceJuly.

- Leave the current page’s disclosures closed when a fragment link opens a new tab. #21461. Thanks @2SinceJuly.

- Report reserved cluster flags in EROFS compressed file indexes while keeping other files readable. #25642. Thanks @XiaoBinGan.

- Report unknown coverage for nonzero reserved bytes in an EROFS superblock while keeping the file list and contents. #24867. Thanks @XiaoBinGan.

- Report incomplete EROFS directory listings when an entry has a nonzero reserved byte. Files in unaffected directories remain readable. #25429. Thanks @XiaoBinGan.

- Keep ext4 directory entries from using group descriptors or inodes beyond the declared filesystem, even when the image contains more bytes. #24892. Thanks @XiaoBinGan.

- Report a minimum byte allowance when a Linux romfs directory walk stops early. A complete inventory still reports the exact total. #16518.

- Report how many volume name bytes are present and the minimum needed for the missing terminator in a short romfs image. #24344. Thanks @XiaoBinGan.

- Report a romfs image cut inside its eight-byte `-rom1fs-` magic as truncated with its available and required byte counts. Thanks @Plastic-time.

- Reject a qualified npm package whose release channel disagrees with its version before preparing publication.

- Keep the website theme switch usable when label translations fail to load.

- Report short files with unrelated bytes as unsupported in `inspect_devicetree`. A matching but incomplete devicetree signature still reports a truncated header. #23432.

- Report a devicetree blob cut inside its four-byte FDT magic as a truncated header in `inspect_devicetree`, with the available and required byte counts. Thanks @Plastic-time.

- Keep the website theme switch usable when a page has no theme-color metadata. #21501. Thanks @XiaoBinGan.

- Report nonzero padding after known Android vbmeta descriptor fields while retaining the decoded values. #24893. Thanks @XiaoBinGan.

- Recognize an Android vbmeta image cut inside its four-byte `AVB0` magic and report its header as truncated with the available and required byte counts. Thanks @Plastic-time.

- Dismiss the website's language suggestion when another tab saves a choice and restore focus when needed. #21433. Thanks @2SinceJuly.

- Offer a browser-language suggestion only when the website declares a matching alternate link. #21745. Thanks @XiaoBinGan.

- Keep reading-page progress and section links usable when labels fail to load. #21371. Thanks @XiaoBinGan.

- Name the `gfx1260` processor when an AMDGPU code object declares it in its ELF header, instead of reporting no target. Thanks @mvanhorn.

- Show reading-page controls immediately and update their labels when translations load.

- Preserve link and image titles that end in a backslash in Markdown exports. #21497. Thanks @ShuaixinHuang.

- Keep contributor search usable while translated result counts load or when translation fails.

- Report a Hermes bytecode file cut inside its eight-byte magic as a truncated header. Thanks @Plastic-time.

- Preserve literal image descriptions in the page and section Markdown exports. #21473. Thanks @ShuaixinHuang.

- Preserve repeated spaces in inline commands and sample output in website Markdown downloads and section copies. #22372. Thanks @ShuaixinHuang.

- Keep guide search available while translations load and when they fail. #21394. Thanks @2SinceJuly.

- Preserve contributor searches when Escape cancels text composition. #21363. Thanks @2SinceJuly.

- Restore the contributor list and count when browser history restores a search query. #21508. Thanks @2SinceJuly.

- Keep home showcase and percent controls usable when translations fail to load. #21383. Thanks @2SinceJuly.

- Report a Windows shortcut cut inside its 20-byte HeaderSize and CLSID signature as truncated. Thanks @Plastic-time.

- Stop reporting the random node of a version-1 UUID in a Windows shortcut as a network card address. `mac` is now null for such a UUID. #24593. Thanks @Plastic-time.

- Keep website copy controls usable when translations fail to load. #21413. Thanks @2SinceJuly.

- Keep heading-link copy feedback tied to the latest clipboard attempt. #21530. Thanks @XiaoBinGan.

- Start the navigation on short home pages at the first section. #22141. Thanks @XiaoBinGan.

- Hide Copy buttons when printing website pages. #22162. Thanks @XiaoBinGan.

- Keep feedback from code copy buttons tied to the latest clipboard attempt. #21722. Thanks @2SinceJuly.

- Enable website copy controls while translations load and update active feedback when the labels arrive. #21825. Thanks @Zarl-prog.

- Report a model artifact that ends inside the four-byte ZIP local header signature as truncated. Thanks @Plastic-time.

- Report x86 string port I/O that Ghidra lists with a `.REP` suffix, such as `INSW.REP` and `OUTSB.REP`, in `inspect_procedure_hardware_instructions`. Thanks @mvanhorn.

- Report ZIP archives cut inside a declared entry or central directory record as truncated, with the available and required byte counts. #23265. Thanks @Febrianggi.

- Report truncated ZIP records in Python wheels, NuGet packages and VS Code extensions with the available and required byte counts. #23502. Thanks @2SinceJuly.

- Update the reading-page contents highlight when a section link is copied. #21491. Thanks @XiaoBinGan.

- Normalize the port after an IPv6 address with a zone, such as `[fe80::1%en0]:56247` or `http://[fe80::1%en0]:56247`, in process captures. Captures now record port normalization as `contextual-endpoints-v4`; recapture both sides before comparing with an earlier capture that normalized ports. Thanks @mvanhorn.

- Preserve HTML validators and ranges when a requested Markdown sidecar is unavailable. #21430. Thanks @2SinceJuly.

- Keep the multipart boundary when a Markdown sidecar returns multiple byte ranges. #21534. Thanks @2SinceJuly.

- Report a GGUF model file cut inside its four-byte magic as a truncated header. Thanks @Plastic-time.

- Release unused Markdown metadata streams when the website checks conditional or multipart responses. #21743. Thanks @2SinceJuly.

- Keep the website page available when an optional Markdown asset lookup fails. #21459. Thanks @2SinceJuly.

- Report the available and required byte counts for truncated Image4 headers and values. #21236. Thanks @2SinceJuly.

- Report available and required header bytes when a selected DMG ends just after its GPT signature. #21506. Thanks @XiaoBinGan.

- Report ELF-layout Qualcomm MBN trailing bytes, hash-segment slack, and segment ranges past the file end as unknown inventory coverage instead of complete. #23404.

- Report an ELF file cut inside its four-byte magic, its 16-byte identification, or its 52- or 64-byte header as truncated in `inspect_elf_dependencies` and `inspect_elf_notes`, with the available and required byte counts. A file of 1 to 3 bytes that differs from the start of the ELF magic is `unrecognized` in these and the other ELF readers, instead of a truncated or malformed ELF. Thanks @Plastic-time. #22070

- Verify and localize responsive image preload candidates. #21376. Thanks @2SinceJuly.

- Report blank responsive image candidate attributes during website verification. #21563. Thanks @2SinceJuly.

- Preserve literal link and image examples in website Markdown exports. #21471. Thanks @ShuaixinHuang.

- Use the active main region when building guide Markdown and search results. #21498. Thanks @ShuaixinHuang.

- Omit invisible guide titles and section labels from website search results. #21590. Thanks @ShuaixinHuang.

- Include image alternative text in guide search titles and section labels. #21545. Thanks @ShuaixinHuang.

- Keep guide search and copied sections when a language tag and its directory differ only in case. #21560. Thanks @ShuaixinHuang.

- Audit external asset links in published CSS files. #21397. Thanks @2SinceJuly.

- Report nonzero bytes after a UF2 block payload as unknown coverage. Thanks @Plastic-time.
- Report nonzero UF2 padding between the two metadata locations without dropping the declared firmware payload. #25599. Thanks @2SinceJuly.

- Report in setup and doctor when `gemini mcp disable` has turned REA off in Gemini CLI, and name the command that turns it back on. Thanks @mvanhorn.

- Open guide search when its metadata name uses mixed case. #21601. Thanks @2SinceJuly.

- Skip CSS namespace identifiers when checking asset links. #21474. Thanks @ShuaixinHuang.

- Ignore URLs used only in CSS feature tests during resource verification. #21575. Thanks @ShuaixinHuang.

- Report certificate common names in macOS package signatures as the certificate stores them. A signer named `Acme, Inc.` no longer appears as `Acme\, Inc.`, and text from other name fields is no longer reported as the common name. Thanks @mvanhorn.

- Ignore resource URLs used only in CSS media and container conditions. #21613. Thanks @XiaoBinGan.

- Check quoted CSS `image()` sources for missing website assets and external links. #21690. Thanks @XiaoBinGan.

- Report missing or invalid HTML popover targets during local website verification. #21739. Thanks @2SinceJuly.

- Use portable CI for Lua bytecode changes and select macOS when affected tests need it.

- Run packaged Windows, binary-layout, EVM and Ghidra checks when their shared MCP verifier helper changes. #740.

- Run each hosted verifier that uses the shared run helper when that helper changes. #2190.

- Run container detection and inventory tests when CI checks changes to ZIP and ASAR readers.

- Run the device-tree CLI and MCP acceptance tests when the device-tree parser changes. #740.

- Run real JavaScript recovery verification when the application analysis code that reads recovered sources changes. #740.
- Run real JavaScript recovery verification when the source analysis workers or their wiring change. #740.
- Run JavaScript recovery verification when the shared verifier source loader changes. #2190.

- Run type-aware lint on changed website scripts during pull request checks and keep the full diagnostics.

- Count type-wrapped authored budget refusals in the fixed-ceiling CI guard. #21504. Thanks @XiaoBinGan.

- Report GitHub App installation tokens in the longer `ghs_APPID_JWT` format, including Actions `GITHUB_TOKEN` values, as `github.token` in `rea audit-release-exposure`. Thanks @mvanhorn.

- Reject empty fixed-ceiling registry entries so removed declarations cannot leave stale paths. #21554. Thanks @XiaoBinGan.

- Identify truncated gzip payloads when inspecting macOS installer packages. #21248. Thanks @XiaoBinGan.

- Report incomplete final Intel HEX and S-record lines as truncated when they end before the declared byte count.

- Identify auditd logs with a cut first record header and keep complete events when only the final header is cut. #21429. Thanks @XiaoBinGan.

- Explain during setup when REA uses a separate tool for deeper analysis of compiled programs. #21440. Thanks @Monochrome-debug.

- Resolve responsive image sources and their figure translations on localized website pages. #21281. Thanks @XiaoBinGan.

- Report when Claude Code's managed `allowedMcpServers` list leaves out REA and `allowManagedMcpServersOnly` is on, instead of calling the registration aligned. Setup and `rea mcp add` stop and name the policy file. Thanks @mvanhorn.

- Keep local CSS images reachable on translated website pages and require translations for the figures they use. #21732. Thanks @XiaoBinGan.

- Match alternate-language tags case-insensitively when verifying website links. #21494. Thanks @2SinceJuly.

- Verify local asset links inside SVG style attributes. #21396. Thanks @2SinceJuly.

- Match website HTML and Markdown responses to the media parameters in the Accept header. #21566. Thanks @XiaoBinGan.

- Skip invalid website Accept ranges with a missing media parameter value before the quality weight. #21688. Thanks @2SinceJuly.

- Check local asset links in inline HTML styles. #21463. Thanks @2SinceJuly.

- Check the first authored HTML reference attribute when names are duplicated. #21448. Thanks @XiaoBinGan.

- Keep relative meta refresh URLs reachable on localized website pages.

- Match literal percent-encoded website fragment targets before decoding them. #21382. Thanks @2SinceJuly.

- Keep the homepage section label and current navigation link in sync for encoded fragment IDs. #21655. Thanks @XiaoBinGan.

- Keep focusable headings in the homepage tab order after navigating to them. #21689. Thanks @2SinceJuly.

- Report empty website copy-button targets during verification. #21485. Thanks @2SinceJuly.

- Verify and localize meta refresh targets written without a URL prefix. #21381. Thanks @XiaoBinGan.

- Catch missing website redirect targets when a meta refresh URL has only an opening quote. #21749. Thanks @2SinceJuly.

- Require translated figure labels when an edition redirects to a local figure. #21499. Thanks @ShuaixinHuang.

- Preserve shared SVG image paths when publishing localized figures. #21582. Thanks @ShuaixinHuang.

- Keep embedded stylesheet references pointed at the same resources when publishing translated SVG figures, including figures that declare a default XML base. #22258. Thanks @ShuaixinHuang.

- Keep shared SVG sprite links working in translated figures. #21611. Thanks @ShuaixinHuang.

- Keep CI summary-formatting changes on portable checks instead of starting unrelated native runtime jobs. Thanks @Plastic-time.

- Include scheduled CI runs in timing reports when busy PR and push traffic fills the recent run listing.

- Keep each workflow error on one line in the batched timing summary and preserve the full diagnostic in JSON. #21686. Thanks @2SinceJuly.

- Keep pull request CI health classifiable when the workflow run search exceeds GitHub’s 1,000-run limit.

- Reuse verified scheduled qualification receipts from later artifact pages. #21150. Thanks @XiaoBinGan.

- Include tests that use Vitest runtime mocks when a mocked module changes. #21393. Thanks @XiaoBinGan.

- Run the Windows portable command regressions once in the capability job, saving the duplicate full-duplex test run.

- Skip native MCP registration runs for changes confined to the Vitest project inventory.

- Run native MCP registration checks when the CLI or stdio server entry points change. #2190.

- Apply the local completeness enum check to constant tuples using their lexical bindings. #21367. Thanks @XiaoBinGan.

- Count parenthesized and typed tool registrations in the source architecture check. #21442. Thanks @XiaoBinGan.

- Count limit-named class expressions in typed and grouped declarations in the source architecture check. #21725. Thanks @XiaoBinGan.

- Keep firmware vector reads within the architecture’s address space and report coverage for the bytes actually read.

- Report MIPS hardware instructions in branch delay slots when Ghidra lists them with a leading underscore, such as `_mtc0`, instead of leaving them out of `inspect_procedure_hardware_instructions`. Address-normalized assembly in `compare_functions` now also masks referenced addresses in those instructions. Thanks @mvanhorn.

- Keep macOS-gated tests in CI selection when their platform lists use read-only array aliases. #21140. Thanks @XiaoBinGan.

- Select the right CI lanes for tests gated by named `node:os` imports such as `platform()` and `arch()`. #22955. Thanks @MalikAhed.

- Keep npm test lifecycle hooks in the same CI lanes as their test scripts. #21734. Thanks @XiaoBinGan.

- Run hosted artifact and provider checks when their shared MCP output schema or artifact verifier changes. #740.
- Run Go verification when the shared ELF, PE, or Mach-O reader changes. #2190.

- Run the hosted SQLite runtime checks when SQLite database header parsing or its file reader changes. #740.

- Run the Apple artifact, Go, EVM, APK signature, recorded crash, and SQLite checks when their shared offline MCP bindings change.

- Inspect recorded threads, exceptions, modules and present memory ranges in a Windows minidump with `rea inspect-windows-minidump` or `inspect_windows_minidump`. Artifact inspection recognizes the dump signature and suggests the dedicated reader. The report preserves recorded UTF-16LE module-name bytes. #2355. Thanks @Kizuno18.

- Locate thread stacks stored inside larger memory ranges in Windows minidumps. Preserve the declared stack size when the file location is missing or ambiguous.

- Run the hosted JavaScript recovery verifier when the recovery MCP binding changes.

- Run the browser and source-map checks when browser observations or their CLI commands change.

- Run the hosted verifier checks when their shared MCP result reader changes. #740.

- Run the binary layout, EVM interface, and recorded crash CI checks when their shared process trace helper changes. #2190.

- Run the real browser runtime check when MCP progress reporting changes.

- Verify portable Windows file digests concurrently to reduce package verification time on local drives and UNC shares.

- Identify stripped programs built with Zig 0.15 or later and runtime safety checks in `identify_native_toolchain`. Zig 0.15 reworded the integer cast panic text that the tool looks for, so these programs were reported as `unknown`. Thanks @mvanhorn.

- Preserve browser shortcuts on in-page links and Back to top. #21366. Thanks @2SinceJuly.

- Keep home navigation open and focus in place when using browser shortcuts. #21408. Thanks @XiaoBinGan.

- Close the home navigation overlay when keyboard focus leaves it. #21432. Thanks @2SinceJuly.

- Report bytes after the block device declared by Android super metadata as unknown coverage while keeping the listed partitions. Thanks @Plastic-time.

- Move keyboard focus to the home navigation summary when resizing closes the sidebar, and keep the page at its current scroll position. #21547. Thanks @2SinceJuly.

- Require the edited file to remain when a desktop task draft checks only for removed lines, settings or database rows.

- Allow generated record IDs to change when replaying desktop tasks that use JSON or ZIP state. Keep checks for independent values. #25490. Thanks @ShuaixinHuang.
- Keep XML structure in desktop snapshots and exported Python checks when a document begins with comments or processing instructions. #25258. Thanks @ShuaixinHuang.
- Require the saved entry format in new desktop task checks for structured ZIP members. A check selecting a member's view by name and format also requires a unique name, including in exported Python verifiers. #25577. Thanks @ShuaixinHuang.
- Require the expected number of matching SQLite rows when a desktop task adds identical rows without a usable primary key. #25223. Thanks @ShuaixinHuang.
- Pair desktop SQLite rows by their named primary key values when a rebuild changes the order of the same key columns. Task drafts now check the intended row. #25565. Thanks @ShuaixinHuang.
- Require a readable, empty SQLite table when a desktop task clears its rows. Dropping the table fails the draft. #25604. Thanks @ShuaixinHuang.
- Check that a desktop SQLite task adds a link to the expected existing row. Keep known parts of a composite key in the check while allowing newly generated IDs to vary. #25479. Thanks @ShuaixinHuang.
- Check shared sibling attributes once when ranking suggestions for desktop task drafts. #21272. Thanks @XiaoBinGan.
- Keep a successful desktop export, task description or state inspection successful when its result contains a recorded error. The CLI still reports capture and cleanup failures with their original details. #18940

- Count self-assigned addition and subtraction in the budget arithmetic guard. #21605. Thanks @XiaoBinGan.

- Use one fast CI shard when changes are confined to the PR CI health reporter and its type declaration.

- Reject retired format failure reasons when compared in either operand order, including through indexed and call receivers. #21538. Thanks @XiaoBinGan.

### Features

- Export artifact comparison changes as JSON Lines with a final Evidence metadata record. #24482.

- Show which tools passed the checks for native programs in `rea doctor --json`. A working Android setup can be healthy even when no tool is available for a Windows executable. #4815.

- Inspect standalone JVM class files without loading them. Identify archived classes up to the 16 MiB scan limit even when renamed. Report the limit on unresolved archive entries and keep their digests. Reuse standalone class identity after verifying the original digest. Show standalone class names, versions, access flags and declaration counts from the original bytes. Distinguish missing superclass references from undecodable names and label recognized class flags. Inspect direct interfaces in declaration order and page through JVM fields and methods with exact descriptors and original byte ranges. Filter by exact name and descriptor to retrieve overloads without paging through other declarations. Optionally read selected method bytecode with original offsets and SHA-256, preserving declarations when a body is unavailable. Find class constants by exact internal name or array descriptor without discarding repeated slots. Reduce CPU time when inspecting classes with large constant pools. Inspect symbolic field and method references with their original pool indexes and select them by exact owner. The MCP schema for `inspect_jvm_members` rejects unknown fields such as `path`. Thanks @FerroLx and @nadezhdkov.

- Inspect original JVM debug metadata from a loose class or an explicitly selected JAR release through the CLI and MCP, with line positions, local scopes, signatures, and ranged access to opaque source extensions. Retain the selected member’s identity when JAR finalization fails or is cancelled. Apply the JVM's class-version rule to local-variable type tables. #2377. Thanks @FerroLx.

- Report a generic JVM local's scope as malformed when a checked endpoint falls inside an instruction operand. The misaligned row remains visible in the debug metadata. #2383.

- Preview hot/cold MCP tool names and descriptions with `load=false`, then load the selected tools by exact name.

- Reuse completed per-source JavaScript analysis within an investigation scope, preserving input-specific facts and transfer budgets. Skip oversized cache entries before encoding and serialize cache writes with cleanup. Fit graph facts before parent retention admission while preserving source omissions, tied ceiling attribution, and independent cache entries. #19315. Thanks @xu91102. Retry cache storage creation after a temporary failure. #19822. Thanks @ShuaixinHuang.

- Keep a running byte total for JavaScript source cache writes so they no longer rescan retained entries. #22961. Thanks @MalikAhed.

- Reduce hashing overhead for small structured Evidence values while preserving existing digests.

- Inspect and extract Linux ROMFS images offline, preserving file identity and recognizing valid images whose data resembles a tar header. #15138. Thanks @mvanhorn. Accept verified zero-filled image alignment padding while retaining other coverage failures. Retain malformed hardlink offsets with unknown coverage and keep unrelated entries.

- Reduce repeated property-key encoding overhead when computing canonical Evidence digests.

- Reuse matching row key order when hashing and saving Evidence and snapshots.

- Continue a large page of saved procedure aliases at the first name that did not fit. Preserve the original name order and row identity. #8814.

- Show the category each Gradle dependency requests, including platform and enforced-platform, alongside its containing variant. #15818. Thanks @WoWHellgarve-HolyDeeW.

- Inspect Amiga Hunk load files and extract stored code/data offline, preserving later hunks across file-level debug records. #14932. Thanks @mvanhorn.

- Recognize short Amiga Hunk headers and report truncation when the available header fields are consistent with the format.

- Find short and accented text in Delphi programs with Ghidra. `search_strings`, `trace_feature` and `analyze_function` now include Delphi string literals that Ghidra leaves undefined or cuts off. #2825.
- Report inline Rock Ridge alternate names in the primary ISO 9660 tree alongside the original ISO identifiers. #15848. Thanks @WoWHellgarve-HolyDeeW.

- Preserve unknown kernel export-CRC layouts as raw section evidence and honor cancellation during long symbol-name scans. #14394. Thanks @saariuslystoned. Bound section and long-name digest work between cancellation checks.

- Identify Fortran toolchains from corroborating GNU, Intel and LLVM Flang markers, preserving unknown versions and ambiguous language evidence. #16822. Thanks @thehobbit85.

- Request an artifact comparison summary while keeping the full comparison Evidence available.

- Accept Wireshark 5 alongside Wireshark 4 for recorded packet analysis, retaining the existing capability and version checks. #16699. Thanks @anant8140.

- Inspect and extract classic Mac PEF containers while keeping loader strings distinct from occupied tables and preserving ignored size fields on non-instantiated sections. #15140. Thanks @mvanhorn. Honor the selected expanded-byte allowance for every readable section occurrence.

- Cluster artifact inventories from inline or retained Evidence, preserve source coverage and unresolved uniqueness, and retrieve complete results behind compact summaries. #4589. Thanks @llevel and @nikhilsaxena04.

- Match literal path prefixes followed by `/**` with fewer allocations in artifact inventory and extraction views.

- Reduce sorting work for small pages of artifact members ordered by size and JavaScript facts grouped by property.

- Inspect printable strings in local files with exact byte windows, encoding-aware counts and retained result pages; dense mixed-encoding windows return a usable retry length. #17010. Thanks @anant8140.

- Retain source byte ranges and original timestamp strings for sampled Kubernetes audit stages, with explicit omissions when timestamp text exceeds the retention budget. #19309. Thanks @2SinceJuly.

- Count Kubernetes audit events whose IDs exceed the sample text budget, preserving stage and verb totals and reporting those lines as unsampled. #25643. Thanks @2SinceJuly.

- Recognize Supabase SDK endpoints and serve captured PostgREST filters with SQL escape and Unicode matching. #18766. Preserve marker-backed RPC inference without treating known local exports as clients. Thanks @1yash0804. Keep module namespaces distinct from exported clients. Learn PostgREST filters only from successful list responses and preserve recorded errors. Derive SDK HTTP methods from call-time options, preserving proven nullish defaults. Preserve client provenance through simple synchronous helper returns. Respect opaque helper rebinding and primitive receiver values. Prefer successful checked requests when a recorded list recovers. Preserve configured Supabase URL prefixes through local and cross-file client bindings. Decline unsupported PostgREST filter values and unobserved text collation instead of synthesizing successful list responses. Require Boolean or decimal evidence before generalizing type-specific filter syntax. Retain captured filter type evidence when mutable collections become empty, so deleted rows do not return through recorded replay.

- Learn and serve list filters from captured PostgREST reads that use `is.not_null`, the same as `not.is.null`. Thanks @mvanhorn.

- Request MCP bundle-comparison summaries and exact change pages without replaying complete results.

- Analyze ARMv7-A ELF32 executables with Ghidra, preserving AEABI declarations and pinned ARM/Thumb decoding through CLI, MCP and snapshots. Accept valid padded ELF section headers without allocating their full table. #1922. Thanks @BaaRai.

- Reduce small physical reads when processing adjacent members in ZIP archives.

- Group changed screenshot pixels into bounded regions and optionally return a diff PNG, alongside caller-selected region metrics and replayable Evidence. #17033. Thanks @anant8140.

- Inspect Python wheel metadata and compare members with the wheel's RECORD digests. #19493. Thanks @UzairKhalid-crypto.

- Report component metadata URLs in Maven and Gradle inventories while preserving relative declarations and redacting URL credentials. #16859. Thanks @Kazumi565.

- Identify desktop crash reporting, analytics and update markers from shipped paths, with runtime presence kept unknown. #16821. Thanks @thehobbit85.

- Use YARA-X for local artifact scans when classic YARA is unavailable, while honoring explicit command selection. #19531. Thanks @cameronaaron.

- Locate nonzero padding after romfs volume and entry names and report unknown inventory coverage. #23797.

- Prepare a relocatable Windows x64 bundle with Node, production dependencies and native controls for local CLI/MCP use without Node or npm installed on the destination. #2136. Thanks @Zhong-fan.

- Analyze MIPS32 Release 1 o32 relocatable objects in Ghidra when a GNU attribute declares soft-float and no ABI flags record is present. #19544. Thanks @EiNSTeiN-.

- Add the per-call max_table_entries control to binary-hardening inspection, preserving partial findings when a table exceeds its selected budget. The default is 65,536 entries. #14772. Thanks @Plastic-time.

- Find guide titles and section headings in the current website language. #19629. Thanks @mvanhorn.

- Accept equivalent casing in website HTML language tags during verification. #21507. Thanks @XiaoBinGan.

- Use GNU floating-point ABI attributes for recordless MIPS32 o32 ELF analysis in Ghidra, preserving unknown ISA revisions and the effective compiler. #18760. Thanks @EiNSTeiN-.

- Skip encoding a successful Evidence reply when the MCP request has already been cancelled. Previously retained Evidence stays available to subsequent calls.

- Stop building the bundle when a cold Evidence export is cancelled. #1065.

- Copy a guide section as Markdown with its source link. #19628. Thanks @mvanhorn.

- Keep section copy feedback tied to the latest clipboard attempt. #21495. Thanks @2SinceJuly.

- Report Ghidra parameter-list provenance and variadic prototypes, preserving fixed-parameter storage and unknown recovered prefixes. #14931. Thanks @RishTheFish21 and @kaoru0822-kitauji.

- Report static CarPlay scene declarations from Apple property lists and CarPlay capability declarations from inspected signature entitlements. #19381. Thanks @laichm1219-design.

- Speed up JVM export summaries in the CLI by loading only the source view needed for the receipt. The complete report stays available in Evidence.

- Request a compact JVM source export in the CLI or MCP. The summary keeps the manifest and counts, with full source hashes and diagnostics in the retained Evidence. If the CLI cannot save a completed export after an interruption or cleanup failure, it keeps the full report inline.

- Export reconstructed Java from a class, JAR or ZIP with a local Vineflower launcher. CLI and MCP keep source hashes, dependencies, diagnostics and a manifest. Thanks to @flitzrrr in #3753.

- Run the Vineflower CLI and MCP check when retained JVM export summary handling changes.

### ⚠ BREAKING CHANGES

- Markdown `--token-count` now returns `invalid_request` and exits 1 when selected data contains NUL characters or unpaired UTF-16 surrogates. Use `--filter-output` to select representable fields, or use JSON or YAML to count without changing the values. #25359. Thanks @ShuaixinHuang.

- Expose IL2CPP file, output, native-image, structure and linking budgets as per-call parameters. Refusals now identify the controlling parameter and retain available source Evidence; existing defaults are preserved. #14872. Thanks @Plastic-time.

- Set `max_xml_nodes` and `max_json_values` per VSIX inspection. Manifest count refusals now identify the adjustable control in `details.limit`. Consumers should read the first excess from `details.reported_limits.lower_bound` in place of `required`. The defaults are unchanged.

- Add the per-call max_candidate_bytes budget for ELF debug-link inspection. Candidates above that budget now return a typed refusal with retained image Evidence instead of an unreadable-candidate success. The default remains 4,294,967,295 bytes. #14863. Thanks @Plastic-time.

- Report unknown release exposure as `null` in `summary.no_exposure_observed_in_assessed_checks` when no check was assessed. Consumers must accept the nullable value. #15133. Thanks @lennartorlando.

- List Objective-C classes decoded from the selected Mach-O class list, and report unresolved slots in `class_list_coverage`. File-declared addresses stay separate when the provider mapping is unproven. Update strict validators for `inspect_native_dispatch_metadata` to accept `list_membership` on Objective-C class and protocol rows. Regenerate affected analysis snapshots with the new reader and workflow revision. #15176. Thanks @lennartorlando.

- Report Objective-C ivar offsets that a Swift class keeps in zero-fill memory, such as `__DATA,__common` or `__DATA,__bss`, as assigned at load in `inspect-native-dispatch-metadata` / `inspect_native_dispatch_metadata`. They were listed as unresolved pointers.

- Recognize React Native JavaScript bundles and report Hermes bytecode as unanalyzed JavaScript with partial coverage. Consumers with a fixed artifact-format list must accept `hermes-bytecode` or regenerate from the updated tool schema. #15135. Thanks @lennartorlando.

- Use the inspected plist's own path, format and digest as its Evidence subject. Consumers that need the session executable should read the session target. #15134. Thanks @lennartorlando.

- Report cut-off DDS, KTX, KTX2 and GLB headers as truncated, with the available and required byte counts. #20519. Thanks @mvanhorn.

- Report unknown GLB image coverage for competing URI and buffer-view declarations while retaining unambiguous sibling images. #25546. Thanks @2SinceJuly.

- Report unknown GLB region coverage when a BIN chunk exceeds its embedded buffer by more than three bytes, while retaining the raw chunk and readable images. #25647. Thanks @2SinceJuly.

- Report a binary glTF model cut inside its four-byte `glTF` magic as truncated.

- Use plain decimal slice bounds in `--filter-output`. Replace hexadecimal, exponent, and plus-signed bounds with decimal equivalents. Omit the end bound instead of writing `Infinity`. #19715. Thanks @SwintexD.

### Changes

- Compress V8 coverage maps in full CI reports to shrink artifacts and speed up coverage merging.

- Merge full CI coverage one shard at a time to reduce peak memory while preserving reports and thresholds.

- Use the official Node distribution for the final CI gate and fall back to setup-node when downloads fail.

- Recover default-branch CI failure evidence when unrelated runs fill the live index. #21492. Thanks @XiaoBinGan.

- Release stalled HTTP fetches early enough for checkout to retry in change classification and the final CI gate.

- Copy regular files directly when preparing the repository skill snapshot for package verification.

- Balance complete fast CI runs using median file durations from up to three verified fast runs.

- Skip TypeScript parsing and symbol resolution when the named enum check can rule out a completeness value earlier.

- Refuse `annotate_native_function` signatures that declare a function pointer with a calling convention inside the parenthesis, an array of functions or a function that returns a function, instead of storing a different prototype.

- Hash the release archive once per package update check and reuse its digest for repeated npm metadata requests.

- Reuse the verified package name so npm can skip unpacking the archive to discover it during CI install checks.

- Run the relative path and output capture checks together in separate PowerShell sessions during Windows portable verification.

- Start isolated Windows capability tests earlier to reduce idle time while keeping serial process checks in their own group.

- Speed up architecture checks by skipping comment parsing in files with no comment openers.

- Speed up affected-test selection by recognizing single-character punctuation directly in the source scanner.

- Fetch cache retention scripts and key inputs in one verified request to avoid checkout timeouts.

- Reuse authored page text and prose spans when preparing every website language edition.

- Deduplicate website translation source references without rescanning earlier locations. #21531. Thanks @ShuaixinHuang.

- Reduce repeated HTML tree scans when generating the website’s Markdown pages.

- Build the macOS process helper once for Apple artifact tests while keeping compiler regressions on the fallback path.

- Confirm macOS test gates before starting Apple jobs when a pull request falls back to the full portable suite.

- Preserve trailing slashes in recorded archive member paths so a directory ending in `.class/` cannot hide an effective JAR class.

- Report a requested class as missing for the selected Java release when the complete JAR directory proves its absence, even if the multi-release manifest is unresolved. #2377.

- Show JAR, WAR and EAR archive names in artifact inventory while preserving the ZIP member paths, stored identities and extraction workflow. Select one or more effective JAR classes in a single pass for a caller-specified Java release. Compare stored JAR names even when display paths match. Report the multi-release declaration for JAR manifests and preserve ambiguous, malformed and unreadable outcomes. Thanks @FerroLx.

- Reduce work when suggesting corrections for unknown CLI commands and client names.

- Stop scanning a provider's document list when the caller cancels MCP prompt completion. A retry can still complete from that inventory. #1065.

- Stop comparing provider bookmarks when an MCP client cancels address-context inspection. A retry can still find the matching bookmark. #1065.

- MCP paging guidance shows how to import a saved Evidence bundle once and reuse its retained records across pages.

- The JVM guide shows how to load only the MCP tools needed for a selected class, spot missing dependencies and check inferred overrides, Java bridge methods and Kotlin properties against the original bytes.

- Speed up MCP prompt completion for long lists of retained Evidence IDs.

- Stop normalizing addresses in function comparison text when an MCP client cancels the request. #1065.

- Stop scanning retained Evidence and capture IDs when the caller cancels MCP prompt completion. #1065.

- Honor MCP procedure completion cancellation while scanning large procedure inventories.

- Stop scanning retained artifact IDs when the caller cancels MCP prompt completion. #1065.

- Stop assembling a retained artifact inventory when its first MCP completion request is cancelled. Later completion requests can still read the full inventory. #1065.

- Reuse validated inventory order for exact path and node-ID selectors without building full lookup maps.

- Start `rea mcp --help`, registration help and unknown subcommand diagnostics without loading unrelated CLI commands.

- Speed up tab completion after a command name by loading only its command group. Keep the full command list when completing the name itself.

- Generate shell completion scripts and show `rea completions --help` without loading unrelated CLI commands.

### Fixes

- Honor MCP cancellation while deduplicating and ordering the direct links on a retained Evidence record. A retry returns the same canonical page. #1065

- Describe the literal name filter in `get_objc_classes` and the exclusion rules recorded in `compare_source_to_bundle` without suggesting regular expressions. #13302

- Report bytes after a Classic Mac OS PEF container's header and last section, such as a second code fragment or padding, as unknown coverage with their offset and length instead of complete coverage. Thanks @mvanhorn.

- Exit the JADX bridge when its client disconnects before or during the MCP handshake instead of leaving the Java process running.

- Identify a JADX bridge startup handshake timeout separately from a Java launch failure. CLI and MCP now report the handshake deadline and how to investigate a stalled startup.

- Read the supported OS versions that `productbuild` writes inside a macOS product archive's `<volume-check>` element instead of reporting none. Thanks @mvanhorn.

- Name N64 ROM destination code `Z` as Europe, like `P`, `X` and `Y`, instead of reporting a null `destination_name`. Thanks @mvanhorn.

- Revoke a GDB session's verified inferior-TTY proof when a command uses GDB's built-in `w` alias for `with` or `pi` alias for `python-interactive`, as the full command names already do. Thanks @mvanhorn.

- Reject a UBI volume table copy whose volume name holds a NUL byte within `name_len`, is not NUL-terminated at `name_len`, or repeats another volume's name, as Linux UBI attach does, instead of counting the copy valid and inventing sanitized volume paths. Thanks @mvanhorn.

- Refuse a PyTorch checkpoint whose byteorder record is not exactly `little` or `big`, such as `little` with a trailing newline or a leading space, as `torch.load` does, instead of trimming it and reporting little-endian storage. Thanks @mvanhorn.

- Describe a PyTorch archive's missing byteorder record as an unknown checkpoint byte order.

- Read Mega Drive region letters around leading and inner spaces in the 0x1F0 region field, so `" U"` and `"J U"` report `letters` (and `"  E"` reports `ambiguous`, like a bare `E`) instead of `other`. Thanks @mvanhorn.

- Keep REA paused in Grok Build when refreshing its launcher with `rea mcp add`. Explicit setup can still enable it. #25511. Thanks @ShuaixinHuang.

- Keep the explicitly selected Vineflower executable when setup creates or updates an MCP client registration.

- Keep `supabase-js` table and RPC endpoints in JavaScript analysis when the call uses newer query methods such as `likeAnyOf`, `notIn`, `regexMatch`, `maxAffected`, `setHeader` or `retry`. Thanks @mvanhorn.

- Report `utf16` instead of `null` as the encoding of Bun standalone modules that Bun 1.4.1 and later store as UTF-16 text, such as modules with non-ASCII content. Thanks @mvanhorn.

- Name the `binary`, `empty`, `copy`, `local-css` and `global-css` loaders that Bun 1.5.0 added instead of reporting `loader_name` as `null`, such as for a file embedded with the `copy` loader. Thanks @mvanhorn.

- Refuse a request that cannot fit the whole investigation retention allowance, even in an empty investigation, as not retryable (`change_first`), naming smaller requests (such as `semantic_analysis` `structure-only`) or a larger process heap, instead of offering a same-call retry that cannot succeed.

- Honor cancellation while `reset_investigation` prepares its Evidence checkpoint. A cancelled checkpoint leaves the investigation available for retry. #1065.

- Explain the investigation retention allowance when it is exhausted: how it is sized from the REA process heap at session start, that `reset_investigation` keeps it and runtime settings such as `delivery.cli_retained_evidence_bytes` do not change it, where `binary_session` reports it, and how a larger heap at the next start raises it.
- Include the selected Mach-O function-start or data-in-code table’s continuation offset in CSV and TSV exports. A null offset marks the last page. #25574. Thanks @2SinceJuly.
- Include the continuation offset and matching record count in CSV and TSV exports of paged Evidence summaries. A null offset marks the last page. #25499. Thanks @ShuaixinHuang.

- Preserve the CLI update refusal and its recovery instructions when CSV or TSV is requested. #21409. Thanks @Jackzigen.

- Skip portable test report processing after CI setup fails and keep reports from tests that ran.

- Keep changed file names on one line in the CI lane summary while preserving the original paths in structured output. #21680. Thanks @XiaoBinGan.

- Require Windows CI for Windows-only tests registered inside ordinary suites and parameterized suites with a proven Windows case. #21169, #21192. Thanks @XiaoBinGan.

- Keep intact JAR entries available when the manifest fails its CRC32 check and the caller explicitly selects `record-and-continue`. The damaged manifest remains unreadable.

- Identify wxapkg files cut after both header marks and report the available and required header bytes. #21042. Thanks @XiaoBinGan.

- Report short standalone and embedded Godot PCK headers as truncated with the available and required byte counts. #21133. Thanks @2SinceJuly.

- Report a Godot pack cut inside its four-byte `GDPC` magic as truncated.

- Report missing PE export name pointers and keep valid names, aliases and ordinals. A zero pointer no longer turns header bytes into a DLL or export name. #24671. Thanks @XiaoBinGan.

- Report PE files cut inside the declared optional header as truncated, with the available and required bytes. #21165. Thanks @XiaoBinGan.

- Explain when an ESP flash partition table ends before its terminator and report the table-relative offset. #21481. Thanks @Entrpi.

- Report a recognized ESP flash partition table cut inside an entry as truncated, with its offset and byte counts. #21410. Thanks @XiaoBinGan.

- Explain how to compare an ESP application's recorded build digest with a supplied ELF before using its symbols. #21640. Thanks @Entrpi.

- Recognize Lua bytecode cut after its signature and report the missing version byte with its available and required byte counts. #21107. Thanks @XiaoBinGan.

- Inspect LuaJIT 2.0 and 2.1 bytecode headers and extract per-prototype instruction arrays in file order. #21947. Thanks @dark13b.

- Report fixed-width fields cut by the end of a Deno compile section with their section offset and available and required bytes. #21186. Thanks @XiaoBinGan.

- Report unknown coverage when a Nintendo DS header declares more bytes than the image contains. Keep the members that fit in the file. #24543. Thanks @XiaoBinGan.

- Report recognized Nintendo DS cartridge headers shorter than 512 bytes as truncated, including images cut just after the logo checksum or partway through the header checksum. #21132, #24653. Thanks @XiaoBinGan.

- List declared Nintendo DS cartridge banners and report invalid ranges or checksums in inventory coverage. #21702. Thanks @PCTEJA.

- Recognize PS-X EXE files cut after the eight-byte signature and report the available and required header bytes. #21166. Thanks @XiaoBinGan.

- Report exact changes in one-line pseudocode and assembly comparisons even when a busy system delays processing.

- Add opt-in address-normalized pseudocode and assembly views to function comparisons. Each view reports its masking rules and unresolved calls. #6970. Thanks @Zburgers, @pablodiazjorge, @morluto, and @N0zoM1z0.

- Report a short Game Boy Advance header with a complete matching boot logo as truncated. #21178. Thanks @XiaoBinGan.

- Report the available and required bytes when a recognizable ESP-IDF NVS page ends early. #21211. Thanks @XiaoBinGan.

- Report ELF inputs cut after the magic or identification bytes as truncated, with the exact identification or class-specific header extent. #21159. Thanks @XiaoBinGan.

- Report nonzero data after a DfuSe target name terminator with its file offset and unknown coverage. #23798.

- Report nonzero bytes hidden inside an unnamed DfuSe target name field as unknown inventory coverage with the starting file offset instead of complete.

- Recognize DfuSe images cut before the minimum header and suffix, and report the available and required byte counts. #21121. Thanks @XiaoBinGan.

- Report truncation when a DfuSe file ends inside its signature. #22841. Thanks @XiaoBinGan.

- Name the containing directory and `source_paths` selection when `analyze_javascript_application` receives a single JavaScript or TypeScript source file, in the refusal text, `details.diagnostics.suggested_arguments` and the CLI and MCP remediation. The selection names the resolved file as directory inventory spells it. The error code stays `unsupported_target`.

- Explain a `trace_javascript_semantics` result without seed matches: name the semantic node retention control that stopped the analyzed graph early, and the numeric value to pass when a literal seed is numeric text such as `"30000"`.

- Recognize a Windows Prefetch file cut after the `MAM` magic and report the available and required header bytes. #21144. Thanks @XiaoBinGan.

- Describe the `trace_javascript_semantics` seed kinds, numeric literal matching and directions, advertise a property-seed example, and show the required `property_keys` of `javascript-facts` views in `inspect_analysis_view`, since the compact MCP schema reduces `query` and `view` to plain objects.

- Report the failing LabVIEW RSRC range, its offset, and its available and required bytes. #21190. Thanks @2SinceJuly.

- Avoid allocating escaped JSON text beyond the remaining byte budget when measuring long strings in reports and Evidence.

- Report the location and byte counts for truncated Android OTA payload headers and manifests. #21157. Thanks @2SinceJuly.

- Report the location and byte counts when Android boot images end inside a header, component region, or vendor ramdisk table. #21167. Thanks @2SinceJuly.

- Reuse the MCP tool-list budget check when the same oversized catalog would be measured again. #20975. Thanks @XiaoBinGan.

- Run the full portable suite for changes to shared JSON sizing and serialization so indirect provider regressions are exercised before merge.

- Report `truncated-header` and partial coverage for Windows event logs cut after the EVTX signature and before 128 bytes. #21146. Thanks @XiaoBinGan.

- Restore Ghidra analysis of hard-float ARM PIE, soft-float ARMv5TE ELF executables, and EABI4 ELF executables. #20561. Thanks @dickens88.

- Show the repeat of Xtensa `loop`, `loopgtz` and `loopnez` instructions in Ghidra results, for example in ESP32 programs. Ghidra leaves the repeat out and can drop code with it.

- Restore Ghidra analysis of soft-float ARMv5TEJ and ARMv7-A Linux programs and soft-float ARMv5TE position-independent executables, such as those in IP camera firmware. ARMv7-A programs may also declare hardware divide, TrustZone or virtualization support. Results for soft-float programs say to check `float` and `double` argument locations against the instructions. #20561.

- Restore Ghidra analysis of ARM shared libraries, such as those in IP camera firmware. #20561.

- Report invalid nested JSON options as supplied in CLI field errors. For example, an invalid JAR class name now differs from an omitted name.

- Keep values such as `--json` attached to the CLI option that takes them. #20510. Thanks @Anurag-5ingh.

- Distinguish JSON keys containing dots from nested keys in CLI Markdown headings. #21795. Thanks @jhuang-tw.

- Report the failing PE certificate table range, its file offset, and its available and required byte counts. #21197. Thanks @2SinceJuly.

- Report thin Mach-O files cut before their fixed header as truncated. #21154. Thanks @XiaoBinGan.

- Let larger Unblob extraction reports through as `max_output_files` grows. If a report is too large, REA explains whether the file count, the host file-size limit or both need to change. Firmware setup errors on macOS and Windows now explain which Linux tool to use. #24120. Thanks @Entrpi.

- Find the load address of Cortex-M firmware that starts after a bootloader. `inspect_firmware_architecture_candidates` used to suggest the start of flash for these images. It now checks where the image's function pointers and interrupt handlers land, also behind an update header, and reports the counts. It calls the address a guess when they do not settle it.

- Guide CLI and MCP users to extract firmware regions and verify the CPU and entry address before opening them as code. #20824. Thanks @Entrpi.

- Identify truncated ZIP entries and directory records in APKs that fit in the inspection tail window. #23799.

- Report incomplete ZIP record headers as truncated when inspecting APK signatures. #23655.

- Report short APK signing block footers as truncated, with the file offset and available and required bytes. #21193. Thanks @XiaoBinGan.

- Keep identified JVM classes in the Android application graph when their APK entries use other extensions, including misleading `.dex` names.

- Report the available and required byte counts when Android vbmeta headers or image bodies are truncated. #21147. Thanks @2SinceJuly.

- Report missing or malformed CMS content type identifiers in APK v1 blocks and Apple provisioning profiles, even when the payload is detached. #24935 Thanks @XiaoBinGan.

- Report malformed CMS version fields in APK v1 blocks and Apple provisioning profiles, including a SignerInfo version that disagrees with its identifier. #24899. Thanks @XiaoBinGan.

- Read Apple provisioning profiles on any operating system. `inspect_provisioning_profile` (`rea inspect-provisioning-profile`) shows a profile's signer, expiry, devices, certificates and allowed entitlements, and compares them with the entitlements an app or IPA is signed with. #4300.
- Report the fixed provisioning-profile size ceiling for oversized profiles and embedded IPA members. Within the ceiling, give the exact retry size. #25603. Thanks @2SinceJuly.
- Report cut KTX identifiers as truncated when every observed byte matches the version signature. #21522. Thanks @XiaoBinGan.

- Report truncated devicetree headers and blobs with their available and required byte counts. #20929. Thanks @2SinceJuly.

- Keep the devicetree format and its next probe when an inspected file contains only the FDT magic or its leading bytes. Thanks @Zarl-prog.

- Report an ISO 9660 image cut after the CD001 identifier before its version byte as truncated. #21576. Thanks @XiaoBinGan.

- Report the fixed file-size ceiling when a PE overlay input exceeds the largest accepted file budget. Preserve exact retry guidance for inputs within the ceiling. #25495. Thanks @2SinceJuly.

- Report available and required byte counts when a PE overlay section or its declared headers extend past the file. #21173. Thanks @2SinceJuly.

- Report the available and required byte counts when Android sparse headers, chunk tables, or chunks are truncated. #21134. Thanks @2SinceJuly.

- Report truncated PEF headers when every observed signature byte matches. #21515. Thanks @XiaoBinGan.

- Report cut .NET CLI headers as truncated with their available and required bytes during inspection and extraction. #21101. Thanks @XiaoBinGan.

- Report SQLite database files with a complete signature and a short database header as truncated. #21174. Thanks @XiaoBinGan.

- In artifact inspection, report a SQLite header shorter than 100 bytes as truncated after matching the signature. Thanks @Zarl-prog.

- Report the available and required bytes when a signed systemd journal header is cut short. #21152. Thanks @2SinceJuly.

- Report short RIFF headers as truncated for selected XMA files when the observed fields match. #21198. Thanks @XiaoBinGan.

- Report incomplete Python bytecode magic and headers as truncated with their available and required byte counts. #20967. Thanks @2SinceJuly.

- Report Go build-info headers cut before 32 bytes as truncated with the available and required byte counts. #21143. Thanks @XiaoBinGan.

- Show how to install a compatible process-table utility when MCP doctor cannot start on Linux.

- Avoid a duplicate process-table read when launching supervised commands and browser scenarios on Linux. REA still checks its own process, retries missing identities and verifies cleanup after exit. #13280.

- Recognize binary plists cut after the `bplist` magic and report their available and required header bytes during inspection. #21155. Thanks @XiaoBinGan.

- Report a binary property list cut inside its six-byte `bplist` magic as truncated.

- Keep published pages in the sitemap when a template contains draft metadata, and share the active head indexing policy with verification. #21073. Thanks @ShuaixinHuang.

- Refuse website publication when its generated sitemap or example ZIP would overwrite an authored file. #21467. Thanks @ShuaixinHuang.

- Report invalid UTF-8 filenames in the website example ZIP during verification. #21569. Thanks @2SinceJuly.

- Report OpenJDK 8 native thread creation failures as retryable capacity errors. #20885. Thanks @mvanhorn.

- Verify that a GitHub release asset upload completed before confirming a website download link. #21205. Thanks @2SinceJuly.

- Restore the contributor grid when snapshot publication is cancelled, and report the recovery path if the restore fails. #22252. Thanks @ShuaixinHuang.

- Reject a contributor snapshot when GitHub commit-page metadata shows missing history. #21514. Thanks @ShuaixinHuang.

- Verify main-branch GitHub raw download links against repository files during offline website checks. #21233. Thanks @XiaoBinGan.

- Keep directory paths from passing GitHub file link verification. #21740. Thanks @2SinceJuly.

- Check raw download links on github.com against GitHub file metadata during external link audits. #21539. Thanks @2SinceJuly.

- Include external links from standalone SVGs in website audits and report skipped SVG files. #21472. Thanks @ShuaixinHuang.

- Keep external link audit results when HTML, CSS, or Markdown sources cannot be read. #21512. Thanks @2SinceJuly.

- Preserve links when a website label contains an HTML attribute example. #20919. Thanks @ShuaixinHuang.

- Keep source-line tracking linear when extracting website runtime messages. #21529. Thanks @ShuaixinHuang.

- Follow the visual direction of the homepage showcase when moving between tabs with the arrow keys on right-to-left pages. #20343. Thanks @Zarl-prog.

- Preserve committed guide search text when Escape cancels input-method composition. #21201. Thanks @2SinceJuly.

- Rebuild guide search results when the browser restores a query during history navigation. #21520. Thanks @2SinceJuly.

- Keep hidden and template-contained breadcrumb trails out of published search metadata. #21079. Thanks @ShuaixinHuang.

- Use the first occurrence of repeated HTML attributes when publishing search images and evaluating page indexing. #21541. Thanks @XiaoBinGan.

- Use the first occurrence of duplicate HTML attributes when extracting website translations. #21669. Thanks @XiaoBinGan.

- Report sharing image tags without content before generating website search metadata. #21630. Thanks @ShuaixinHuang.

- Resolve form submission targets for each translated website edition and include them in link checks. #21469. Thanks @ShuaixinHuang.

- Report the server URL of tRPC WebSocket clients (`createWSClient`) and of the `unstable_httpBatchStreamLink` and `unstable_httpSubscriptionLink` links in JavaScript application and web bundle analysis. Thanks @mvanhorn.

- Report a NIBArchive cut inside its ten-byte magic as a truncated header in `decode_interface_builder`, instead of an XML parse error. Thanks @Plastic-time.

- Report when an explicit website label points to an element that cannot be labeled. #21687. Thanks @2SinceJuly.

- Preserve literal placeholder text inside code examples in website translations. #20917. Thanks @ShuaixinHuang.

- Keep literal Markdown fences and backticks from swallowing links in guide exports. #21585. Thanks @ShuaixinHuang.

- Reject duplicate copyable section IDs before writing a guide or its Markdown export. #21525. Thanks @ShuaixinHuang.

- Catch Markdown download collisions before scaffolding a reading page or exporting its Markdown. #21571. Thanks @ShuaixinHuang.

- Reject collisions with translated pages and Markdown downloads before scaffolding an English reading page. #21592. Thanks @ShuaixinHuang.

- Translate live website text and labels after HTML exits SVG or MathML content.

- Include visible heading image alternatives and line breaks in guide contents and copy-link labels. #21565. Thanks @XiaoBinGan.

- Keep copy-link controls out of guide heading names and preserve authored accessible labels. #21612. Thanks @XiaoBinGan.

- Preserve pipes in evidence tables in published Markdown and copied website sections. #21204. Thanks @2SinceJuly.

- Keep leading greater-than signs literal in exported and copied Markdown prose. #21527. Thanks @2SinceJuly.

- Keep hash-prefixed paragraphs literal in exported and copied Markdown. #21574. Thanks @ShuaixinHuang.

- Preserve literal list markers in prose when exporting or copying website Markdown. #21627. Thanks @ShuaixinHuang.

- Preserve Windows paths in exported Markdown and copied guide sections. #21551. Thanks @ShuaixinHuang.

- Recognize named GraphQL operations in JavaScript when a description comes before the operation or its first variable, as the September 2025 GraphQL specification allows. Thanks @mvanhorn.

- Verify website links with surrounding URL whitespace while preserving the authored links in diagnostics. #21142. Thanks @XiaoBinGan.

- Report fully qualified GitHub main-branch file links that omit a path. #21510. Thanks @2SinceJuly.

- Verify local targets of legacy SVG `xlink:href` references in website HTML and Markdown. #21221. Thanks @XiaoBinGan.

- Verify local asset and import URLs in website style blocks. #21603. Thanks @XiaoBinGan.

- Report a present but empty destination on website link elements. #21536. Thanks @XiaoBinGan.

- Ignore Markdown links and images written as literal text inside HTML text elements. #21561. Thanks @2SinceJuly.

- Report missing same-document SVG use targets during website verification. #21470. Thanks @ShuaixinHuang.

- Point unsupported OpusHead version errors to the version byte after the Ogg page header and segment table.

- During website verification, report missing IDs referenced by accessible names and descriptions. #21540. Thanks @2SinceJuly.

- Report missing element IDs referenced by output controls during website verification. #21724. Thanks @XiaoBinGan.

- Report Ogg files cut before a compatible Opus header as truncated using the measured file extent. #21168. Thanks @XiaoBinGan.

- Check links and IDs inside inline SVG text elements while excluding script and style source from visible page links. #21219. Thanks @XiaoBinGan.

- Verify links inside SVG and MathML template elements when checking authored website pages. #21199. Thanks @XiaoBinGan.

- Verify that local SVG sprite references identify an existing fragment, including same-site absolute URLs. #21584. Thanks @ShuaixinHuang.

- Report repeated IDs in standalone SVG files during website verification. #21625. Thanks @ShuaixinHuang.

- Reuse each parsed translation catalog for website validation and rendering. #21535. Thanks @ShuaixinHuang.

- Restore website translation catalogs after a failed or interrupted update. Report remaining recovery files if cleanup fails. Thanks @ShuaixinHuang.

- Keep quotation and edit citation URLs reachable from translated website pages. #21500. Thanks @ShuaixinHuang.

- Publish translated website pages when authored HTML uses valid unquoted attributes. #21061. Thanks @XiaoBinGan.

- Localize resource paths on elements with data-language and keep language selection scoped to the picker. #21572. Thanks @ShuaixinHuang.

- Reject duplicate translation keys before refreshing any catalog, including obsolete entries. #21524. Thanks @ShuaixinHuang.

- Publish sharing metadata on website pages with an implied HTML head, including pages where body text ends the head. #21151. Thanks @XiaoBinGan.

- Publish sharing metadata and Markdown links on website pages whose head ends at the body start tag. #21139. Thanks @XiaoBinGan.

- Keep authored HTML templates out of website translation requirements, including messages from scripts inside templates. #21109. Thanks @XiaoBinGan.

- Find translated runtime labels in nested website asset scripts. #21523. Thanks @ShuaixinHuang.

- Allow runtime translation labels to include literal examples of translation calls. #21570. Thanks @ShuaixinHuang.

- Check translation completeness for JavaScript modules loaded by website pages. #21552. Thanks @ShuaixinHuang.

- Preserve self-closing text tags and literal examples when building website translations. #21194. Thanks @XiaoBinGan.

- Report incomplete zlib streams in compressed Flash SWF files as truncated. #20870. Thanks @2SinceJuly.

- Report the location and available and required byte counts for truncated Erlang BEAM headers and forms. #21185. Thanks @2SinceJuly.

- Report truncated bFLT headers with their available and required byte counts once the format is recognized. #20926. Thanks @2SinceJuly.

- Report iNES ROMs with recognized magic and an incomplete header as truncated. #21466. Thanks @XiaoBinGan.

- Report a truncated iNES header when a `.nes` file ends inside the NES signature. #22842. Thanks @XiaoBinGan.

- Preserve Markdown link destinations and visible labels when link text contains brackets or backslashes. #21070. Thanks @ShuaixinHuang.

- Preserve download and image destinations when website Markdown exports trim URL edge spaces. #21518. Thanks @ShuaixinHuang.

- Report incomplete V8 code cache headers as truncated with their available and required byte counts. #20968. Thanks @2SinceJuly.

- Open the ELF debug files that `objcopy --only-keep-debug` writes for dynamically linked programs, instead of refusing them because the interpreter path has no bytes. #24730. Thanks @Plastic-time.

- Report legacy Qualcomm `.mbn` files with a known version and a short header as truncated. #21184. Thanks @XiaoBinGan.

- Verify the RFC 3533 CRC32 of each examined Ogg Opus header page and report mismatches as a limitation with unknown coverage, keeping the page regions and header facts listed. The opaque audio tail is not CRC-checked. #20355.

- In model checkpoints, report the surviving value when equal numeric dictionary keys are written more than once. #20522. Thanks @mvanhorn.
- Identify Git LFS pointers during model inspection and report the model size declared by the pointer. The diagnostic asks for the actual model file before retrying. #25608. Thanks @ShuaixinHuang.

- Retry failed downloads of the Node.js container image before starting native client checks.

- Fetch release proposal history in 50-commit pages to reduce GitHub API requests.

- Reduce CLI filtering work when multiple fields in `--filter-output` select the same array slice. #20665.

- Measure complete Evidence once when deciding whether it fits the agent result budget.

- Preserve omitted options in MCP workflow Evidence and distinguish them from explicitly supplied defaults. #20904.

- Format JSON numbers, booleans and null directly when hashing canonical Evidence.

- Report bytes between an NRO ASET header and its declared icon, NACP and RomFS ranges, or between two of those ranges, as unknown coverage instead of complete. Thanks @Plastic-time.

- Report unaccounted bytes, nonzero payload alignment padding, and overlapping ranges inside ROMFS images as unknown coverage. #23246. Thanks @0718lol.

- Reuse canonical key ordering across repeated Evidence rows with matching field layouts.

- Include the HTTP status and request type in release proposal logs, including failed proposal ref updates.

- Run the triage label checks and scheduled routing on GitHub-hosted Linux ARM64 to reduce runner waits.

- Run the real agentenv environment bundle check on GitHub-hosted Linux ARM64 to reduce runner waits.

- Preload the pinned AgentEnv bundle Node base through the runner's Docker mirror, with the Docker Official Images ECR Public mirror as a fallback.

- Let automated triage add missing pull request labels after the PR title check and during the scheduled repair pass. #19965.

- Skip pull request label routing for canceled title runs. Keep the scheduled repair pass for recent pull requests.

- Preserve the complete text and line order of long unclassified YARA-X diagnostics. #20087. Thanks @xu91102.

- Preserve empty rows in single-column CSV and TSV exports. #20511. Thanks @WoWHellgarve-HolyDeeW and @xu91102, who reported the same bug in #10296.

- Report Debian and Ubuntu adb build versions that include an epoch or a tilde. #20550. Thanks @mvanhorn.

- Report the inventoried log total in EVTX `summary.events` instead of the listed page size, so paging past the end no longer claims an empty log and logs larger than one page are not under-counted. #19863.

- Preserve directory suffixes in NuGet manifest relationships so directory references cannot select similarly named files. #25659. Thanks @2SinceJuly.

- Report each missing NuGet manifest target even when another relationship points to a valid manifest. #20648.

- Inspect OCI images with a null runtime config without marking the image malformed. #20339. Thanks @mvanhorn.

- Report unreached tail objects in truncated systemd journals and preserve overflow diagnostics for oversized offsets. #20231. Thanks @751836594.

- Report a truncated PyInstaller PYZ header when the archive signature is present. #21015. Thanks @XiaoBinGan.

- Report DOS MZ files cut inside their fixed header with the available and required byte counts. #21477. Thanks @XiaoBinGan.

- Report a truncated PyInstaller CArchive cookie with the available and required bytes. #21191. Thanks @XiaoBinGan.

- Include PyTorch tensors used as dictionary keys and preserve a tensor's unique value path when it also appears as a key. #20464. Thanks @mvanhorn.

- Keep IL2CPP version 108 string samples readable when the byte limit splits a UTF-8 character. #20556. Thanks @mvanhorn.

- Name the target of CUDA 13 cubins built for sm_75 through sm_90 in `inspect_gpu_code_objects`, instead of reporting an unknown target and partial coverage. Thanks @mvanhorn.

- Read HAR exports from Proxyman 2.5.3, 4.14.0 and 6.7.0, which write `-1` for the send, wait and receive times and can leave the server address empty, instead of refusing the whole capture. The report keeps those values and says they are unknown. #24689. Thanks @Plastic-time.

- Audit embedded source maps in extensionless Node launchers that use nested GNU `env -S` options. Report source-map coverage as unknown when an outer environment expansion can change the inner split. #19826. Thanks @ShuaixinHuang01.

- Reuse Shannon entropy terms across fixed-size blocks in byte entropy scans.

- Allow cancellation while reporting GraphQL definitions supplied in the wrong schema or operations file. #20655.

- Cancel gzip tar reads promptly while they wait for decompressed output, even if another abort listener stops propagation.

- Reduce gzip tar inventory work by advancing directly through buffered decompressed bytes.

- Preserve CLI exit status 130 for SIGINT and 143 for SIGTERM when reporting cancelled commands, including commands with CSV or TSV output. Thanks @r1shabhsharma05 for the original exit-status fix.

- Compare Python wheel RECORD byte counts through the supported numeric range and report out-of-range declarations as size mismatches. #20048.

- Ignore padding-only Python wheel RECORD digests so a valid row can verify the same member. #20620. Thanks @2SinceJuly.

- Interrupt Python wheel member decompression when the caller cancels, even if another listener stops the abort event. #19919. Thanks @ShuaixinHuang.

- Point to `extract_firmware` when `inspect_artifact` lists a ZIP or TAR that holds a likely firmware image, and when no reader recognizes a file. Router and camera downloads used to end at the archive listing.

- Keep malformed header lines and their continuations out of the preceding Python wheel metadata field. #20480. Thanks @2SinceJuly.

- Report a Python wheel that ends inside its ZIP signature as truncated, with the available and required byte counts. #21720. Thanks @XiaoBinGan.

- Verify U-Boot uImage payload CRCs with larger reads and one reusable buffer.

- Report short U-Boot uImage headers as truncated with the available and required byte counts. #20892. Thanks @2SinceJuly.

- Pin the optional Frida runtime's minimatch dependency to 11.0.10 in the source lockfile and packaged shrinkwrap.

- Speed up package verification by fetching locked platform archives in one npm command and checking every digest before extraction.

- Distinguish foreign files from damaged SQLite databases, including files shorter than the SQLite header. #19811. Thanks @SwintexD.

- Reduce buffer allocation when calculating directory tree digests.

- Report bytes outside .NET resource value encodings as unknown coverage while retaining member bytes and opaque serialized values. #20190 Thanks @Plastic-time.

- Speed up reference-field inference for wide lists and stop when an item lists different fields. #19889. Thanks @ShuaixinHuang.

- Reuse exact stream lookups when paging retained qlog contributions, ranges, or final sizes.

- Reduce repeated work when summarizing qlog stream coverage, byte totals, and final sizes.

- Give Hopper callers recovery steps for unreadable replies and operations cancelled before sending a request. #4829. Thanks @prabhuramkarki.

- If a sent Hopper request times out, wait for Hopper to finish and check the current state before repeating it. The request may already have taken effect. #340.

- Avoid repeated view projection lookups when identifying sortable environment array fields. #20094. Thanks @xu91102.

- Report nonzero unaccounted bytes and overlapping ranges inside the Android vbmeta auxiliary block as unknown coverage while preserving verified NUL padding, parsed descriptors, and stored children. #20363. Thanks @PCTEJA.

- Use `--include-index-terms` with SQLite inspection to see the ordered columns and expression positions of indexes, including automatic indexes for unique constraints. #24980. Thanks @princeyadav27.

- Speed up desktop task suggestions when SQLite tables have many columns. #19846. Thanks @ShuaixinHuang.

- Retry MinGW downloads against the canonical Ubuntu archive after a timeout on the Azure mirror.

- Validate, decode, and sum Intel HEX and Motorola S-record bytes in one pass while preserving malformed-record diagnostics.

- Speed up desktop task drafting when many changed pointers need their most specific checks. #19926. Thanks @ShuaixinHuang.

- Parse native value-flow metadata only for Evidence summary rows that are returned.

- Reuse encoded JSON keys across records during Evidence bundle authentication while recomputing each record's Evidence ID.

- Validate freshly decoded Evidence bundle payloads without copying their JSON trees.

- Reuse SQLite column positions for desktop task checks with 64 or more conditions. #20109 Thanks @Plastic-time.
- Reduce repeated column scans for SQLite primary keys with 64 or more columns during retained desktop state comparisons. #19886. Thanks @ShuaixinHuang.

- Browse small retained Evidence link closures without scanning every retained record.

- Serve direct Evidence link pages with a single scan of the retained records.

- Point incomplete Swift procedure classifications to the native metadata reader when the open target has one available. #8186.

- Compare scalar fields directly when borrowing immutable Evidence to reduce temporary work on large parsed results.

- Stop active reverse-engineering commands and version probes when the caller cancels. #19747. Thanks @ShuaixinHuang01.

- Read bytes at an address with the Kuna provider. `read_bytes` reports where each byte comes from and never returns uninitialized memory as zeros. #8170.
- Save analysis snapshots faster by reusing validation while preserving their canonical bytes.

- Keep one exportable snapshot binding per query when results switch between provider and workflow execution. #22359. Thanks @MalikAhed.

- Point Objective-C class-label refusals to dispatch metadata when the current session has an available reader. #8185.

- Avoid copying Kubernetes audit log text that will only contribute to aggregate counts, keeping sampled fields and source ranges intact.

- Evaluate large OpenCode policy files during setup and doctor, and show which file denies access to REA. #19788. Thanks @ShuaixinHuang01.

- Preserve JSONC comments and the exact spelling of untouched numeric values when setup migrates an existing OpenCode REA registration to its V2 location. #25481. Thanks @ShuaixinHuang.

- Read the setup client list once and retry cleanup if an OpenCode configuration file fails to close. #740.

- Reduce read calls when inspecting Unix ar archives with closely spaced member headers.

- Report unexpected Unix ar alignment bytes and retain the following members. #23661.

- Keep complete final Unix ar members readable when only their alignment byte is missing, and report the missing byte's offset. #23301. Thanks @2SinceJuly.

- Report unexplained bytes in XAR headers and compressed tables of contents in macOS package coverage. Flag a declared TOC size that disagrees with the decoded data. #19865. Thanks @PCTEJA.

- Decode Connect unary bodies served as `application/proto` in selected web capture records, instead of returning no fields while reporting complete Protobuf coverage. A compressed body in a mitmproxy or SAZ capture now adds a limitation and leaves coverage partial. Thanks @mvanhorn.

- Open Fiddler SAZ captures whose request URLs contain unescaped characters such as `à` or `加`, instead of refusing the whole archive. #24591. Thanks @Plastic-time.

- Speed up ISO 9660 directory padding checks while preserving malformed-byte offsets.

- Report how many bytes are available and how many are required when an ISO 9660 volume descriptor is truncated. #23242. Thanks @xu91102.

- Check macOS installer cpio headers against their stored bytes and preserve earlier entries when a later header is invalid. #20078. Thanks @xu91102.

- Reduce ASAR inventory work for ordinary decimal member sizes while preserving size limitations for invalid declarations.

- Avoid scanning the entire YAML mapping for each field when refreshing Goose and Hermes registrations. #19960. Thanks @Plastic-time.

- Preserve the selected Zed and Goose configuration profiles when setup or uninstall follows a path through symlinked directories. #25496. Thanks @ShuaixinHuang.
- Use the `VIBE_HOME` profile selected by Mistral Vibe CLI during setup, status checks, and uninstall. Keep spaces in directory names and resolve POSIX parent components after symlinks or missing directories. #25596. Thanks @ShuaixinHuang.

- Remove authorized duplicate client registrations in JSON files faster while preserving unrelated settings. #20274. Thanks @ShuaixinHuang.

- Refresh REA in large JSON launcher configurations faster while preserving unrelated settings and their original formatting. #19823. Thanks @ShuaixinHuang.

- Read unfiltered Evidence record pages directly from the retained ID order while preserving totals and missing links.

- Honor MCP cancellation while ordering retained records for Evidence summary and record pages. An in-flight page keeps its original records, totals, and link membership when another request writes Evidence. #1065.

- Reuse link totals across unfiltered Evidence summary pages until the session’s retained records change.

- Preserve whether the REA server is enabled in Pi when setup refreshes its configuration. Doctor explains how to enable a disabled server in Pi. #19692.

- Recognize a valid tar even if its first member name starts with a ZIP, iNES or PlayStation signature. Keep a format rejection as a fallback while checking for a matching format, including when the next check needs more bytes.

- Speed up octal metadata parsing for tar archives and Debian package members while preserving exact values.

- Report a tar file cut after the magic in its first header as truncated.

- Report `JNINativeMethod` entries whose signature starts with the `!` fast-JNI prefix in `inspect_android_jni_bindings`, match them to their Java declarations, and keep the prefix as `signature_prefix`. Thanks @mvanhorn.

- Report when a GBA entry branch points before the start of the ROM.

- Report bytes beyond the declared Nintendo DS cartridge capacity as unknown coverage while preserving the listed members. #19860. Thanks @SwintexD.

- Report non-NUL bytes outside MQL resource slots as unknown coverage while preserving zero-filled gaps and stored resources. #20196 Thanks @Plastic-time.

- Release the pending Rizin frame waiter and its timeout if cancellation listener registration fails. #19688.

- Skip asynchronous buffer lookups for already buffered Godot PCK directory fields.

- Report KTX2 gaps and overlapping regions as unknown coverage while preserving the listed regions and recognizing verified alignment padding. #19867. Thanks @PCTEJA.

- Report unclaimed ranges inside Android OTA payload blobs as unknown coverage while preserving partition bytes and declared signatures. #20199 Thanks @Plastic-time.
- Account for required zero-filled mip padding in uncompressed KTX2 textures with a supported data format descriptor, including UASTC. #20379. Thanks @pedrocormann.

- Preserve complete Android vbmeta coverage for verified NUL padding. Report unexplained or unexamined trailing bytes with their count and starting offset while retaining parsed descriptors and stored children. #20058 Thanks @Plastic-time.

- Report the source method when an R8 mapping wraps it in a frame marked `com.android.tools.r8.synthesized`. `inspect_android_class` and `inspect_android_method` showed an intermediate class or signature that is not in the source, or called the method ambiguous. Thanks @mvanhorn.

- Read R8 method mappings with spaces around their arguments so class and method inspection can resolve the intended overload. #25586. Thanks @2SinceJuly.

- Report the measured size of oversized R8 mapping files and omit parameter retries above the runtime maximum. #25552. Thanks @2SinceJuly.

- Reuse the session lookup for retained Evidence link inspection.

- Describe rejected MCP arguments against the tool's input contract when the compact schema omits nested rules.

- Keep named parameters and input-group guidance visible when compacting an MCP object union. #23471. Thanks @Unknown420-alt.

- Stop reading installed guides when an MCP guidance request is cancelled, and release the active read before returning. #1065.

- Read Charles Proxy HAR exports that write null for missing text such as the redirect URL, instead of refusing the whole capture. The nulls stay in the report. Thanks @mvanhorn.

- Read Firefox HAR exports that contain cached (`304`) responses or requests answered from its own cache, instead of refusing the whole capture. The report keeps the values that Firefox wrote. #24599. Thanks @Plastic-time.

- Read HAR files saved from Chrome or Edge DevTools when an internal redirect or cached response has a slightly negative time, instead of refusing the whole capture. The report keeps the values that the browser wrote. #24656. Thanks @Plastic-time.

- Report invalid MCP arguments under their exact field names, including names with whitespace, and preserve tool errors after execution starts. #19722. Thanks @WoWHellgarve-HolyDeeW.

- Preserve the error code, reason, and recovery action when an MCP tool fails after admission. #23490. Thanks @Unknown420-alt.
- Report why the latest directory inspection cleanup attempt failed and preserve the original inspection error. #740.

- Return an MCP Invalid Params error for malformed percent-encoding in retained Evidence resource URIs. #20320. Thanks @2SinceJuly.

- Inspect and extract ZIP and JAR files such as the Android SDK `apksigner.jar` when a member's local header leaves its CRC32 or sizes at zero. The whole archive was refused as `Ambiguous archive`. Local values that contradict the central directory are still refused. #24668. Thanks @Plastic-time.

- Keep the final process capture cleanup update when a delayed live sample arrives while the progress receiver is busy. #19607. Thanks @ShuaixinHuang01.

- Record process starts, execs, and exits in Linux process captures with a locally built observer, and compare them separately from sampled processes. Report the known parent endpoints and leave intermediate adoptions unknown. #333. Thanks @Nishant1247.

- Run CodeQL language selection on Linux ARM64 to reduce the wait for scans to start.

- Avoid starting CodeQL analyses for ordinary prose in hidden directories. #20976. Thanks @XiaoBinGan.

- Start all three CodeQL analyses on main pushes, schedules and manual runs without a separate language selection job.

- Show and extract the folders in ZIP files made by `Compress-Archive` in Windows PowerShell 5.1. Members appeared as single names such as `sub\x.txt`, and extraction failed on Windows. #24665. Thanks @Plastic-time.

- Streamline ZIP coverage accounting for cached headers and contiguous members.

- Reuse task names collected during desktop export to check for duplicates and validate task ends. #20091 Thanks @Plastic-time.
- Speed up desktop export planning for many state aliases while preserving portable names and nested overrides. #19956. Thanks @ShuaixinHuang01.

- Speed up desktop draft guard generation by reusing sibling pairings across checks on the same XML list. #20608. Thanks @2SinceJuly.

- Report bytes that follow the gzip stream of a macOS package's `Scripts` or `Payload`. Bytes after zero padding went unreported with `complete` coverage, and bytes right after the stream hid every member. #24676. Thanks @Plastic-time.

- Reuse named XML siblings while drafting checks for added records, with at most one excluded-member list per tag. #21044. Thanks @XiaoBinGan.

- Keep authenticated Evidence when a target snapshot includes the entire retained bundle, saving repeated validation during export.

- Read tar and ZIP files whose member names contain `//` or `/./`, such as those `tar -cf x.tar src/.` writes, instead of refusing the whole archive. `source_path` keeps the recorded name. PyTorch checkpoint inspection reports when more than one scalar or storage member shares a logical path. #24733. Thanks @Plastic-time.

- Report replaced directories and directory permission changes in desktop checkpoints. #25641. Thanks @ShuaixinHuang.

- Keep original file digests when retrying a desktop checkpoint after a write failure. #19844. Thanks @ShuaixinHuang.

- Withhold automatic cleanup retry guidance when closing a checkpoint would discard unsaved edits. #20739. Thanks @ShuaixinHuang.

- Keep files in desktop state snapshots when a directory path follows a symlink before `..`. #20889. Thanks @mvanhorn.

- Speed up inventory and extraction views that filter paths with a single `*` in a segment.

- Speed up desktop task drafts by reusing selector matches when multiple pointers name the same member. #20603. Thanks @2SinceJuly.

- Reuse member pairings within each desktop task draft to avoid repeating the same pairing work. #20666. Thanks @2SinceJuly.

- Recognize an EVTX log cut inside its `ElfFile` signature and report its header as truncated. Thanks @Plastic-time.

- In artifact inspection, report recognized EVTX files shorter than the 128-byte header as truncated. Thanks @Zarl-prog.

- Match withheld files against one path index per desktop task draft or export. #20127 Thanks @Plastic-time.
- Reuse line membership for large desktop text checks while preserving the first failing request and incomplete-view results. #19888. Thanks @ShuaixinHuang.
- Speed up line-count checks on large desktop text views and reduce temporary allocations. #20629. Thanks @2SinceJuly.
- Check desktop draft guard attribute numbering once per sibling list instead of once per sibling attribute.

- Speed up desktop task drafting by reusing repeated pointer lookups within each draft pass. #20481. Thanks @2SinceJuly.

- Speed up desktop task drafts when many XML siblings are renamed by reusing their matches between the starting and final snapshots. #20596. Thanks @2SinceJuly.

- Cancel queued binary-session calls promptly while a session transition is still in progress. #19748. Thanks @ShuaixinHuang01.

- Reduce temporary allocations when decoding binary property lists with large arrays and dictionaries.

- Preserve captured binary stdout when a producer reuses its write buffer. #19462. Thanks @ShuaixinHuang.

- Reuse file-decoded snapshot entry payloads during validation and authentication.

- Keep oversized input schemas within the advertised limit while preserving required fields and their types. #19793. Thanks @ShuaixinHuang.

- Keep compact input schemas inline when a definition map contains an entry named `$id`. #22960. Thanks @MalikAhed.

- Disclose ar symbol and name table members outside their leading positions instead of omitting them from the inventory with complete coverage. #20360.

- Name unavailable sides and their diagnostics in managed member comparisons. #4516. Thanks @Wendy-hub.

- Refuse Windows reserved device names when deriving a host filename from an ADB pull source. #20528. Thanks @shengzhaowei.

- Index native symbol names once for P/Invoke verification instead of rescanning every symbol for each import, preserving candidate order and platform-specific matching. #20069 Thanks @Plastic-time.

- Preserve dependency edges for `createRequire(__filename)` when the CommonJS wrapper confirms the source-file base. #20589. Thanks @pedrocormann.

- Report unindexed bytes after the last GGUF tensor and preserve complete range coverage for the writer’s final alignment padding. #19862. Thanks @SwintexD.

- Report a truncated GGUF header with the available and required byte counts. #21016. Thanks @2SinceJuly.

- Reuse a single parse when restoring streamed analysis snapshots with sufficient heap headroom, and verify the file bytes on reread.

- Report unknown coverage for UBI images containing corrupt physical eraseblocks, preserving complete volumes and existing diagnostics. #20060 Thanks @Plastic-time.

- Report unknown UBI inventory coverage when eraseblocks contain unexpected bytes after a static payload or in alignment padding. The limitation gives the first observed offset. #24054. Thanks @Iyanuoluwa007 and @sx4im.

- Show the full end offset of a romfs file data range that passes 4 GiB in its truncation limitation, instead of wrapping it to 32 bits. Thanks @Plastic-time.

- Report a UBI erase-counter header cut off after its magic as truncated and include the available and required bytes. #20964. Thanks @XiaoBinGan.

- Report LabVIEW RSRC headers cut off after the complete magic as truncated and include the available and required byte counts. #20977. Thanks @XiaoBinGan.

- Report incomplete MSBAML headers as truncated and show the available and required byte counts. #20995. Thanks @XiaoBinGan.

- Show the minimum byte count needed by `inspect_baml` when a stream ends before `DocumentEnd` or partway through a record size prefix. #23244. Thanks @xu91102.

- In artifact inspection, report truncated BAML and LabVIEW headers after recognizing full or cut signatures. Thanks @Zarl-prog.

- Report nonzero bytes in the reserved area of an SMD copier header as unknown Mega Drive ROM coverage instead of complete. #23914.

- Skip content-format probes for confirmed empty archive members and reuse path classifications when assigning member roles.

- Seed launched browser popups before their first script through coordinated startup ordering, count a popup as covered only once it is instrumented before resuming, scope the initial-document seed exemption to that document, and retain initialization when named blank windows are reused across origins. Retain protocol identities when storage initialization fails. #19368. Thanks @imawais004.

- Derive Windows shortcut target extensions with the recorded path's Win32 or verbatim namespace, preserving opaque ANSI path evidence and uncertainty for ambiguous drive/URI spellings. #10280. Thanks @XiaoBinGan.

- Report a cut-off Windows shortcut header as truncated when its format identifier is intact, including the available and required bytes. #20957. Thanks @2SinceJuly.

- Report malformed single-cell devicetree references as partial coverage, and keep alias paths and overlay metadata out of the phandle results. #25579. Thanks @2SinceJuly.

- Reuse validated devicetree node lookups and unresolved-reference counts across retained Evidence pages.

- Stop counting retained IL2CPP metadata when an MCP summary or page request is cancelled. The original report stays available for retry. #1065.

- Reject malformed PE signer attributes, including missing required signed attributes and a content type that disagrees with the enclosing data. #9006. Thanks @Plastic-time.

- Report partial managed Protobuf descriptor coverage when the same file name has different decoded bytes, preserving the first definition and identical repeats. #20070 Thanks @Plastic-time.

- Finish empty stored archive members directly, preserving carrier identity verification and cancellation ordering.

- Allocate fragmented control-line storage based on bytes received. #19437. Thanks @ShuaixinHuang01.

- Keep Supabase endpoint findings and payload field names when analyzing large generated bulk inserts. #19789. Thanks @ShuaixinHuang01.

- Preserve partial JavaScript route results by aggregating omitted semantic occurrences before worker transfer and application fitting. #19504.

- Defer SHA-256 and format probe allocation until artifact streams yield bytes, preserving empty stream digests and classification.

- Report unexplained NSO bytes after all stored segments as unknown coverage, preserving segment bytes and digests. #20061 Thanks @Plastic-time.

- Resolve SDK endpoints faster in bundles with many wildcard re-exports. #19875. Thanks @ShuaixinHuang.

- Classify fields in generated create-result objects with one membership index. #19949. Thanks @ShuaixinHuang.

- Reuse parsed byte-entropy pages when creating retained Evidence to reduce copies on large results.

- Render wide recorded environment write responses with indexed field membership while preserving field order, blanks and clock spelling. #20074. Thanks @ShuaixinHuang01.

- Avoid inferring environment list references when the same type and ID identify entities in more than one collection. #20245.

- Keep counters independent when replaying captured creates whose field names contain slashes or collection paths. #20032. Thanks @ShuaixinHuang01.

- Avoid filtering the same analysis view twice when its first row exceeds the page budget.

- Skip sorting analysis view indices already supplied in source order.

- Skip character-by-character sizing for text pages guaranteed to fit the response budget.

- Report nonzero alignment padding after the ASAR JSON header while retaining readable packed files. #23657.

- Report ASAR header bytes after the JSON header and its 4-byte alignment padding as unknown coverage while keeping the listed members. Thanks @Plastic-time.

- Speed up analysis views with long lists of limitations or unknowns while preserving required messages and omission counts.

- Speed up MCP suggestions for manifest and occurrence IDs by reusing validated IDs, filtering them as you type and using native string sorting for the matches.

- Report a file blocking a Windows skill directory during setup previews and doctor checks. #23083. Thanks @Plastic-time.

- Speed up MCP prompt completion for Evidence, process capture, and unresolved Unknown IDs in large investigations. Capture suggestions skip unrelated workflows and reuse validation results for unchanged records.

- Speed up historical-source comparisons when many bundle modules share the same source, while preserving their Evidence. #19840. Thanks @ShuaixinHuang.

- Keep weekly CodeQL scans queued when new changes push to main.

- Run reconstruction readiness on GitHub-hosted Linux ARM64 to reduce runner waits.

- Let active Scorecard scans publish while replacing superseded pending push runs and keeping weekly scans independent.

- Reuse the matching Unknown heads when paging the same filters.

- Stop building MCP Unknowns pages and prompt completions when the caller cancels. Each read uses a consistent set of Unknown heads while other requests can update them. #1065.

- Preserve PR CI reports when workflow timestamps are invalid and mark the affected run order as unknown. Thanks @2SinceJuly. #19685

- Name each unsuccessful test prerequisite in the portable CI gate's failure annotations.

- Recover CI run attribution through bounded exact-head lookups when the open pull request scan is incomplete.

- Run Go binary verification on GitHub-hosted Linux ARM64 to reduce runner waits.
- Run full qualification's deep static checks on Linux ARM64 and retain that runner's validated snapshots. Cache retention now skips the retired x64 snapshots for this job.

- Keep the forced daily full qualification in its own Actions concurrency group so routine sweeps cannot replace it while it waits.

- Defer PR CI health decisions when pages overlap, while keeping observations with unknown PR numbers visible. #19947. Thanks @ShuaixinHuang.

- Keep PR CI health workflow-run pages stable when new runs arrive during a scan.

- Pause GitHub REST reporting when its quota is exhausted and the reset time is unavailable. #21667. Thanks @ShuaixinHuang.

- Keep PR CI health reports uncertain when a workflow association supplies a malformed repository ID. #20612.

- Publish the reconstruction readiness transcript as `readiness.log` alongside its JSON report.

- Exclude invalid calendar dates from CI job and step timing aggregates while preserving raw timestamps and valid intervals. #19429. Thanks @ShuaixinHuang.

- Read existing pull request labels and linked-issue labels together to speed up automatic triage.

- Read changed paths with pull request labels during triage and keep paginated file lookup for incomplete results.

- Require complete qualification job history and known rerun attempts before resuming release recovery. #19927. Thanks @ShuaixinHuang01.

- Run Static checks on Linux ARM64 to reduce waits for x64 runners.

- Ignore non-string workflow timestamps before selecting recent CI runs. #19595. Thanks @ShuaixinHuang01.

- Run pull-request title validation on Linux ARM64 to reduce time waiting for a runner.

- Avoid a redundant hdiutil checksum command when setting up the caller-owned image in the macOS DMG recovery test.

- Reject invalid workflow creation timestamps before reusing CI qualification and test timing results. #19678. Thanks @2SinceJuly.

- Include older failed CI attempts in failure diagnostics when the timing sample has filled with newer runs.

- Validate the selected Release Please PR number and merge timestamp before using publication evidence. #19935. Thanks @ShuaixinHuang.

- Run the documentation CI job on Linux ARM64 to reduce runner queue time.

- Run the final CI gate on GitHub's ubuntu-slim runner to reduce scheduling delays.

- Give full Source tests up to 13 minutes on slower runners and keep time reserved for publishing the report. #19710.

- Run historical web network capture verification on GitHub-hosted Linux ARM64 to reduce runner waits.

- Give the nightly mutation sweep TypeScript checkers the same heap limit as the CI preflight.

- Run both nightly reverse tools mutation sweeps on Linux ARM64.
- Reuse cached npm metadata when verifying a package install with optional dependencies omitted.
- Keep the macOS ARM64 npm download cache scoped to the current lockfile.

- Run the affected tests on macOS for test-only pull requests, keeping both full Apple verification jobs for broader changes.

- Run native provenance and dyld environment verification concurrently in the macOS bundle check.

- Verify both packaged Python bridges in one process without decompressing the archive again for each file.
- Run the Windows CI application typecheck with four CPUs and the scripts check with two.
- Run the reverse tools coverage and mutation preflight job on Linux ARM64.

- Run rolling Node.js SQLite compatibility checks on Linux ARM64 and keep the pinned Node.js check on Linux x64.

- Pin the Node.js 24.24.0 security release for repository tooling, desktop builds, and agent-environment exports. #20781. Thanks @nevespvasco.

- Roll back unpublished files from failed environment exports so the destination can be reused. #21705. Thanks @PCTEJA and @WoWHellgarve-HolyDeeW.

- Reduce packaged MCP startup work by omitting unused code from its runtime bundles.

- Build and verify source-owned conformance fixtures once per CI run as part of reconstruction readiness.

- Skip duplicate npm audits on portable test shards that use the same platform as the package build.
- Limit Windows cross-build checkouts for OpenCode, Cutter and Ghidra to the files needed to build their native artifacts.
- Report a file cut inside the ELF magic as a truncated ELF identification in the native exports, hardening, initializer, DWARF, UniFFI, toolchain, Go and Rust readers, instead of an unsupported or unrecognized image. IL2CPP metadata reports such a binary as `malformed-container` instead of `unsupported-container`. Thanks @Plastic-time. #22066
- Recognize glibc's `__*_chkieee128` FORTIFY imports, such as `__printf_chkieee128`, in ELF hardening reports for ppc64le programs. Thanks @mvanhorn.
- Build the Windows OpenCode test package once through npm's packaging hook.

- Run installed-package and portable Windows CI checks in parallel.

- Run Linux package installation checks in parallel using separate install prefixes.

- Use the Actions runner’s temporary directory for Windows package installs and updates.

- Run the Windows compiler and the native capability checks on separate CI runners.

- Overlap independent PowerShell launcher probes during portable Windows verification.

- Reduce file hashing overhead when preparing and verifying the portable Windows bundle.

- Run the pull request title check on GitHub's lightweight Ubuntu runner.

- Keep the required pull request title check running when another title or review event arrives.

- Preserve complete MCP startup diagnostics when stderr arrives in uneven chunks, keeping package module counts accurate. #19923. Thanks @ShuaixinHuang01.

- Merge portable CI test reports on Linux ARM64 to reduce delays in publishing test diagnostics and timing history. Give the full coverage merge more Node.js heap space to reduce garbage collection.

- Coalesce pending triage label runs for repeated title checks on the same pull request revision.

- Run real packet capture and signal recording checks on GitHub-hosted Linux ARM64 to reduce runner waits.

- Cancel superseded native MCP registration runs for the same pull request.

- Reduce per-member ZIP expansion accounting while preserving exact byte limits.

- Run CI change classification and the final gate on GitHub-hosted Linux ARM64 to reduce Linux x64 queue contention.

- Run production CodeQL analyses on GitHub-hosted Linux ARM64 to reduce runner waits.

- Restore automatic pull-request labeling after the title check. An hourly check also labels recently updated open pull requests that miss the title workflow, including those with merge conflicts. #19642.

- Retry a failed GitHub connection once while reading pull request and issue data for triage labels.

- Release idle artifact member streams when another abort listener stops event propagation. #19482. Thanks @ShuaixinHuang.

- Report unaccounted bytes between the FIT devicetree and its external images, including incomplete reads of expected padding. #19859. Thanks @SwintexD.

- Scan devicetree string properties once before decoding, keeping the same strings and allocation limits.

- Observe shared-signal cancellation even when another listener stops propagation. #19606. Thanks @ShuaixinHuang.

- List and extract the classes inside a bundled Java runtime. `inspect-artifact` and `extract-artifact` now read `lib/modules` (jimage) files from JDKs and `jlink` or `jpackage` apps, without a JDK. #3571.
- Retire stalled Windows process sampling probes when the caller cancels, and preserve the cancellation reason. #19791. Thanks @ShuaixinHuang01.

- Keep caller cancellation distinct from unrelated inspection failures during process sampling. #19662. Thanks @ShuaixinHuang01.

- Stop active Flutter APK digest reads even when another abort listener stops propagation. #19928. Thanks @ShuaixinHuang.

- Terminate Unity LZMA decode workers when another listener stops abort propagation and dispose abort listeners on completion. #19477. Thanks @xu91102.

- Cancel queued firmware inspections promptly while an earlier request is still running. #19767. Thanks @xu91102 and @ShuaixinHuang.

- Warn when UF2 numbering cannot establish which captured blocks belong to the same image. #20525. Thanks @Entrpi.

- Speed up ESP image inspection when large ranges contain only erased flash.

- Report the available and required header bytes when an explicitly selected ESP8266 image ends inside its header. #21046. Thanks @XiaoBinGan.

- Settle pending reads when the UEFI LZMA frame reader closes. #19654. Thanks @ShuaixinHuang01.

- Honor cancellation of queued and active UEFI analysis when another listener stops abort propagation.

- Report unknown UEFI inventory coverage when non-erased bytes lie outside every located firmware volume. #21703. Thanks @PCTEJA.

- Give unreadable results and cancelled analysis a separate recovery action. #4815, #4829. Thanks @prabhuramkarki.

- Honor cancellation before allocating LZ4 output, including for empty blocks. #19438. Thanks @ShuaixinHuang01.

- Reuse parsed extents and numeric member coordinates when checking Godot PCK byte coverage.

- Overlap independent PowerShell input probes during Windows portable package verification and retain each case's diagnostics.

- **Evidence publication:** Preserve hard-link publication refusals and their system codes, with destination-specific recovery and overwrite guidance only for operations that support it. (#19508) Keep refusal recovery and retry policy with the publishing writer through cleanup and redaction.

- Run every JavaScript loader ownership regression through MCP and exercise each result shape through the CLI, reducing repeated CI analyzer calls.

- Report nonzero alignment pad bytes after odd-sized RIFF WAVE XMA2 chunks as unknown inventory coverage while keeping chunks readable.

- Keep the web-bundle coordinator free of the JavaScript parser while preserving SDK endpoint analysis in its worker.

- Speed up large atomic text writes, including Evidence and snapshot exports, by reusing their encoded UTF-8 bytes.

- Reuse the current cleanup attempt when a worker shutdown callback calls stop or close again. #19936. Thanks @ShuaixinHuang01.

- Report nonzero alignment padding bytes after `HUNK_DREL32` and `HUNK_RELOC32SHORT` relocation tables as unknown inventory coverage while keeping Amiga Hunk entries readable.

- Release timed-out MCP HTTP drain attempts while keeping unfinished requests tracked for the next drain. #19620. Thanks @ShuaixinHuang.

- Keep HTTP server startup cancellation working when another abort listener stops propagation and dispose the startup abort listener after startup completes or fails. #19505. Thanks @xu91102.

- Speed up MCP reply budget checks for both plain text and heavily escaped JSON fragments.

- Keep MCP stdin detached when the transport closes during startup. #19665. Thanks @ShuaixinHuang.

- Settle pending MCP sends when an owned child exits and preserve pipe errors during explicit close. #19941. Thanks @ShuaixinHuang01.

- Speed up MCP resource reads for retained Evidence with long plain text fields.

- Show MCP agents how to retrieve complete retained Evidence in one resource read.

- When a completed MCP result exceeds the response budget and its Evidence is retained without an owner view, return `inspect_analysis_view` continuation arguments that page the exact Evidence JSON (`evidence-json`), instead of directing agents to export the whole investigation.

- Measure both MCP Evidence resource response limits with one bounded JSON escape per chunk.

- Settle pending MCP responses and detach stdin when stdout closes before acknowledging the writes. #19837. Thanks @ShuaixinHuang01.

- Cancel pending MCP stdio requests and detach stdin when stdout closes before their replies start.

- Prepare keyword search only when MCP discovery needs it, and reuse alphabetical browse order across pages.

- Defer loading retained-analysis views until the MCP runtime starts, reducing startup work for catalog-only connections.

- Honor outer owner cancellation during MCP startup and close a transport handle that arrives after cancellation.

- Finish closing other MCP runtime resources when a shutdown hook throws synchronously. #19813. Thanks @ShuaixinHuang01.

- Save analysis snapshots in bounded chunks while preserving their canonical bytes.

- Reuse verified output directories without repeated filesystem setup while preserving identity and collision checks. #19367. Thanks @Plyxen and @kanchanbishtt.

- Include development dependencies in the source-build recovery command, even when npm is configured to omit them. #19682. Thanks @Zarl-prog.

- Reject installed direct packages whose manifest version differs from the lockfile before a source build or cache restore. #19916. Thanks @Zarl-prog.

- Use ten built-test shards for fast CI to reduce runner demand. Full qualification still uses twelve.

- Read HAR exports from Reqable 2.8.2, 2.33.12, 3.0.38 and 3.2.23, which write `-1` for times and leave out missing media types and status text, instead of refusing the whole capture. The report keeps the recorded values and says what is unknown. #24691. Thanks @Plastic-time.

- Speed up affected-test selection in CI by skipping repeated helper path searches and unrelated runtime launcher checks.

- Skip the timing history lookup and download when all selected portable tests run in one shard.

- Keep analyzers named in `REA_GHIDRA_DISABLED_ANALYZERS` off when `REA_GHIDRA_SEED_FILE` is also set. Seeds were applied first and queued those analyzers before they were disabled.

- Keep verified CI timing history available when GitHub repeats an artifact across adjacent inventory pages. #21729. Thanks @ShuaixinHuang.

- Run affected workflow-policy tests in one shard for pull request title workflow changes.

- Use the recorded position of the original request to check the source of a linked create. #20147 Thanks @Plastic-time.
- Resolve a retained summary's parent from the same Evidence bundle when a fresh session opens it. #19479. Thanks @ambujone.

- List and extract the files in EROFS images, which newer Android versions use for `system.img` and `vendor.img`. `inspect-artifact` and `extract-artifact` decode LZ4, DEFLATE and Zstandard files, without mounting the image. MicroLZMA files are listed without content. #14391.

- List the classes in a Windows program built with MFC, and find the code that reads and writes its document files. `inspect_mfc_classes` and `rea inspect-mfc-classes` return class names, sizes, schema numbers, base classes and `Serialize` addresses for x86, x64 and ARM64 programs, even without RTTI. #6408.
- List and extract the files in ext2, ext3 and ext4 images, such as Android `system.img` and `vendor.img`. `inspect-artifact` and `extract-artifact` read them on any operating system without mounting them, and show owners, permissions and symbolic link targets. See [ext4 images](docs/guides/firmware/ext4-images.md). #14391.
- Explain how to preserve and open an Evidence export when its target or format revision needs a compatible REA reader. #22969. Thanks @Entrpi.

- Refuse duplicate collection templates when loading served environment state so each collection has one type definition. #20082. Thanks @sx4im.

- Merge blank defaults faster for environment create contracts with many members, preserving record order. #20256. Thanks @ShuaixinHuang.

- Check for duplicate target IDs once per new pair when comparing list responses in the same collection. #20041 Thanks @Plastic-time.
- Try the Google Artifact Registry cache for the pinned Node image in native client checks, and fall back to the Docker Official Images mirror on Amazon ECR Public.

- Reuse eligible GET records across lookup paths between the same two writes when classifying recorded POST requests. #20146 Thanks @Plastic-time.
- Defer loading analysis views on basic CLI and environment paths. Honor cancellation during asynchronous Evidence resolution and preserve earlier typed failures. #14759. Thanks @Plastic-time.

- Check the most recent unplanned write before adopting an unseen entity during environment replay. #20118 Thanks @Plastic-time.

- Avoid inferring an environment scalar reference when distinct member and type pairs are ambiguous. #20239. Thanks @ShuaixinHuang01.
- Initialize write simulations faster for large recorded collections while retaining the order in Evidence. #19845. Thanks @ShuaixinHuang01.

- Skip peer scans when an environment write cannot qualify as a UUID renewal, preserving ownership checks for possible renewals. #20075. Thanks @ShuaixinHuang01.

- Speed up printable string scans when UTF-16 is selected.

- Bound retained analysis-view text pages by serialized size across unbounded text views while keeping UTF-16 offsets, surrogate-pair boundaries, single-character continuation on oversized envelopes, and complete text reconstruction. #19375. Thanks @xu91102.

- Return structured provider connection failures when a local socket cannot be created. #19423. Thanks @ShuaixinHuang01.

- Keep wide output schemas available when building tool definitions. #19792. Thanks @ShuaixinHuang01.

- Keep cleanup attribution accurate by collecting each live owner's resource labels once per report. #19426. Thanks @ShuaixinHuang.

- Keep unfinished peer cleanup visible when another doctor check fails. #19852. Thanks @ShuaixinHuang.

- Reuse JSON object keys that are already in canonical order when hashing large analysis results.

- Release oversized backing buffers while waiting for the rest of a worker's NDJSON line. #19424. Thanks @ShuaixinHuang01.

- Preserve unread NDJSON bytes when iteration stops early or a malformed frame ends decoding. #19597. Thanks @ShuaixinHuang01.

- Preserve partial NDJSON records when a producer reuses its input buffer. #19653. Thanks @ShuaixinHuang.

- Reuse JSON property sizes when measuring rows for analysis-view pages.

- Reduce retained memory when worker and bridge NDJSON lines arrive in small chunks. #19838. Thanks @ShuaixinHuang01.

- Track CommonJS module-wrapper exposure through getter reads and external property stores while preserving local member-write precision. #15021. Thanks @cyanseek.

- Release interruption waiters after each completed or rejected filesystem step. #19490. Thanks @ShuaixinHuang01.

- Keep all equally shallow launch candidates when inspecting releases with many executables. #19780. Thanks @ShuaixinHuang01.

- Speed up page sizing for multiline Evidence and tab-separated text.

- Size long escaped JSON strings faster while preserving bounded budget checks and exact UTF-8 lengths.

- Speed up JSON storage estimates for Evidence with long plain or escaped strings.

- Reduce repeated JSON sizing work for source-map URLs and identifiers.

- Return an empty UTF-8 tail for an invalid NaN byte budget while preserving ordinary bounded excerpts. #19449. Thanks @ShuaixinHuang01.

- Scan long ASCII spans in batches when file string inspection selects UTF-8 only.

- Run pull-request native MCP catalog checks on Linux ARM64 to reduce runner waits.

- Reuse exact schema sizes when assembling MCP tool catalog pages.

- Return a delivery error when structured CLI output closes before acknowledging the write. #19835. Thanks @ShuaixinHuang01.

- Reject invalid provider polling delays before starting a Node.js timer. #19615. Thanks @ShuaixinHuang01.

- Batch reads outside selected byte windows in entropy and printable string scans.

- Name omitted sparse tar files by their recorded paths and retain the original bytes of non-UTF-8 pax names. Apply path checks to sparse files even when a recorded name resembles the archive root. #24762. Thanks @Plastic-time.

- Reject process event waits outside Node’s timer range before registering them. #19655. Thanks @ShuaixinHuang01.

- Reject command timeouts beyond the supported timer range before launching a child process. #19483. Thanks @ShuaixinHuang01.

- Include the terminating signal in owned command errors alongside retained diagnostic output. #19907.

- Report startup timeouts using the elapsed time at the first observation of expiry. #19605. Thanks @ShuaixinHuang.

- Preserve the caller’s cancellation reason when a lease owner accepts a connection but does not answer. #19671. Thanks @ShuaixinHuang.

- Recognize a LabVIEW RSRC file cut inside its six-byte magic in `inspect_artifact`, so it points to `inspect_labview_artifact` instead of being refused as unsupported. Thanks @Plastic-time.

- Compare an Image4 manifest `DGST` with the digest of the encoded IM4P element and report a mismatch, or a digest length with no known algorithm, as unknown coverage instead of complete. #20362.

- Skip Image4 header decoding for prefixes that cannot contain its magic, reducing work when inventorying small archive members.

- Validate shared dynamic symbol names once, bound failed ELF placement attempts and retained relocations, and preserve unscanned-range uncertainty during firmware scans. #17026. Thanks @anant8140. Keep completed instruction findings on cancellation and report unread RELR tables. Reuse bounded dynamic-table recognition windows, preserve full-file string ranges in prefix scans, and observe cancellation after table jumps. Skip materializing counted-only tables and avoid copying recognition windows.

- Cancel GDB startup and pending commands reliably when an earlier listener stops abort propagation. #19786. Thanks @ShuaixinHuang.

- Tell callers to correct inaccurate AgentEnv guest-file size reports before retrying, with separate restart guidance when the Node heap limits a fetch. #19363. Thanks @mertkayacs.

- Retry failed recorded-crash APT acquisition on the Ubuntu Azure archive and reuse packages already downloaded.

- Report AgentEnv guest-file admission as launch-derived host capacity, preserving heap restart recovery and change-first retry semantics. #19497. Thanks @mertkayacs.

- Use supplied, packaged Swift helpers for macOS process and UI observation while preserving compiler fallback, explicit cache choices, cleanup and actionable helper-launch failures. #19319. Thanks @IanHollow.

- Keep the Swift compiler or SDK lookup error and its diagnostic when a macOS process prerequisite check is cancelled after the failure.

- Preserve macOS process environment restrictions when the kernel rejects the initial token read.

- Retire an abandoned macOS process-helper compilation even when another listener stops abort propagation.

- Name the native tool when a macOS native command reaches its configured deadline. #5315.

- Report malformed Gradle metadata when the Gradle version, variant category, usage or available-at URL is present with a non-string value. Omitted fields remain valid. #19355.

- Speed up SQLite reply sizing for small rows while preserving the byte limit.

- Report the file size and host read limit when an oversized task or verifier blocks `measure_build_task` or `check_build_task`. Both tools explain how to change the allowance before retrying.

- Derive recovery from typed refusals while preserving launch environment guidance, measured capacity and partial report counts. Keep bridge-ceiling alignment separate from budget exhaustion and retain measured Apple metadata retry sizes. Preserve browser deadline and reference-source guidance, point CLI recovery at the command the caller ran, and report observed file-size exhaustion without claiming an unverified cap. #15553. Thanks @aakash1552005. Preserve recovery guidance in partial WebAssembly interfaces. Preserve browser deadline guidance when declared secrets are redacted.

- Suggest another analysis provider only when it is available and reports support for the selected target. Preserve the original reason when a provider refuses the file. #15319. Thanks @BeqaKs.

- Point unavailable analysis tools at the provider and target reasons already recorded for an unbound binary session. #8402.

- Distinguish missing and mismatched run tokens in process cleanup diagnostics. #13789. Thanks @shengzhaowei.

- Reduce temporary allocations when clustering artifact inventories.

- Avoid building duplicate occurrence indexes during artifact inventory finalization.

- Reuse validation of immutable artifact inspection payloads when reading their sources and inventories.

- Reduce repeated work when attributing differences in large process traces. #19855. Thanks @ShuaixinHuang01.

- Allow provider process cleanup to retry after a stop attempt rejects. #19818. Thanks @ShuaixinHuang.

- Reduce the size of the parent-artifact lookup during inventory graph finalization.

- Index only possible parents when assigning artifact inventory relationships.

- Retain archive member bindings only for inventory consumers that read original members.

- Reduce memory used to retain bounded process diagnostics when output arrives in small chunks. #19604. Thanks @ShuaixinHuang.

- Preserve replacement requests registered during a failed provider batch, so immediate retries are not failed with the original requests. #19421. Thanks @ShuaixinHuang.

- Reject out-of-range provider reply timers before they can expire immediately. #19599. Thanks @ShuaixinHuang. Validate Ghidra request timeouts before transferring admission and reply-limit ownership.

- Balance full CI test shards using median file timings from up to three verified portable test reports, including successful reports from workflows that failed elsewhere or were canceled.

- Point JSON authentication heap failures to the REA process heap and its Node.js launch options. #10153. Thanks @box-grok.

- Skip JSON text sizing for retained investigation storage and when conservative bounds prove Evidence authentication fits memory and serialization limits.

- Bound the number of rejected Gradle versions in dependency reports and show the per-call allowance when it stops a report. #19457. Thanks @ShuaixinHuang.

- Capture explicitly allowed file-page screenshots and report a separate REA-local companion-file digest, retaining failed file cleanup through shutdown. #17041. Thanks @anant8140. Retry retained page-file cleanup before admitting another capture. Preserve cancellation alongside retained-file cleanup failures.

- Skip byte-identical rows during screenshot comparison when no diff image is requested, preserving pixel metrics and changed-region bounds.

- Report storage seeding coverage as unknown when browser scenario capture discovers a popup during final cleanup. #5421.

- Honor cancellation during Chromium startup when a browser scenario seeds storage. #22958. Thanks @MalikAhed.

- Keep incomplete coverage visible on changed `compare_web_captures` dimensions and report `total_changes` as a lower bound when `reason` is set. #21701. Thanks @PCTEJA.

- Speed up combined filters on retained Playwright traces by starting with the smallest available indexed selection.

- Keep caller cancellation from being lost during a capture delay or replaced by a late Playwright result. #19650. Thanks @ShuaixinHuang01.

- Exclude jobs with no observed runner start from CI queue and execution timing aggregates, while retaining their original timestamps.

- Preserve browser network completions and reported durations when the request start is outside the supported timestamp range.

- Run real browser, runtime, and source-map verification on Linux ARM64 using Google's signed Chrome package.
- Keep header values off in the AgentEnv skill example and explain how to protect credentials before capturing bodies. #19391. Thanks @Selene0623.

- Remove URL credentials from scheme-relative JavaScript endpoints while preserving explicit ports and retaining ambiguous references as unresolved. #19327. Thanks @pedrocormann.

- Redact declared browser-scenario secrets in the URL query spelling browsers report and preserve unrelated recorded evidence. #19727. Thanks @mvanhorn.
- Remove URL usernames and passwords from JavaScript source-map observations while preserving the declared path, port, query, and fragment. #19540. Thanks @pedrocormann.

- Report source-map capture exclusions separately from fetch failures and identify the affected scripts for fetch failures. #23269. Thanks @Ali-Raza-Arain.

- Offer complete Evidence resource links without rescanning records whose escaped upper bound fits the response.

- Follow retained JavaScript application summaries to their full Evidence when tracing, comparing, or matching recorded endpoints.

- Let headless Hex-Rays IDA finish auto-analysis queued by decompilation so later reads can use the same session. #19561. Thanks @sx4im and @HawkAve.

- Resolve inventory summaries to their retained source Evidence in Android, Apple, and Harmony application graphs. #19456. Thanks @Plastic-time.

- Report missing APK version fields as null when reading Apktool 2.9 through 2.11 metadata. #20555. Thanks @mvanhorn.

- Reuse canonical path order to validate duplicate ordinals in artifact inventories.

- Speed up creation detection when captured imports return many IDs and prior reads are available. #19876. Thanks @ShuaixinHuang.

- Show how to read retained JavaScript facts with `inspect_analysis_view` and include a runnable package metadata example in MCP summaries when space permits.

- Open typed analysis views directly from a retained summary ID while preserving exact JSON access to the summary. #19463. Thanks @ambujone.

- Clarify that ESP-IDF NVS entry limits apply to inline rows and that summaries and retained Evidence cover the full decode. #15327.

- Use less memory for leaf paths in artifact inventory and extraction.

- Preserve literal percent escapes in ISO 9660 and Joliet filenames during inventory and extraction. #19325. Thanks @pedrocormann.

- Refuse Linux process capture before loading its native PTY when the Node.js runtime does not report a glibc build and runtime. Doctor and capture share the same host requirement. #7046. Thanks @innotelinc.

- Let Windows setup update a client configuration through a symbolic link when the current user owns both the link and its target. Thanks @twotnguyen and @vincentkoc. #19502

- Recover release proposal notes after transient GitHub errors by checking the recorded file and branch before retrying.

- Refuse user configuration edits when REA cannot preserve the original in a private, regular backup file. #19386. Thanks @PCTEJA.

- Keep file-deadline waits cancellable when another listener stops abort propagation. Dispose abort listeners when the deadline expires. #19473. Thanks @xu91102.

- Keep worker frame and output-close waits cancellable when another listener has stopped propagation on the shared signal. #19443. Thanks @ShuaixinHuang.

- Cancel stalled UEFI LZMA worker frame writes even when another listener stops abort propagation.

- Reuse validated sealed inventories across repeated artifact comparisons and retained path lookups.

- Reuse inventory container readers and the retained root descriptor during release-exposure inspection, preserving selected-file identity and retryable cleanup. #19314. Thanks @xu91102.

- Reuse the validated inventory when building an artifact inspection from the same authenticated Evidence payload.

- Avoid keeping an index of file bodies during Debian package data inventory. #19868. Thanks @ShuaixinHuang01.

- Report unreadable PAX owner IDs as unknown in Debian package inventories, keeping the file and its other metadata. #25664. Thanks @2SinceJuly.

- Preserve UTF-8 user and group names in Debian package reports, including fixed tar headers and PAX overrides. #20079. Thanks @xu91102.

- Share one shutdown attempt during release audits so overlapping cleanup calls see the same outcome and a later call can retry after failure. #19828. Thanks @ShuaixinHuang01.

- Reduce path collision analysis overhead in large artifact inventories.

- Skip case folding where an artifact path has no sibling spellings.

- Preserve build paths from large Go linker argument lists in release-exposure audits. #19805. Thanks @ShuaixinHuang01.

- Skip cancelled APK signature requests at queue handoff so the next live request can use the scan slot. #19461. Thanks @ShuaixinHuang.

- Add reading progress, section links and optional contents to new reading-page scaffolds, with shared print styles. #3258. Thanks @ShreyanshJain105.

- Report which transfer limit refused a JavaScript analysis result so callers can distinguish a fixed ceiling from a budget they can increase. #19388. Thanks @thehobbit85.

- Recover named exports declared by webpack 4 getters in JavaScript module factories. #23271. Thanks @pedrocormann.

- Release oversized read buffers when a file shrinks before the read reaches EOF. #19600. Thanks @ShuaixinHuang01.

- Use less memory when paging large artifact inventories by path glob or artifact kind in inventory order.

- Bound default read_bytes delivery by the agent result budget. Oversized reads return a compact preview and retain every byte for paging; select detail: complete for full inline delivery. #15457. Thanks @theshubh77.

- Avoid unnecessary fragment arrays when reading streamed JSON scalars. #17905.

- Dispatch streamed JSON tokens in decoded batches and assemble selected snapshot members directly, preserving memory admission, cancellation, and end-of-file validation.

- Explain screenshot scope refusals using the document type and caller-approved origins. #16732. Thanks @Abhaii11.

- Preserve large sets of repeated DNS questions and addresses in packet inspection when raw DNS bytes are missing, and report attribution as incomplete. #19787. Thanks @ShuaixinHuang.

- Reuse clean TShark field glossary dumps across pages and retain the warnings from each dump that reports diagnostics. #11342. Thanks @mshzy.

- Avoid extra promises during ZIP descriptor verification and buffered writes.

- Preserve JSON input when a stdin stream reuses its read buffer. #19441. Thanks @ShuaixinHuang.

- Cancel paused streamed JSON reads even when an earlier abort listener stops propagation, while retaining independent read and consumer failures.

- Bound the number of buffers held while reading CLI JSON input in small chunks. #19984. Thanks @Plastic-time.

- Refuse Evidence and snapshot overwrites when the destination changes during staging. #19407. Thanks @PCTEJA.

- **Tar volume labels:** `inspect-artifact` and `extract-artifact` read archives that start with a GNU `tar -V` volume label, stored or in gzip. #24678. Thanks @Plastic-time.
- Report `none` as the source when `rea config --get` has no provider setting value. #14040. Thanks @KrishPatel1905.

- Forward caller cancellation to pending Windows snapshot copies and preserve native error details. #19790. Thanks @ShuaixinHuang.

- Reduce archive member path validation overhead in artifact inspection and extraction.

- Resolve Windows Git executables on PATH before MCP registration, skipping relative search entries and batch launchers. #15129. Thanks @Adolanium.

- Quote the setup command printed by the installer so it works when the install path contains spaces or shell punctuation. #19579. Thanks @Zarl-prog.

- Allow pinned installs from an already-downloaded installer when curl is unavailable. #20185. Thanks @Zarl-prog and @jhuang-tw.

- Use REA's shared filename rule to reject nonportable batch output names before writing results. #25263.

- Run child cleanup only once when setup shutdown calls cleanup again before the first call returns. #19839. Thanks @ShuaixinHuang01.

- Print the manual setup command after a successful installation when automatic setup cannot open a terminal. Thanks @Zarl-prog. #19684

- Classify Electron `protocol.handle` calls for `http` and `https` as interception of built-in schemes. #19329. Thanks @pedrocormann.

- Report TorchScript tensor and storage coverage as partial when the archive contains a constants stream that REA skips. #20281. Thanks @pedrocormann.

- Report Cutter's fixed descriptor discovery cap and confirm when it blocked a command before dispatch. #14234.

- Import the selected slice of universal Mach-O binaries in Ghidra and report file offsets in the original container. #6392. Thanks @cpruijsen.

- Trace arm64 dylib loads using the process platform. When platform metadata is missing and the supported slice rankings disagree, report the load as undetermined. #11839. Thanks @djrk935.

- Resolve Apple dylib dependencies through symlink targets with many path segments. #19827. Thanks @ShuaixinHuang01.

- Reject invalid file ranges before slicing a cached prefix, using the same validation as direct reads. #19431. Thanks @ShuaixinHuang.

- Reuse authenticated content digests when binding replay from a saved analysis snapshot.

- Reuse authenticated Evidence payloads when sealing restored analysis snapshots.

- Report external Objective-C protocol-list bindings with their affected slots and preserve independently decoded local entries.

- Report partial coverage for an EVTX file header that is dirty, fails its checksum, or states chunk numbers or a next record identifier that contradict the records present, and name a full header in limitations. Report checksum-disabled chunks as unchecked. #19759. Thanks @PCTEJA.

- Report partial coverage when an EVTX chunk contains unread bytes before its free-space offset, while keeping the validated events. #19385. Thanks @PCTEJA.

- Format only the reported EVTX record IDs and timestamps while keeping full-log validation and chunk facts.

- Report Bun standalone inventory coverage as unknown when declared module-graph bytes are not referenced by any module, the module table, or `compile_exec_argv`, while keeping referenced modules available. #20354. Thanks @PCTEJA.

- Report UnityFS inventory coverage as unknown when bundle bytes are unaccounted for, while keeping readable members available. #19834. Thanks @PCTEJA.

- Report incomplete UnityFS headers as truncated and include how many bytes the reader has and needs. #20949. Thanks @2SinceJuly.

- Size automatically budgeted Evidence JSON pages before computing their view and Evidence digests.

- Bound native function match and inventory pages by serialized size while preserving row identity, source Evidence and oversized-row continuation. #18633. Thanks @xu91102.

- Reuse the most recent size ranking when it covers a requested page of retained artifact inventory.

- Reuse observations from renamed or relocated copies when repeating a native function match. #20754. Thanks @sx4im and @Entrpi.

- Identify the selected read-byte Evidence and show how to recover when native function matching cannot verify its address space. #21209.

- Identify the side and selected read when native function matching cannot verify its requested address. #21274.

- Reject duplicate or descending GNU property types before deriving ELF hardening facts. #10208. Thanks @wunianze666-netizen.

- Report the absolute file offset and local byte counts for a truncated ELF GNU property header or missing alignment padding. #23245. Thanks @xu91102.

- Report stack protector and Fortify imports correctly on 64-bit s390 and Alpha with eight-byte ELF `DT_HASH` entries. #20451. Thanks @mvanhorn.

- Show how to repair a packaged macOS helper or the selected Swift toolchain when a JavaScript or web script analysis worker cannot start. Preserve the compiler’s diagnostics.

- Skip packaged schema engine setup and validation on fast pull requests that change only test files excluded from the runtime build.

- Report the last observed analysis phase when a JavaScript source reaches its timeout. #7510.

- Stop reporting Node.js timer schedules when a regular expression is passed as the callback. #19812. Thanks @SwintexD.

- Limit JavaScript CLI progress to one source update per second while keeping the newest source visible during stalls. #19374. Thanks @SlappeHaring.

- Avoid queuing literal values while tracing references in wide JavaScript return arrays. #19869. Thanks @ShuaixinHuang.

- Run Apple artifact verification and macOS-gated tests in parallel when runners are available.

- Run native Windows and macOS checks when a pull request changes the corresponding process helpers or their shared launch and ownership code.

- Skip CI cache eviction when GitHub returns an incomplete or inconsistent cache inventory. #19799. Thanks @ShuaixinHuang.
- Run fast CI package builds on Linux ARM64 to reduce runner wait time and separate Knip caches by architecture.
- Build warm package outputs on Linux ARM64 so main can populate the same build caches used by fast CI.


- Collect job timings for up to four workflow attempts at a time while retaining the shared deadline and newest-first report order.

- Reuse sorted endpoint positions when building ELF unwind interval indexes.

- Verify Windows-only modules against Windows results even when other selected modules pass on Linux. Schedule affected Windows tests when the package lane is absent.

- Keep Git diagnostics out of the comparison revision when running `test:changed` with tracing enabled. #19980. Thanks @Plastic-time.

- Preserve uncertainty in PR CI health when a workflow run lists malformed pull-request associations. #21019. Thanks @XiaoBinGan.

- Report more merge conflicts in large PR inventories while preserving ambiguous workflow-run associations. #21672. Thanks @ShuaixinHuang.

- Reduce browser scenario comparison time by selecting applicable normalization rules once per artifact. #20273. Thanks @ShuaixinHuang01.

- Explain how to wrap a bare page inspection before comparing web captures. #23278. Thanks @Ali-Raza-Arain.

- Explain how to deepen a shallow checkout when `test:changed` cannot find a shared commit. Thanks @Zarl-prog. #19691

- Fetch PR mergeability details concurrently within the existing CI health scan limits.

- Log active test modules in fast built-dependent CI shards so interrupted jobs retain progress before the final report. #14685. Thanks @MalikAhed.

- Run fast portable test files on Linux ARM64 and preserve x64-only cases in a Linux x64 shard.

- Include macOS-only test cases in CI when their platform checks use module constants or reverse the comparison. #19851. Thanks @2SinceJuly.

- Run scheduled CI timing and failure reports on Linux ARM64 to reduce waits for an x64 runner.

- Preserve unrelated files when rebuilding conformance fixtures and clear the previous manifest before a rebuild. #19698.

- Bound retained JavaScript fact, group and module pages by serialized size while preserving exact identities, filters, oversized rows and continuation. #18632. Thanks @xu91102.

- Report a NuGet package, Python wheel or VS Code extension that holds a complete ZIP signature but ends inside the fixed record it opens as a truncated header, with the record size as the required byte count. Thanks @Plastic-time. #22067

- Report unexposed heap ranges declared by macOS package directories, symlinks and special entries. #19408. Thanks @PCTEJA.

- Reduce directory graph construction work on large artifact inventories.

- Stop marking directories as executable in Linux and macOS folder inventories. #20558. Thanks @mvanhorn.

- Resolve Node Worker filenames anchored to the source module in JavaScript artifact analysis, and keep bare or working-directory-relative filenames unresolved. #9539. Thanks @pedrocormann.

- Default keyed-archive inspection to 256 objects per page and return the next offset when more objects are available. #19393. Thanks @FrosterDL.

- Read trailing GCC debug symbol groups in Amiga Hunk load files without attributing them to a load hunk. #19470. Thanks @Plastic-time.

- Mark BAML documents with unread bytes after DocumentEnd as partially decoded while retaining their parsed elements, bindings and resource references. #18522. Thanks @xu91102.

- Show the keys of WPF resources stored in `Style.Resources` and template resources when reading BAML. They were missing while the result still said complete. #24600. Thanks @Plastic-time.

- Show WPF event handlers and their owning elements in `inspect_baml`. Binding reports now include the element name, mode, converter and relative source when recorded. #21927. Thanks @dark13b.

- List `StaticResource` and `DynamicResource` references whose key is a `ComponentResourceKey` or another object when reading BAML, and show property values that use a stored static resource. They were missing while the result could still say complete. #24655. Thanks @Plastic-time.

- Report inconsistent Ogg Opus channel maps and header order, and flag XMA2 playback ranges beyond the encoded samples. Thanks @Afloat16. #19623

- Recognize explicitly dispatched Webpack startup entries in split-chunk bootstraps. #19383. Thanks @pedrocormann.

- Encode artifact node and manifest IDs from fixed-order JSON records.

- Preserve task-draft record identity when an `_id` record changes its relationship fields, keeping field changes and generated checks stable across array reordering. #19364. Thanks @Afloat16.

- Recognize equivalent JavaScript template literals and concatenations when resolving Electron file paths. #19326. Thanks @pedrocormann.

- Use registered CLI commands in selector-recovery guidance while preserving MCP tool names, provider context, and explicitly excluded values. #14162.

- Accept spaces or tabs between CLI output selectors while preserving exact field names with leading whitespace. #20489.

- Recognize Termux for Linux process-ownership checks while preserving its PATH-based executable selection. #18577. Thanks @sx4im and @opassoca.

- Report the actual shape of a refused JSON Lines output selection that crosses an array. #20625. Thanks @2SinceJuly.

- Preserve matching dSYM symbols when Ghidra stages a universal Mach-O slice, including big-endian companion headers and larger FAT tables. #10768. Thanks @cainiao1992.

- Assign canonical inventory edge ordinals without copying every edge.

- Preserve the artifact type and classifier selected by Gradle dependencies, including multiple classifiers of the same module. #19054. Thanks @Lew1sWong and @rekcilyssup.

- Deduplicate overlapping writes within one desktop capture so identical bytes share one file and one budget charge. #19825. Thanks @ShuaixinHuang.

- Limit exact desktop state queries to the requested file histories and their SQLite sidecars.

- Use the Microsoft Store Claude Desktop configuration after the app moves its data to Claude-Data. #19237. Thanks @hwangsihu.

- Report successful `rea capabilities` and `rea providers` results with exit code 0 when their status data includes an error report. #19802. Thanks @2SinceJuly.

- Honor the selected CLI output stream for terminal presentation, including agent-only results and formatted errors.

- Advertise `--timings` as an optional CLI global with a default of `false` in command schemas and manifests. #20432. Thanks @mvanhorn.
- Read embedded artifact inventory provenance only when a linked record is unavailable in the supplied sources.

- Load artifact comparison commands only when requested, reducing inventory discovery startup work. #17915.

- List the code objects of a pyc file that has bytes after its top-level marshal object, and report those bytes as partial coverage. CPython's import loader ignores them. #23191. Thanks @Plastic-time.

- Defer ISO descriptor and FAT slice state in artifact classification.

- Reduce relationship encoding work when comparing artifact inventories, preserving producer facts and change ordering.

- Reduce temporary data for containment relationships during artifact comparison.

- Explain which endpoint forms each browser and Node.js Inspector tool accepts when validation refuses an endpoint. #19397. Thanks @FrosterDL.

- Bound ELF unwind section and CIE lookups to the returned page.

- Exclude shadowed browser network calls from web bundle endpoint candidates. Keep receiverless `navigator.sendBeacon` calls as unverified candidates. #19871. Thanks @ShuaixinHuang.

- Remove URL credentials from web bundle chunk-edge specifiers while preserving relative paths that contain `@`. #20590. Thanks @pedrocormann.

- Cancel CDP discovery and its HTTP request when another listener stops the abort event. #19656. Thanks @ShuaixinHuang.

- Cancel source-map requests when a fetch host stops the abort event, and release responses that arrive after cancellation. #19918. Thanks @ShuaixinHuang01.

- Read GNU tar incremental backups (`tar -g`) of the current folder instead of refusing them, and list their folders as directories. Coverage of an incremental backup in GNU or POSIX format is now `unknown`, because the names each folder held are not reported. #25086. Thanks @Plastic-time.

- Accept loopback browser socket URLs in Electron target listing and page inspection. Redact socket identifiers and report incomplete transport cleanup when a listing is cancelled. #19909. Thanks @Ali-Raza-Arain.

- Keep unrelated Chrome and Electron workers from making worker coverage unavailable. #23267. Thanks @Ali-Raza-Arain.
- Reuse encoded property names when sizing retained Evidence for authentication.

- Accept a loopback browser socket when attaching a browser scenario and redact its identifier in recorded Evidence. #19945. Thanks @Ali-Raza-Arain.

- Keep shared browser connections usable after screenshots and observations by skipping cleanup commands for domains the session never tried to enable. #18956.

- Run website checks on Linux ARM64 to reduce waits for x64 runners.

- Classify JavaScript parent result-budget refusals as observed exhaustion so callers can distinguish them from adjustable budgets. #19412. Thanks @sx4im.

- Avoid validating and hashing freshly created file-window Evidence twice.

- Explain hidden-window throttling limits in passive browser observations and use a foreground control before drawing timing conclusions. #3124. Thanks @lumatic2.

- Preserve caller cancellation in the CDP execution window when another listener stops the abort event. #19659. Thanks @ShuaixinHuang.

- Keep update notices in ordinary full-output envelopes on terminals while preserving explicitly selected results.

- Require npm to report the running copy’s global package directory before `rea update` installs anything. Update a known custom-prefix installation by selecting that prefix explicitly. #5061. Thanks @xeropresence.

- Release update progress listeners when an output write throws, preserving the original error. #19836. Thanks @ShuaixinHuang.

- Prepare portable PowerShell launcher arguments without a cmdlet pipeline and identify when argument preparation finishes in the launcher trace. #18778.

- Show the new REA executable path when the installer finds that bare `rea` is missing from PATH or points to an earlier installation. #7473. Thanks @DeryFerd.

- Keep Cursor Marketplace analysis commands pinned through release updates, while setup retains the latest release channel. #17050. Thanks @DeryFerd.

- Reduce encoding work when assigning artifact occurrence and edge IDs.

- Preserve Unicode spaces at the edges of Markdown headings and paragraphs in CLI reports. #19939. Thanks @Plastic-time.

- Preserve leading and trailing form feeds in CLI Markdown output so distinct keys and values stay distinguishable. #20630. Thanks @2SinceJuly.

- Keep Markdown tables compact when records contain long values or have few fields in common, while preserving the displayed values. #19318. Thanks @ArianFouladfar.

- Preserve exact decimal values for large integers in nested Markdown cells and mixed arrays. #20076. Thanks @ShuaixinHuang.

- Render nested Markdown sections without exhausting the formatter's call stack, preserving heading order and paths. #20040. Thanks @ShuaixinHuang.

- Avoid repeated XML run lookups when drafting desktop text checks. #19934. Thanks @ShuaixinHuang01.

- Read and authenticate one Evidence file when both artifact comparison inputs select records from it.

- Reuse CLI summaries for retained Evidence and avoid hashing records that exceed cache capacity. #17898.

- Report Kuna output overflows with the fixed capture ceiling while keeping project-export recovery available. #14234.

- Show when Kuna still owns a command whose stop it could not confirm. `binary_session` now reports these pending stops before you close the target. #8370.

- Preserve Kuna run-slot cancellation during suppressed abort delivery and synchronous handoff, without changing queue order or capacity. #19465.

- Reuse the session ledger's operation index for filtered Evidence summaries and record pages.

- Suggest an available provider when the selected provider cannot perform an operation. Recovery preserves explicit raw-load choices and uses each adapter's command names. #17439. Thanks @2SinceJuly.

- Keep IDA requests responsive to cancellation while REA waits for a reply or reads a diagnostic. #19772. Thanks @ShuaixinHuang01.

- Explain how to recover when a headless IDA supervisor rejects decompile pagination while retaining its original diagnostic. #8094. Thanks @orangehaired.

- Retry truncated string search pages from the headless IDA database supervisor at the same cursor with fewer results. If retries run out, keep completed pages available as partial Evidence. #13287.

- Use one operating-system check for doctor and Hopper guidance, and stop recommending Windows x64 analysis tools on incompatible hosts.

- Report the regex worker's limits in Hopper and Kuna search results only when the request uses regex mode.

- Limit unauthenticated Hopper bridge requests and release rejected connections so the owner can connect. #19333. Thanks @RafuCyberSec.

- Scan trailing TAR and gzip padding faster while preserving exact nonzero byte counts and offsets.

- Point invalid config edits back to the `rea config` command and identify settings requested for both saving and removal. #19452. Thanks @Plastic-time.

- Bound desktop application pages by serialized size while retaining oversized selected rows, IDs, filters and continuation. #18565. Thanks @ShuaixinHuang.

- Report a temporary busy-file refusal as retryable when reading an analysis target or inspecting its resources. #3468.

- Advertise the Frida remote address character filter in tool input schemas. Thanks @saimmehmood.

- Limit setup’s optional analysis-tool suggestions to compatible hosts and offer Hopper only where setup can install it.

- Stop CI reports from repeating GitHub API requests after a rate-limit response. Retain collected observations and record incomplete lookups.

- Diagnose missing or unreadable Hopper Python settings and framework candidates on macOS when the REA bridge cannot start. #13167. Thanks @Diego-9612.

- Settle cancelled Hopper requests even when another listener stops abort propagation, while preserving the bridge request order. #19468. Thanks @ShuaixinHuang01.

- Honor elapsed Hopper request deadlines before reporting progress or cancellation, even when the timer callback is delayed. #340.

- Run the Hopper deadline verifier in the manual macOS workflow. It reports whether a timed-out request was observed and whether the same bridge recovered. #340.

- Keep queued Hopper requests in order when bridge writes fail synchronously. Thanks @ShuaixinHuang. #19667

- Warn in doctor when a Claude Desktop registration may block Hopper automation on macOS. #11685. Thanks @Diego-9612.

- Report unsupported Ghidra hosts before suggesting installation when Ghidra is absent. Keep explicit path errors actionable.

- Check that the Windows native self-test can write inside its private runtime directory before reporting native controls ready. #5225.

- Direct Windows Ghidra users who select an ELF executable or shared library to the WSL2 and Linux recovery instructions. Thanks @Tapraj-Pathak.

- Keep Android library archives (`.aar`) with a manifest and no root DEX entry in ZIP inventory. A root DEX entry still selects the Android tools.

- Use the sorted class index for small exact top-class filters in Android reference views.

- Keep the default Android class-search page size out of MCP Evidence unless the caller sets it. An explicit limit of 256 stays visible, matching the CLI.

- Add an optional arm64 CLI and MCP check for Android analysis on Linux and macOS and built-in APK inspection on Windows 11.

- Reuse PE icon candidate indexes across icon group entries.

- Check the real Android metadata bridge with native Node.js and Java on Linux and Windows x64 and arm64, and on Apple silicon.

- Declare a local-only build cache for on-demand Android verification so its CI audit passes. #19720.

- Report DSA and encrypted PKCS#8 PEM private-key markers in release-exposure audits, preserving the file and line without including the matched text. #19726. Thanks @mvanhorn.
- Normalize Nintendo 64 ROM byte order with native swaps and reuse each owned reader buffer.

- Keep JADX Java launches from leaving JVM performance data in REA's runtime temporary directory. #3772. Thanks @FabioLima77.

- Report observed Ghidra startup time in timeout diagnostics, before finalization and cleanup. #6142. Thanks @KaronLabs.

- Deliver Ghidra request and read-ahead cancellation even when another listener stops abort propagation. #19471. Thanks @ShuaixinHuang.

- Bound IL2CPP metadata pages by their serialized size while preserving oversized selected literals and their continuation. #18567. Thanks @ShuaixinHuang.

- Bound ranking and distinct value counting in managed feature summaries.

- Report generic custom attribute type names in managed assembly inspection. #23276. Thanks @pedrocormann.

- Report enums and their argument sites when a managed assembly defines its own `System.Enum`. #19415. Thanks @pedrocormann.

- Read fewer bytes to detect ZIP64 metadata in ZIP archives with short comments.

- Preserve complete tar members when data follows a gzip stream, and report the trailing bytes separately. #19024. Thanks @RickyYii.

- Skip tar detection for gzip members that set reserved header flags. #20562. Thanks @shengzhaowei.

- Preserve plain and gzip tar positions when a read or skip is cancelled. #19661. Thanks @ShuaixinHuang.

- Report zero parameters and zero parameter bytes when a CUBIN kernel’s metadata contains no argument records. #23274. Thanks @pedrocormann.

- Keep oversized retained GraphQL rows accessible with stable IDs and page continuation. #18608. Thanks @ShuaixinHuang.

- Show the same command help, including all global options, after a terminal validation error. #19454. Thanks @Plastic-time.

- Keep changes to the static check reporter and its duplicate-report path helper on portable CI, without starting native qualification jobs. Thanks @Plastic-time.

- Describe the browser target origin filter as applying to HTTP(S) pages when the same result also lists allowed local files. #20359.

- Keep Electron IPC wrapper traces when Webpack exports the wrapper through a proven export getter. #9546. Thanks @pedrocormann.

- Recognize Electron window classes and IPC aliases read from Webpack externals during JavaScript analysis. #20591. Thanks @pedrocormann.

- Recover Electron IPC channels from bound methods, including prebound arguments and registrations reached through guard wrappers. #7268. Thanks @patrunks.

- Bound retained BEAM table pages by their serialized size while keeping oversized selected rows, source indices and continuation. #18564. Thanks @ShuaixinHuang.

- Include callers that reach a Ghidra function through thunks such as ELF PLT entries, and report the thunk's target when traversing callees. #4891. Thanks @robotaro.

- Page retained Playwright trace events during projection while preserving cached selectors, complete oversized events and continuation. #18610. Thanks @ShuaixinHuang01.

- Preserve ELF library lookup order when a desktop application has a large RPATH list. #19783. Thanks @ShuaixinHuang.

- Reuse the committed Evidence bundle for the first export after importing Unknown history.

- Verify that desktop seed archive entries can be scanned before exporting a bundle with declared secrets. #15242. Thanks @Adolanium.

- Let the Termux Android check verify Java 8 and 21 method bytes and symbolic references through the compiled CLI and stdio MCP without loading target classes.

- Let the Termux browser emulator finish package upgrades without prompts and accept Android Node.js versions supported by REA.

- Count overlapping desktop checkpoint paths once and honor cancellation during file-only checkpoints. #19814. Thanks @ShuaixinHuang.

- Avoid hashing temporary occurrence keys and retain only referenced parent IDs during artifact inventory.

- Reduce repeated selected-path scans when reporting changed files at a desktop checkpoint. #19933. Thanks @ShuaixinHuang.

- Explain how to recover in `rea mcp doctor` when one tool cannot fit on a page or the tool list takes too many pages.

- Keep checkpoint progress ranking bounded to the ten displayed changes while counting every other changed file.

- Finish desktop checkpoint comparisons for uncovered relative paths and report their changes as unconfirmed. #19853. Thanks @ShuaixinHuang01.

- Skip native executable checks for nonmatching Mega Drive and Qualcomm MBN candidates, and reject unsupported MBN versions before decoding the header.

- Index coverage gaps once for retained SQLite database and sidecar lookups across desktop checkpoints. Preserve explicit observations recorded during incomplete walks. #19887. Thanks @ShuaixinHuang.

- Keep oversized decoded Android strings available through retained pages, including the final selected string, with accurate byte-limit and continuation facts. #18609. Thanks @ShuaixinHuang01.

- Check complete Android reference Evidence through the CLI and MCP when the default result budget would return a summary.

- Resolve TypeScript ambient namespace and global declarations, and preserve writes through qualified import aliases in JavaScript application analysis. #19012. Thanks @rekcilyssup.

- Bound model-artifact pages by their serialized size while preserving every selected row, including isolated oversized rows and subsequent pages. #18523. Thanks @xu91102.

- Preserve readable safetensors metadata and tensor declarations when storage validation fails. The error still identifies the first storage failure and leaves the declarations unverified. #25505. Thanks @ShuaixinHuang.

- Report available and required bytes when recognized safetensors headers or declared tensor data end early. #21055. Thanks @2SinceJuly.

- Compare artifact occurrences by merging their ordered logical paths.

- Report missing Linux, macOS and Windows process helpers in MCP session status for JavaScript analysis and terminal capture. Windows checks for the worker's required native controls and reuses the native inspection between status calls. Saved comparisons and built-in readers remain usable.

- Check the native terminal module without opening a shell during MCP discovery. Give the same repair advice when a live terminal capture cannot load the module.

- Point JavaScript recovery refusals on unsupported hosts to the manual workflow for analyzing recovered modules. #11750. Thanks @ID-VerNe.

- Bound retained Interface Builder pages by serialized size while preserving document filters, decoder truncation, oversized rows and continuation. #18601. Thanks @ShuaixinHuang01.

- Preserve distinct binary integers in Interface Builder attributes, including values referenced through a UID. #20205.

- Retry a silent Interface Builder fixture compiler exit once within the existing compile budget.

- Read long Objective-C metadata strings through Mach-O file mappings. Preserve independent records when a string exceeds the decode budget. #16356. Thanks @Lew1sWong. Split long property attributes in one pass, count the names that coverage reasons copy before joining them, and read each failed string once. #20006.

- Reuse validated inventory page metadata when assembling fragmented Evidence.

- Skip cross-page merging when assembling one artifact inventory page.

- Use PE and ELF export Evidence to verify managed native declaration names and report incomplete inventory coverage. #15422. Thanks @Jackzigen.

- Keep P/Invoke module identity unresolved when the observed path has no filename, even when the Evidence has a display name. #20072.

- Bound retained Python code-object pages by serialized size while preserving oversized rows, selected fields, source indices and continuation. #18599. Thanks @ShuaixinHuang.

- Preserve wireless ADB serials that contain spaces when listing and selecting devices. #19334. Thanks @dagnarf.

- Parse long generated output filters, including key paths after an array selector. #19781. Thanks @ShuaixinHuang.

- Preserve tensor names and JSON pointers in Python 2 OrderedDict model checkpoints while retaining key identity and bounded inspection. #18637. Thanks @Plastic-time.

- Speed up source-map position lookups in JavaScript scripts with many lines.

- Identify ciphertext file ranges in Mach-O analysis results and report virtual addresses only when the provider mapping is established. #15175. Thanks @lennartorlando.

- Bound native load-image pages by their serialized size while retaining oversized observations, selected fields and source-order continuation. #18566. Thanks @ShuaixinHuang01.

- Identify network endpoints called through proven Electron `net.fetch` and `net.request` methods, preserving uncertainty for unproven receivers. #9534. Thanks @pedrocormann.

- Bound UF2 numbering diagnostics while preserving every group, count and payload. #17914. Thanks @Afloat16.

- Report oversized JavaScript package wildcard substitutions as unavailable before allocation, preserving the selected target and source evidence. #18589.

- Decode TAR names and PAX metadata directly from their existing byte spans.

- Reuse parsed numeric PAX overrides while indexing tar members.

- Update ws to patched 8.23.2 and refresh Knip and development minimatch dependencies. #16907.

- Update Release Please's CSS selector parser to a version that fixes [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4).

- Preserve explicitly filtered CLI results and complete error details on terminal destinations. #18586. Thanks @ShuaixinHuang.

- Report invalid `rea mcp add` options before checking whether Amp supports the requested scope. #19453. Thanks @Plastic-time.

- Show the selected tool families when a scoped MCP connection starts and explain how to enable another workflow. #23228. Thanks @2SinceJuly.

- Report the enforced control and effective value when MCP stdio input or result delivery exceeds a budget. #19293. Thanks @RanaZaid26194.

- Report accurate omitted-item counts for unusable and fractional output limits. #20529. Thanks @shengzhaowei.

- Share MCP server cleanup across protocol and runtime shutdown, and retain failed cleanup for retry. #19824. Thanks @ShuaixinHuang01.

- Report invalid versions in Debian package relationships and retain readable alternatives. #25701. Thanks @ShuaixinHuang.

- Keep Debian package reports readable when a version epoch is invalid and flag the affected field. #19317. Thanks @ArianFouladfar.

- Report invalid UTF-8 in Debian package control files and retain metadata from readable sibling files. #20624. Thanks @2SinceJuly.

- Identify incomplete gzip and Zstandard streams inside Debian packages as truncated and retain the observed package members. #20947. Thanks @2SinceJuly.

- Report case mismatches for VSIX entry points selected by a nested `package.json`. #20641. Thanks @2SinceJuly.
- Report duplicate JSON keys in VSIX extension and entry-point directory manifests, with the manifest path and UTF-16 offset. #25618. Thanks @ShuaixinHuang.
- Report conflicting VSIX manifest properties while keeping the first nonempty value for comparison with `package.json`. #25715. Thanks @ShuaixinHuang.
- Preserve trailing slashes when resolving VSIX web entry points and keep lookups within the extension directory. #25645. Thanks @2SinceJuly.

- Count a single VS Code extension configuration or keybinding as one contribution in VSIX reports. #20750. Thanks @Anurag-5ingh.

- Reuse verified suffixes in ELF section-name strings.

- Bound retained ELF dependency pages by serialized size while preserving filters, source indices, oversized rows and continuation. #18553. Thanks @ShuaixinHuang01.

- Report ELF unwind ranges for AArch64 binaries with the tagged-frame CIE augmentation. #20588. Thanks @pedrocormann.

- Preserve provider-reported pseudocode language and representation in bulk decompile exports, and resume matching files written by older versions. #19365. Thanks @imawais004.

- Keep provider metadata on comment lines in decompiled function files and bound header formatting while preserving pseudocode bytes. #10360. Thanks @qiyuhuating.

- Improve Bengali website translations while preserving current source messages, links, commands and Evidence placeholders. #2142. Thanks @SahinurDEV.

- Try the next browser language preference when a website edition is unavailable in the requested script. #19645. Thanks @Zarl-prog.

- Return focus to the language picker after keyboard dismissal of the website language suggestion. #20697. Thanks @Zarl-prog.

- Preserve inline words and explicit line breaks when indexing website guide headings. #20872. Thanks @ShuaixinHuang.

- Save the parent Evidence when a source-location page exceeds its CLI byte limit so the page can be retried from the bundle. #20764. Thanks @2SinceJuly.

- Preserve `Vary: Accept` on conditional HTML responses for pages with a Markdown sidecar. #19676. Thanks @Zarl-prog.

- Preserve code blocks containing backticks in full-page website Markdown. #20871. Thanks @ShuaixinHuang.

- Preserve combining marks when checking website links to GitHub-style Markdown headings. #19687. Thanks @Zarl-prog.

- Keep original website references and their source pages when auditing scheme-relative URLs. #20873. Thanks @ShuaixinHuang.

- Attribute Objective-C methods to the class object that owns their method list, including when multiple classes share a runtime name. #18652. Thanks @lennartorlando.

- Let npm retry registry connection timeouts during packaged update verification while preserving failures from the verifier itself.

- Report unsupported localhost UNC package paths with hostname or local-drive recovery. #2136. Thanks @Zhong-fan.

- Update the optional Frida binding to 17.31.1 with a newer Go runtime. #19002. Thanks @Zhong-fan.

- Preserve caller arguments when reading desktop entry Exec fields, place the seed document inside the recorded file argument, and refuse unknown codes or standalone codes embedded inside an argument. #19858. Thanks @SwintexD.

- Cancel desktop build checks promptly while the agentenv helper is still starting. #19782. Thanks @ShuaixinHuang01.

- Wait for active desktop build work before shutdown and finish cleaning up other helpers when one stop fails. #19819. Thanks @ShuaixinHuang01.

- Keep distinct withheld files under separate settings and secret handles when shortened names collide. #19847. Thanks @ShuaixinHuang01.

- Skip auditd header decoding for files without an audit record prefix.

- Report the build computer’s Linux command argument limits as typed fixed allowances with recovery guidance. #15258. Thanks @Shelden-Hao.

- Retain managed data when a cache-location lookup fails without an error code. #17897.

- Launch caller-selected ordinary UNC executable paths through the Windows process owner while preserving explicit path and Job Object handling. #2136. Thanks @Zhong-fan.

- Run fast CI source tests on Linux ARM64 to reduce wait time for x64 runners.

- Add a manual Linux arm64 run of the Ghidra bridge checks with a native decompiler and real CLI and MCP analysis.

- Run hosted Ghidra verification when its client or shared runtime-root cleanup changes. #740.

- Accept registered Ghidra analyzer names containing parentheses in `REA_GHIDRA_DISABLED_ANALYZERS`. #16074. Thanks @dennev.

- Report the fixed 8 MiB JSON stdin ceiling and show how to pass a larger request as a file. #14234.

- Report live terminal capture as unavailable outside Linux and macOS, including when a custom MCP policy enables capture. Saved captures remain comparable.

- Preserve Windows portable raw stdin and MCP bytes without retaining reads in the calling PowerShell session, and keep verifier child processes under their command owner. #2136. Thanks @Zhong-fan.

- Update the pinned Node and Go setup actions used by CI while retaining verification and cache settings. #16908.

- Run the automatic release proposal job on Linux ARM64 to reduce runner wait time.

- Skip automatic release proposals on pushes to forks. #19313. Thanks @Maxx444.

- Reuse authenticated Unknown histories when importing an Evidence bundle into an empty session.

- Report WOW64 modules using their mapped backing-file paths instead of redirected System32 aliases, preserving distinct module identities, directory classification under drive aliases, and explicit unknown paths. #18622. Thanks @Plastic-time.

- Index collection templates once per state document when validating environment entities. #20052 Thanks @Plastic-time.
- Save the Kuna executable path with `rea config --set REA_KUNA_COMMAND=/absolute/path/to/kuna`. An environment value still takes precedence. #19151. Thanks @SlappeHaring.

- Report partial Debian package coverage when non-zero bytes follow the control or data tar end marker, and preserve that limitation if a later member fails to parse. #19322. Thanks @PCTEJA.

- Report invalid numeric padding in Unix ar member sizes, including Debian packages. Leave optional numeric fields with invalid padding unknown. #20084. Thanks @xu91102.

- Read TAR dialect signatures and checksums directly from header bytes.

- Batch nearby header reads when inventorying uncompressed tar archives and keep large payload skips positional. #19585.

- Report a per-file tar extension with no following member as malformed in tar and Debian inventories, preserving entries already read. #18373. Thanks @Kazumi565.

- Honor cancellation during provider startup and polling even when another abort listener stops event propagation. #19598. Thanks @ShuaixinHuang.

- Stop process-ownership inspection backoff when the caller cancels, even when another listener stops the abort event. #19649. Thanks @ShuaixinHuang.

- Verify retained CLI Evidence before reusing it or refreshing its age. Report a digest mismatch and keep the rerun instructions available. #19323. Thanks @PCTEJA.

- Honor cancellation of pending provider requests when another listener stops abort propagation. #19602. Thanks @ShuaixinHuang.

- Keep later work and drain behind the active task when a queued reservation is cancelled. #19663. Thanks @ShuaixinHuang.

- Speed up budgeted Evidence JSON paging by sizing Unicode characters within their serialized chunks.

- Stream canonical Evidence bundle hashes during comparisons while preserving existing digests and Unicode handling. #18374. Thanks @Kazumi565.

- Wake idle file reads when another listener stops propagation on the shared cancellation signal. #19601. Thanks @ShuaixinHuang01.

- Build Windows x64 native controls on Ubuntu 26.04 ARM64 with a MinGW toolchain that supports PE delay imports.

- Keep JavaScript member-mutation analysis working when a stored value has many possible sources. #20033. Thanks @ShuaixinHuang01.

- Report conflicting main closure and prototype upvalue counts in Lua 5.3 and 5.4 bytecode while preserving both counts and the code regions. #25649. Thanks @2SinceJuly.

- Attribute UniFFI metadata to the crate named by its scaffolding, while preserving namespace-scoped metadata from older libraries. #19760. Thanks @mvanhorn.

- Preserve string-form `runtimeTarget` declarations from .NET dependency manifests in desktop inventories. #25685. Thanks @2SinceJuly.

- Reuse numbered attribute checks within each desktop draft sibling pairing to speed up large lists of renamed rows. #20445. Thanks @2SinceJuly.

- Stop validating and counting PE imports when MCP cancels a summary. The original report remains available. #1065.

- List modules in PyInstaller archives built with Python 3.15 using bytecode magic 3666. #20440.
- Stop validating retained Debian package summaries when MCP cancels the request. #1065.

- Pull the Ubuntu and Debian recorded-crash CI job images from Google's Docker Hub mirror. #20422.
- Report truncated payloads and trailing bytes in DDS textures using DXGI A4B4G4R4_UNORM. Thanks @mvanhorn.

- Report invalid granule positions on unfinished Ogg OpusTags pages while preserving the vendor and audio data. Thanks @mvanhorn.

- Run real Chrome source-map verification when the browser endpoint discovery used to start its fixture changes. #740.

- Read binary property lists with the `bplist01` header that CoreFoundation accepts, so such an Info.plist decodes as binary instead of failing as XML. Thanks @mvanhorn.

- Stop validating and counting retained PE resources when MCP cancels a summary. The original report remains available. #1065.

- Count the printed output, including the `--full-output` envelope, when `--token-count` reports an argument error. Thanks @mvanhorn.

- Report a zero-length cpio pathname declaration in macOS installer Payload or Scripts as malformed, preserving entries already read. #25690. Thanks @2SinceJuly.

- Treat an Android boot image AVB footer with a major version newer than 1 as unparsed, as libavb does, instead of reporting its offsets and complete coverage. Thanks @mvanhorn.

- Run real Android CLI and MCP verification when the host-platform code used by its verifiers changes. #740.

- Count the zero mip padding before ASTC SFLOAT (HDR) KTX2 levels, Vulkan formats `1000066000` through `1000066013`, as 16-byte block alignment instead of unexplained bytes that left coverage `unknown`, matching ASTC UNORM and sRGB levels. Thanks @mvanhorn.
- Include record cursors only on the paginated record table when exporting an asset catalog as CSV or TSV. #25688. Thanks @ShuaixinHuang.

- Keep `yr` help suggestions and their `N -` / `N +` patch lines inside the warning or error they belong to, instead of reporting them as separate unrecognized stderr lines. Thanks @mvanhorn.

- Draft a check that requires a cleared JSON array to remain present and empty, including arrays in JSON files inside ZIP archives. #25683. Thanks @ShuaixinHuang.

- Skip directories when selecting the Python interpreter for `REA_AGENT_ENV_COMMAND`, requiring an executable regular file after following symlinks. Thanks @mvanhorn.
- Stop measuring heap requirements when an MCP Evidence bundle import is cancelled. #1065.

- Retain SVG XLink destinations in browser DOM snapshots when XML namespaces begin below an unprefixed root element. Thanks @mvanhorn.

- Check a NuGet package's declared license file against its ZIP inventory, including root-relative declarations and percent-encoded member names. #25632. Thanks @ShuaixinHuang.

- Report a browser response's Content-Length when the same value is sent more than once, and keep it unknown when the repeated values differ. Thanks @mvanhorn.
- Read a pickle whose STOP runs with a MARK still open, as Python and `torch.load` do, returning the value above the mark instead of reporting the checkpoint as malformed and hiding its callables. Thanks @mvanhorn.

- Mark romfs inventory coverage unknown when a file header sets a field that its entry type reserves, while keeping its entries readable. #25660. Thanks @XiaoBinGan.

- Roll back shared HTML changes if page replacement fails, and report interrupted cleanup with its recovery path. #22256. Thanks @ShuaixinHuang.

- Stop projecting Gradle dependency rows when an MCP request is cancelled. The verified file identity remains available. #1065.

- Report unresolved properties in every part of a Gradle rich version constraint while keeping the displayed dependency version. #25633. Thanks @ShuaixinHuang.

- Infer a P/Invoke match for 32-bit x86 PE exports decorated as `_Name@N` with any argument size, for `stdcall` and default (`winapi`) imports. When several decorated names match, `verify_managed_native_boundaries` says so. Thanks @mvanhorn.

- Run real Go CLI and MCP verification when the shared binary-container reader or address mapping changes. #740.

- Record observed, inferred and unknown facts in the guide and pull request instead of code comments in the artifact format contributor skill, so following the skill no longer fails the comment check. #20766. Thanks @aryatafvizi.

## 7.1.0 (2026-12-09)

### Highlights

- Large results fit what the agent can read. PE imports and resources and Debian package inventories return a summary when the complete result is too large, and many more views page within their byte budget. An over-budget summary and its delivery facts arrive together in both the structured result and the text, so the agent sees them whichever one its client forwards.
- Failures tell the agent what to do next. Each error has one `retry_class`, codes follow the actual cause, and limit refusals state how much the request needs.
- Analyze raw firmware further. Rank likely CPUs, byte orders, and load addresses for an unknown blob. Find memory-mapped I/O accesses across nine instruction sets and classify privileged hardware instructions. Read more vector tables, MCUboot images, and ESP32 images.
- Look inside .NET applications: embedded resources, WPF BAML documents, protobuf schemas compiled into the assembly, and enums and GUID literals.
- Search analyzed instructions in Ghidra and tune its analyzer options. Identify Nim, Zig, Haskell, OCaml, and D builds, and recover UniFFI interfaces from Rust libraries. On Windows, observe an app's UI and sample a running process without changing it.
- Inspect more formats offline, including Unix `ar` archives, Flash SWF files, Android super images, Windows event logs, PyTorch checkpoints (without unpickling), Game Boy and PlayStation executables, and MetaTrader programs.
- Setup is easier to follow. It explains its changes in plain words, preselects the agents it finds, names the next step, and suggests the analysis tool to add when none is ready. `npx rea-agents@latest setup` repairs a registration after npm clears its npx cache.

### Changes

- Set Ghidra analyzer sub-options with `REA_GHIDRA_ANALYZER_OPTIONS`, a JSON object keyed by analyzer and option name. Every value is checked against the options Ghidra registered for the program before any is set. #18432 #18239. Thanks @gensokyo-dev, @N0zoM1z0.
- Search analyzed instructions by mnemonic, operand text, or immediate value with `search_instructions`, scoped to a procedure or address range. Ghidra instruction references now name the Cortex-M memory-mapped region they point into. #17094 #17386. Thanks @GeneralTony007, @hakarrr, @mvanhorn.
- Identify Nim, Zig, Haskell (GHC), OCaml, and D toolchains in ELF, PE, and Mach-O images, including stripped ones, with `identify_native_toolchain`. Recover UniFFI objects, functions, and callback interfaces from a library's exports with `inspect_uniffi_library`, without calling them. #16252 #17215. Thanks @gensokyo-dev, @N0zoM1z0, @thehobbit85.
- On Windows, `observe_native_ui` reads an app's UI Automation tree and captures windows with PrintWindow, and the read-only `sample_windows_process` reports memory, CPU, thread, handle, and module changes of a running process over time. #17457 #17483. Thanks @gensokyo-dev, @N0zoM1z0.
- Rank CPU, byte-order, and load-base candidates for a raw firmware blob with `inspect_firmware_architecture_candidates`. Classify system-register, CSR, and port-I/O instructions in a function with `inspect_procedure_hardware_instructions`. #14419 #4245 #14422. Thanks @coygeek, @gensokyo-dev, @liziye627-design.
- Find memory-mapped I/O accesses with `inspect_firmware_mmio`, which decodes ARM and Xtensa literal-pool loads and RISC-V, MIPS32, PowerPC, and ARM64 split-immediate addresses with one architecture vocabulary. Decode ARM A/R, Atmel AVR, and Motorola 68000 vector tables. #14447 #15413 #16337 #15404. Thanks @gensokyo-dev, @liziye627-design, @N0zoM1z0.
- Inspect and extract MCUboot images and ESP32-family app and bootloader images, including signature blocks, which are reported but not verified. ESP8266 images are read when you name the chip. #15414 #16662. Thanks @Entrpi, @gensokyo-dev, @liziye627-design.
- Inventory and extract .NET resource sets and resources embedded in assemblies, read WPF BAML with `inspect_baml`, recover protobuf descriptors from generated classes with `recover_protobuf_descriptors`, and list enums, enum arguments, and GUID literals with `inventory_managed_features`. Desktop inspection suggests these readers when it finds their inputs. #17072 #17105 #17167 #17287 #17366 #17338. Thanks @gensokyo-dev, @N0zoM1z0.
- Inventory standalone Unix `ar` archives and extract their stored members. Inventory Android super image metadata, inspect SWF files and extract their embedded binary data, and stream ISO 9660 files whose extents are separated. #15224 #15248 #14928 #15264 #15190. Thanks @gensokyo-dev, @m4r1glen, @N0zoM1z0, @ShuaixinHuang, @vincentkoc.
- Inspect Game Boy, Game Boy Color, and GBA ROM headers, PlayStation PS-X EXE headers, and MetaTrader EX4 and EX5 program headers and resources. Inventory precompiled Lua 5.1 to 5.4 chunks with one member per function prototype. #16249 #16251 #16501 #18416. Thanks @bot, @GeneralTony007, @hakarrr, @thehobbit85.
- Inspect PyTorch checkpoints and pickle streams with `inspect_model_artifact` without unpickling. Every imported callable is listed with its offset. #16257. Thanks @thehobbit85.
- Inventory Windows event log (EVTX) records offline with `inspect_evtx_archive`, and page past the first 20,000 records with `offset`. #9186 #15636 #15612. Thanks @2SinceJuly, @Plastic-time.
- Resolve same-document OpenAPI path item references. Page retained procedure aliases. #15966 #9325. Thanks @chessing234, @gensokyo-dev, @ShuaixinHuang, @vincentkoc.
- Register REA with Mistral Vibe CLI; Mistral Vibe 3.2.0 on Linux loaded the registration and listed REA's tools. Save `REA_WABT_BIN_DIRECTORY` with `rea config --set`, and build from source on FreeBSD without Turborepo. MCP `tools/list` entries name each tool's family in `_meta`. #15278 #13136 #15727 #15658 #15247 #13139 #7154 #6870. Thanks @2SinceJuly, @definitelynotchirag, @gensokyo-dev, @kirkchinese, @N0zoM1z0, @SomSamantray, @vincentkoc, @youheng-alan-liu.
- Retained Evidence is reused rather than rebuilt: duplicate imports share snapshots, exact selections use ledger lookups, oversized JSON pages resume across requests, and one pass measures and serializes retained results. #15186 #15189 #15193 #15219 #15221 #15210 #15749 #15752 #15747 #16933 #16844. Thanks @CassieFox23, @ShuaixinHuang, @vincentkoc.
- JavaScript fact views count, sort, and stream matches with less memory and reuse the sealed result. CLI and offline sessions load fewer modules at startup, and the shared `detail` description is shorter in every schema. #15261 #15265 #15267 #16864 #15194 #15268 #15209 #16823. Thanks @CassieFox23, @ShuaixinHuang, @thehobbit85, @vincentkoc.
- Faster readers for asset catalogs, systemd journals, audit logs, N64 ROMs, PNG comparisons, source maps, tar PAX headers, small ZIP members, Go build info, and Markdown tables. #14032 #15835 #15184 #15179 #11818 #15215 #15748 #18055 #15753 #15445 #16326. Thanks @Afloat16, @ShuaixinHuang, @vincentkoc, @xu91102.

### Fixes

- More views page within their byte budget instead of overrunning it: GPU and PTX, pcap, qlog, Playwright traces, captures, GraphQL, protobuf, devicetree, Android JNI, batch decompilation, managed members, OpenAPI, WASM, Go and Rust binaries, binary layouts, artifact inventories, and `evidence-json`. Indexed batch and web bundle paging keep their position, and JSON paging no longer has to retain each page. #15206 #15222 #15226 #15228 #15231 #15237 #15240 #15241 #15269 #15276 #15557 #15564 #15852 #15855 #17803 #17814 #18073 #18074 #18183 #18187 #17812 #15638 #17805. Thanks @ShuaixinHuang, @ShuaixinHuang01, @vincentkoc, @xu91102.
- Over-budget results stay bounded when their summary cannot be retained, and a refusal stays within budget when even the summary is too large. #17807 #15591. Thanks @ShuaixinHuang01.
- Limit refusals state recovery from the measured requirement and report the limit only when the reader knows it, including pyc, VSIX, ZIP entry counts, guide files, PNG comparisons, JSON input, UEFI extraction, and devicetree. #15407 #15447 #15685 #15647 #14386 #15634 #15608 #15568 #15217 #14949 #15434 #15443 #15183 #15256. Thanks @liziye627-design, @Plastic-time, @ShuaixinHuang, @sx4im, @trism-prism, @vincentkoc, @WoWHellgarve-HolyDeeW.
- Refusals name the next step: the matching argument set, missing files, malformed decimals, unrecognized leading bytes with working fallbacks, raw-binary loading, invalid Apktool 3 escapes, stale Windows native artifacts, jadx engine mismatches, Hopper version mismatches, unknown Hopper documents (`list_documents`), CDP fields that reject a WebSocket URL (`inspect_web_page`), unresolved xrefs names, which now point to data inventories, `cutter_command` recovery (`list_cutter_sessions`), and Windows private-root DACL inheritance. #15435 #15527 #15532 #14123 #16354 #17385 #16508 #15533 #15530 #16741 #16901 #16842 #5275 #17130 #15880 #17127 #15796 #18182. Thanks @1cbyc, @BeqaKs, @DeryFerd, @GeneralTony007, @gensokyo-dev, @gietabhi10, @hakarrr, @hasibdefault, @insisong, @liziye627-design, @N0zoM1z0, @ShuaixinHuang, @thehobbit85, @vincentkoc.
- Ghidra explains Windows P0 edit limits, reports a project owned by another user as a configuration error, states the JVM heap in startup-timeout guidance, closes a rejected shared startup once, and uses host transport defaults for direct clients. #15225 #15153 #18300 #18240 #18427 #18238 #15399 #15383 #6410. Thanks @agnaylor, @Anurag-5ingh, @cstrikelonghorn, @gensokyo-dev, @N0zoM1z0, @sx4im, @vincentkoc.
- Setup recognizes path-qualified `cmd.exe` and npm `rea.cmd` shims, owns bare `rea` only when PATH resolves to this package, honors OpenCode system and managed configuration, follows the registrations Copilot, Codex, and Kiro actually load, and owns REA scripts whose registered Node path is gone. #15045 #15025 #15046 #15026 #15081 #15036 #15230 #15032 #15034 #15281 #15024 #15371. Thanks @akshad-exe, @ambujone, @BeqaKs, @gensokyo-dev, @N0zoM1z0, @vincentkoc.
- Setup and doctor offer Hopper only where its installer can run, omit package-runner cache shims, and doctor reports the configured WABT directory and where it was set. The update notice suggests `npx rea-agents@latest setup` under npx. Client configuration paths resolve for the target platform, and registrations are validated before printing. #15249 #17237 #17236 #17241 #17297 #17292 #15635 #15614 #14449 #15633 #15059 #15027 #18189 #15658 #15251 #17850 #9279. Thanks @2SinceJuly, @Aditya-kumar-yadav, @Afloat16, @liziye627-design, @Plastic-time, @ShuaixinHuang01, @vincentkoc, @youheng-alan-liu.
- Windows server paths compare by native real path, batch paths accept all legal characters, update output drains after its progress display closes, and update reports Frida native module readiness. #15044 #15028 #15128 4904619 #7216 #3556. Thanks @Adolanium, @dakjdakd, @sx4im, @vincentkoc.
- MCP serves the input rules agents need within every client's schema budget and before the first call, admits declared hosts on a loopback HTTP bind, and finishes in-flight stdio requests on stdin EOF. IDA MCP HTTP replies are bounded like stdio frames. #15393 #15310 #15437 #15439 #17846 #17839 #15436. Thanks @AayushPandey2, @vincentkoc.
- The open target is declared, admitted, and advertised through one owner and is never overwritten by a snapshot or bundle. Duplicate unknown refusals include the current revision and `existing_unknown_id`, and `record_unknown` defaults its omitted guidance fields. #15356 #15309 #15318 #15421 #15449 a25558c #17121 #15814. Thanks @BeqaKs, @vincentkoc.
- Extraction refuses Windows console device names, `COM0` and `LPT0`, bare NUL segments, and names Windows cannot represent. ADB refuses device directories before pulling and validates the resolved launcher before starting apps. #14972 #15220 #14971 #16216 #16208 #15246 #15433 #15420. Thanks @Afloat16, @Plyxen, @Shelden-Hao, @sx4im, @vincentkoc, @WoWHellgarve-HolyDeeW.
- Coverage stays unknown when bytes lie outside what a format declares: universal Mach-O and FAT slices, bFLT loader images, ASAR, XAR heaps, UnityFS, FIT, Android OTA, DTBO, and conflicting UBI volume tables. Comparisons distinguish content from containment changes and keep deep source chains. #15536 #15534 #15802 #15981 #15859 #16589 #16588 #17780 #17773 #17720 #17718 #16674 #16230 #15113 #15182 a143031 #15200 #15165 #15191. Thanks @amyanger, @Anurag-5ingh, @gensokyo-dev, @N0zoM1z0, @ShuaixinHuang, @ShuaixinHuang01, @vincentkoc.
- `ar` archives keep Microsoft, GNU, and llvm-lib long names, pre-epoch timestamps, absolute member paths, and COFF EC symbol tables. Tar and Debian inventories handle PAX owner names and deletions, binary extended attributes, long gzip comments, and the triggers file. #15453 #15452 #15502 #15518 #16686 #15631 #15618 #16274 #16273 #16467 #15953 #15195 #15431 #16188 #17816 #15694 #15673. Thanks @2SinceJuly, @Anurag-5ingh, @gensokyo-dev, @Halvanhelv, @N0zoM1z0, @Plastic-time, @rodricksz4h5, @ShuaixinHuang, @ShuaixinHuang01, @vincentkoc, @xu91102.
- Texture and media readers check DDS payload extents for every fixed-size format, bound and embed GLB images correctly, read paletted KTX mip chains, and validate Ogg Opus headers, channel mappings, and comment pages. #15208 #15706 #15674 #15731 #15207 #15654 #15649 #15181 #16000 #15999 #14975 #15972 #16009 #16008 #17725. Thanks @gensokyo-dev, @N0zoM1z0, @Plastic-time, @ShuaixinHuang, @sx4im, @vincentkoc, @xu91102.
- Firmware and filesystem readers handle little-endian ISO 9660 lengths and non-zero padding, MCUboot SHA-384 and SHA-512 key hashes, later devicetree versions and duplicate phandles, arm64 SRAM globals, decoded member sources, shared UEFI schemas, `expanded_bytes` for FIT images, and UBI probe memory. #14801 #14800 #15020 #15019 #16715 #16713 #16721 #16719 #14136 #14134 #14119 #14118 #16918 #16909 #15211 #18372 #16517 #15168. Thanks @gensokyo-dev, @N0zoM1z0, @ShuaixinHuang, @sx4im, @vincentkoc, @viniciusdsandrade, @virzak, @XiaoBinGan.
- Format readers keep complete bFLT text and reject overlapping relocations, bind Nintendo DS file names to their tables, exclude NRO asset headers, retain Godot PCK patches and normalize their paths, report macOS package versions and hard links, recognize Docker foreign layers, and skip zero-filled EVTX slots. #15160 #15188 #15178 #15192 #15185 #15180 #8810 #14860 #15157 #15154 #15676 #15665 #15621 #15611. Thanks @highmachs, @Plastic-time, @ShuaixinHuang, @sx4im, @vincentkoc, @xu91102.
- Readers handle unsigned glibc utmp timestamps, LabVIEW LIBN, RTSG, and PICC sections, Bun bytecode payloads and PE section lengths, POM encodings, non-model files, pickle extension codes, unmaterialized Git LFS pointers, default localized VSIX command titles, Mach-O chained fixups, unusable delay-import tables, and cancellation during PE alias expansion. #16683 #16632 #17511 #17510 #16980 #16979 #16996 #16995 #15712 #15664 #15444 #18095 #18093 #18195 #15660 #18194 #15663 #15147 #15146 #15216 #9063. Thanks @Afloat16, @Anurag-5ingh, @chordpli, @gensokyo-dev, @N0zoM1z0, @Plastic-time, @rodricksz4h5, @ShuaixinHuang, @ShuaixinHuang01, @vincentkoc.
- JavaScript analysis recovers webpack array module tables, keeps import edges through cyclic aliases, names static-property callables, scopes event-listener rules to proven emitters, and respects Node HTTP path validation, and widens growing getters on unowned object literals. #13829 #15279 #15295 #15292 #15297 #4656 #8663 #9508 #9540 #9684 #17672. Thanks @1c0d3r, @faruheaisha, @gongfpp, @pedrocormann, @ShuaixinHuang, @thejesh23, @vincentkoc, @XiaoBinGan, @Xinglan233.
- Frida recovers detached sessions and says why, Rizin reports a close during shutdown as owner-closed, IDA lists each xref source once, YARA resolves its command before copying the file, and denied process inspection is a typed cleanup failure. #15357 #15440 #15441 #15386 #9261 #9198 #14450 #5237 #9182. Thanks @lbchs5343, @liziye627-design, @newsdayads, @saariuslystoned, @sandivd, @vincentkoc.
- Browser scenarios redact literal credentials unless retained, and saved captures compare without a CDP provider. Desktop inspection recognizes unpacked Electron apps, probes extensionless executables under `bin/` and `usr/bin/`, and installs packages for virtual dependencies. HTML analysis applies a base href only to the scripts after it. #15347 #16756 #15571 #15632 #15615 #15779 #15682 #16349 #15675 #15666 #17789 #17782. Thanks @Anurag-5ingh, @hari-107, @liziye627-design, @Plastic-time, @ShuaixinHuang, @sx4im, @vincentkoc.
- The CLI honors index and open-ended output selectors, rejects non-integer indices, explains repeated array options, and accepts kebab-case flags on nine commands. Analysis settings and enhanced selectors refuse unknown operations and empty strings. #15417 #15491 #16568 #16562 #18186 #15625 #15717 #15589. Thanks @Afloat16, @BeqaKs, @gensokyo-dev, @HenryVantieghem, @Plastic-time, @ShuaixinHuang01, @sx4im, @xu91102.
- Managed reconstruction refuses contradictory imports up front, Android DEX descriptor patterns are portable, function CFG entries keep their identity, audited `env` shebangs keep their arguments, dry-run tarball reads stop on cancellation, web script export and WASM comparison use shared Evidence inputs, analysis-view summaries resolve for retained managed Evidence, and GUID formatting checks all 16 bytes. #15438 #15392 #15376 #14082 #14075 #15205 #15385 #17125 #18347. Thanks @Afloat16, @Aryan9891, @BeqaKs, @nessus-glitch, @ShuaixinHuang, @sx4im, @vincentkoc.

### ⚠ BREAKING CHANGES

- Ghidra refuses an Xtensa ELF file unless its `.xtensa.info` declares PC-relative literals; absolute (LITBASE) literals, other values, or a missing section are refused. No setting restores the old behavior. #16664. Thanks @Entrpi.
- `inspect_firmware_mmio` (CLI `inspect-firmware-mmio`, view kind `firmware-mmio`) replaces the unreleased `inspect_firmware_literal_pools` and `inspect_firmware_mmio_synthesis`. `isa` becomes `architecture`, `max_svd_nodes` becomes `max_svd_xml_nodes`, and `max_references` and `max_syntheses` are removed. #16337 766c45d. Thanks @gensokyo-dev.
- On Windows, `extract_artifact` and other output-tree writers refuse a path segment ending in a dot or space. Select `occurrence_ids` that leave those members out, or extract on a non-Windows host. #15653 #15613. Thanks @Plastic-time.
- `inspect_pe_imports`, `inspect_pe_resources`, and `inspect_deb_package` return the retained summary when complete Evidence exceeds the agent result budget and `detail` is omitted. Pass `detail: "complete"` (CLI `--detail complete`) or follow `delivery.next`. #15687 #15619 #15432. Thanks @Plastic-time.
- When an omitted `detail` returns a retained summary, `structuredContent` is `{"summary": ..., "delivery": ...}`, the second text block is gone, and `_meta["rea/agent-budget-delivery"]` is no longer set. Read `structuredContent.summary` and `structuredContent.delivery`, or pass `detail` to get Evidence at the root. #15396.
- `read_bytes` refuses `length` above 1,048,576. Read longer ranges in consecutive calls starting at the previous address plus `returned_bytes`. #15583.
- `inspect_evtx_archive` results require `page`. `inspect_analysis_view` refuses Evidence saved before this change; re-run `inspect_evtx_archive` on the log. #15636 #15612.
- Target failures no longer include `retry`; read `retry_class` (`backoff` is `same_call`, `after_change` is `change_first`, `none` is `never`). Some refusals now report `retryable: false`; follow their remediation before retrying. #15450 #15372.
- Error codes follow the cause. A non-LabVIEW file is `unsupported_target`; a missing file for GPU, model, or Apktool readers is `invalid_request`; a missing retained Evidence reference is `invalid_request` with category `invalid_input`; artifact reader-limit refusals are `resource_constraint` instead of `partial`. #15581 #15588.
- `inspect_analysis_view` refuses a view kind the parent has no projector for as `invalid_request` with a `view.kind` issue, and names `evidence-json`. #15535. Thanks @gensokyo-dev, @N0zoM1z0.
- `extract_artifact` reports an unusable `output_root` as `invalid_request` with an issue at `output_root` before scanning. Extraction destination refusals no longer carry `recovery.kind` `inspect_input_contract`; read `remediation.action` and `details.issues`. #15387.
- ADB listings report `page.next_offset` and `page.total` instead of partial coverage and a paging limitation. `get_call_graph` node `limitations` no longer repeat `relationship_coverage`. #15620 #15582.
- `binary_session` Hopper `caller_state` can be `timed_out`; `cancelled` now means only explicit cancellation. `close_gdb_session` and `close_rizin_debug_session` `target_state` is one of `none_observed`, `detached`, `exited`, or `unknown`. #15354 #15353.
- `inspect_managed_*` tools no longer reuse a path from an earlier call. Pass `path` on each call, or open the managed PE with `open_binary`. OCI layout Evidence reports an unknown subject; the selected path and layout digest are in `normalized_result.artifact`. #15345 #15314 #15164. Thanks @ShuaixinHuang, @vincentkoc.
- `execute_rizin_command` accepts `asm_bits` of only 4, 8, 16, 32, or 64, the widths Rizin's architecture plugins declare. `asm_bits` was added after 7.0.0, so no released call changes. #10005. Thanks @Entrpi, @rea-bot.

Full contribution record: 2849 commits and 2800 merged PRs.

## 7.0.0 (2026-11-30)

### Highlights

- Large analyses stay usable in agent sessions. REA can return a compact answer and keep the complete Evidence available to page, including partial observations from failed calls.
- Focused CLI commands and MCP sessions load less at startup. Native readers use bounded file reads, and JavaScript analysis reuses indexing work across passes.
- Inspect more shipped software and acquired data offline, including macOS installers, Debian packages, VS Code extensions, OCI image layouts, console ROMs, and system audit logs.
- Inspect firmware offline. Read Apple Image4 and Qualcomm MBN images, extract UBI volumes and Android DTBO blobs, and decode ARM M-profile and RISC-V interrupt vectors, ESP-IDF NVS partitions, and EDK2 UEFI variable stores.
- Analyze more embedded CPU targets in Ghidra. Open raw 8051 images, set a load address for ARM M-profile firmware, and analyze RISC-V `ilp32f` ELF or supported MIPS32 `o32` images with missing section tables.
- Use the official Hex-Rays IDA MCP headlessly or select Kuna to analyze x86-64 PE binaries.
- Compare two release directories directly and see which members changed. Each complete tree gets a reproducible content digest.
- Define Ghidra function signatures and data types in the analysis project. Long batches can decompile ahead, and an acknowledged read cancellation can leave the session open.
- Automate recovery with structured target errors, retry hints, and the exact control to adjust when an analysis hits a configurable budget.
- Set provider preferences once for the CLI and MCP. Doctor can find project-level registrations and read more clients' native configuration.

### Changes

- Resolve single-wildcard package exports and imports during static JavaScript analysis while retaining exact target identity, conditions and unresolved outcomes. #2018. Thanks @AWUQAQ.

- Use the official Hex-Rays IDA MCP server via a headless stdio registration with `"protocol": "hexrays"`. REA opens a private database from the selected input and releases that lease when the session closes. The feature PR records real Linux x64 verification with x86-64 and AArch64 ELF fixtures. #4813. Thanks @kaoru0822-kitauji, @NaiJii.
- Analyze x86-64 PE files with Kuna. A source-built engine can receive its selected `KUNA_SPECS` or `SLEIGHHOME` tree, whose identity is recorded for analysis reuse. #15058. Thanks @sharifhsn.
- Open raw 8051 images in Ghidra, load ARM M-profile images at an explicit address, and analyze RISC-V `ilp32f` ELF with its derived calling convention. #15057 #7951 #8401 #7477. Thanks @Entrpi, @jgranie, @petrochen.
- Set Ghidra function signatures and define structs, typedefs, and function-pointer members in REA's analysis project. Windows P0 remains read-only. #14859 #14889 #14887.
- Inventory macOS flat installers, Debian packages, VS Code extensions, and OCI image layouts offline. VSIX inspection reports manifest and package identity, entry points, activation events, and native members. #11377 #10689 #12469 #12470. Thanks @mvanhorn.
- Inventory and extract ISO 9660 disc images and stored or gzip-compressed tar archives. Inspect Zip64 archives with leading bytes and decode UnityFS LZMA blocks, keeping the member directory available when a block exceeds its decode budget. #13290 #14245 #14177 #14105 #14699 #14176. Thanks @Afloat16, @BeqaKs, @mvanhorn.
- Set the default archive member budget for an MCP session with `artifact.member_count`. #14650.
- Inspect and compare local directories by a versioned content digest, with exact stored names and symlink targets. Pass a path directly to `inspect_artifact` or use a path on either side of `compare_artifacts`. #14270 #14159.
- Inspect Apple Image4 containers, Qualcomm MBN image headers and hash segments, and uClinux bFLT executables. Inventory and extract volumes from UBI images. #14907 #14649 #14663 #13333. Thanks @mvanhorn.
- Decode ARM M-profile and RISC-V interrupt vector tables, read ESP-IDF NVS partitions, and inspect TianoCore EDK2 NVRAM variable stores alongside AMI NVAR stores. UEFI extraction now identifies the owning FFS file for extracted payloads. #14421 #14436 #14701 #13229 465079c. Thanks @BeqaKs, @fp2s92d5pd-bit, @gensokyo-dev, @liziye627-design.
- Expand Android sparse images, inspect Android Verified Boot metadata, and inventory or extract devicetree blobs from DTBO partitions. #13244 #13239 #14398. Thanks @iamcipherdev, @mvanhorn, @saariuslystoned, @vincentkoc.
- Inspect Nintendo 64 and Nintendo DS ROMs, Mega Drive and Genesis ROM headers, Nintendo Switch NSO and NRO executables, and LabVIEW RSRC containers with embedded VI trees. #14911 #14664 #14895 #14655 #13337. Thanks @Antruly, @mvanhorn.
- Read Kubernetes audit logs, Linux auditd logs, systemd journal headers and object tables, and utmp, wtmp, and btmp login records from acquired files. Kubernetes inventory groups events by audit ID while preserving the stages actually recorded. #14952 #12062 #11345 #10151 #10123 #11853 #11351. Thanks @2SinceJuly, @jayykernel, @XiaoBinGan.
- Inspect declared headers and regions in DDS, GLB, KTX, KTX2, Ogg Opus, RIFF/XMA2, Bink 2, and Vulkan pipeline caches. Scan a local file with installed YARA and caller-supplied rule files, with digests for the target and rules. #14248 #14700 #14155 #14688. Thanks @BeqaKs, @mvanhorn.
- Read Mach-O function starts and data-in-code entries, PE overlays and x64 unwind ranges, and ELF exports in images without section headers. PE export rows include the stored RVA. #14897 #13245 #14254 #9083 bf8448c. Thanks @Afloat16, @gensokyo-dev, @mvanhorn.
- Read ELF note, dependency, debug-link, unwind, and kernel metadata through bounded file reads, making those inspections practical on larger images. #13904 #13903 #13915 #13914 #13980 #13931 #13930 #13942 #13941 #13917 #13916.
- Inspect PE imports, resources, load config, and certificates through bounded file reads. #13924 #13923 #13899 #13898 #13901 #13900 #13884 #13883.
- Load focused CLI commands on demand. MCP can serve compact output schemas from the build-recorded catalog and defer more startup work until the first tool call. #13435 #13254 #14121 #13039. Thanks @kaoru0822-kitauji.
- Reuse completed JavaScript static work and share a lexical index across compatible passes. Browser source-map loading overlaps the next fetch with decoding while preserving request order, and Playwright trace parsing can skip unrequested values. #14098 #14148 #14115 #14109 #13427. Thanks @gensokyo-dev, @N0zoM1z0.
- Recognize native Qt, SDL, wxWidgets, and GTK desktop releases. Desktop inspection prioritizes .NET application assemblies, counts deferred runtime facades, and offers a follow-up probe for Godot pack carriers. #14264 #14173.
- Use `semantic_analysis: "structure-only"` for JavaScript application graphs when semantic effects are unnecessary. Expo Router analysis inventories route keys from `require.context`. #14117 #14116 #10624. Thanks @Davmunrey, @gensokyo-dev.
- Compare web captures by retained Evidence ID without exporting complete observations first. API-surface views report header names without values, HAR inspection counts credential-named members, and web-bundle analysis groups the same finding across scripts. #14671 #9504 #3592 #8708 #11354. Thanks @2SinceJuly, @abhisheksharma001, @gensokyo-dev, @mshzy, @N0zoM1z0, @Y0UW1SH.
- Use jadx-headless-mcp 0.8.0 for the Android bridge and mitmdump 12.3.1 for native mitmproxy capture decoding. #7772 #8088 #8078. Thanks @cainiao1992, @gensokyo-dev, @gyanu2507, @ristoxy.
- Filter retained inventories by path glob or artifact kind and sort by size before paging. Filter native exports and ELF dependencies by prefix, and count or select retained JavaScript facts by value. #14135 #14037 #14099. Thanks @gensokyo-dev, @N0zoM1z0.
- Page ADB package, process, directory, feature, and service discovery, Frida process lists, and named cross-references. Set `max_depth` and `max_nodes` for call graphs and call-path traces. #13873 #13872 #13858 #13857 #13854 #13853 #13843 #13842 #13828 #13827.
- Search and page retained Evidence summaries and find records that directly reference a given Evidence ID. Native Evidence can record the selected provider, evaluated candidates, and the executable selected from an Apple bundle. #9084 #11709 #9668 #12744 b8995f8. Thanks @2SinceJuly, @Afloat16, @g1at, @gensokyo-dev, @vincentkoc, @xu91102.
- Persist provider settings with `rea config` for use by both the CLI and MCP. Environment overrides still take precedence. Doctor and uninstall can discover project-scoped MCP registrations for supported clients. #3023 #3016 #7283 #7181. Thanks @HarsH-1877, @Jackzigen, @jonidimo, @Selene0623, @zigenhan-sketch.
- Use `rea list-procedures` to produce a native procedure inventory for matching, and read terminal failures in a compact human-readable format. #14241 #14185 #14355 #14348.

### Fixes

- Report unknown Mach-O slice coverage when lipo and FAT metadata disagree, while retaining the observed slice ranges.

- Ghidra keeps its session open when it acknowledges cancellation of an active read. Sessions can open private copies of the same checkpoint, and publication detects competing edits. Decompilation can reuse completed work, read ahead for batches, and inspect mapped code outside known functions. #14857 #14856 #14843 #14826 #14898 #14836 #15072. Thanks @ShuaixinHuang.
- Recognize supported MIPS32 ELF files without section tables, point stripped Mach-O recovery to `LC_MAIN` when known, and list compatible installed JDKs in Ghidra doctor remediation. #4532 #3155 #14423 #12966 #15099. Thanks @akushonkamen, @AshritVerma, @bqw371, @CyberVerve07, @deepujain.
- Read native MCP settings for VS Code Copilot, Devin projects, Amp workspaces, and Antigravity workspaces. Write Windsurf Cascade registrations to its native config. Respect Claude Code's managed MCP policy, Qwen Code's settings precedence, and Mastra Code's project registrations and disable flag. Preserve native Codex registration settings and honor Kiro's `KIRO_HOME` for user configuration. #15056 23666ff #15098 #15031 #15101 #15041 #15102 #15037 #15125 #15033 #15132 #15030 #15127 #15131 #15040 #15122 #15038 #15126 #15119 #15116 #15117 #15118. Thanks @2SinceJuly, @Abotboot, @Iyanuoluwa007, @JayDev-27, @SomSamantray, @sx4im, @theshubh77.
- Keep configured launchers usable after setup exits, recognize Aube's stable bin shim, validate the effective OpenCode project launcher, and check restored files before reporting a successful rollback. #13185 #13176 #5311 #13538 #13491. Thanks @PedroMglo, @yamz8.
- Page MCP catalogs under the FastMCP SSE limit, rank discovery by matched search terms, suggest advertised tools on unknown calls, and reject stale sessions during initialization handovers. #9142 #9093 #14584 #11707 #14305 #13195. Thanks @Adolanium, @axet, @Plastic-time, @sx4im, @thejesh23, @vincentkoc.
- Admit Android ZIP packages by their root manifest or DEX entries even without an `.apk` suffix, recover package identity from Apktool metadata, and allow filtering references from the unnamed package. #14399 #14389 #14767 #14744 #14752. Thanks @Anandumv, @saariuslystoned, @ShuaixinHuang, @vincentkoc.
- Read Joliet images whose parent records describe the current directory, preserve non-UTF-8 tar and Debian PAX values, and keep ZIP inventories when one member uses an unsupported compression method. #14817 #14923 #14958 #13026 #13022. Thanks @cvas22, @Dev-next-gen, @Lew1sWong, @ShuaixinHuang.
- Read VSIX manifest fields in their package namespace, retain metadata when the identity element is missing, and resolve the declared web extension entry point exactly. #14851 #14941 #14862. Thanks @ShuaixinHuang, @vincentkoc.
- Report incomplete or unknown coverage when Android sparse, Android boot, ESP flash, U-Boot uImage, or wxapkg readers leave parts of the input unaccounted for. #14883 #14370 #14369 #14285 #14284 #14896 #14893 #14922 #14921. Thanks @Anurag-5ingh, @Plastic-time, @ShuaixinHuang.
- Decode Intel HEX records across linear address boundaries and summarize RISC-V interrupt vectors from decoded jumps. Retain valid UEFI output through input finalization. #15074 #15014 #14073. Thanks @ShuaixinHuang.
- Resolve Mach-O chained-bind names without folding in addends, preserve unresolved MIPS64 initializers, and keep Objective-C runtime ivar offsets unknown when Swift assigns them at load time. ELF version reads are bounded by mapped bytes, and SysV hash readers recognize eight-byte entries on 64-bit s390x and Alpha. #14900 #15106 #15095 #15094 #13446 #14630. Thanks @akshatgg, @Dev-next-gen, @gensokyo-dev, @Lew1sWong, @ShuaixinHuang.
- Keep completed browser scenario Evidence when cleanup is unconfirmed, retain peer observations if one page attachment fails, and reject partial HTTP source-map responses. #6381 #6166 #13841 #13236 #14786. Thanks @cyanseek, @debavelaerel, @sx4im, @vincentkoc.
- Trace Electron IPC channels written as exact JavaScript templates and preserve CommonJS exports through TypeScript wrappers. Recognize minified receiverless calls by their final callee. #9538 #4784 #9095 #14388. Thanks @2SinceJuly, @aadheel, @Adolanium, @Afloat16, @Antruly, @Anurag-5ingh, @aoli0919, @ashp15205, @benjaminkincses, @BeqaKs, @Davmunrey, @deepujain, @DeryFerd, @Dev-next-gen, @devreddy1015, @gensokyo-dev, @iamcipherdev, @jeromeskiii, @kaoru0822-kitauji, @Lew1sWong, @liziye627-design, @musaraza004, @mvanhorn, @N0zoM1z0, @pedrocormann, @Plastic-time, @RealThanhNguyxn, @rodricksz4h5, @saariuslystoned, @ShuaixinHuang, @sueun-dev, @sx4im, @vincentkoc, @WoWHellgarve-HolyDeeW, @XiaoBinGan, @xu91102, @YunzhouLi-hub.
- Keep desktop state reads bound to the admitted capture and recover an acknowledged checkpoint after screenshot cancellation. Retain ownership of scratch files through reader cleanup. #13418 #13390 #9775. Thanks @xu91102.
- The GitHub Actions example now installs the exact package version for this release. #15144.

### ⚠ BREAKING CHANGES

- On tools with a `detail` selector, omitting it can return a summary above the default 32 KiB delivery budget when REA can retain the complete result. Pass `detail: "complete"` (CLI `--detail complete`) for complete inline Evidence, or follow `delivery.next`. This includes native inventories, traces, xrefs, NuGet, and artifact extraction. Managed `type_names` also narrows member references and exported types. #14252 #14172 #14180 #14328 #14295 59a7999 #14599 #14789 981dd11 #14603. Thanks @gensokyo-dev, @N0zoM1z0.
- Browser page and execution captures can return retained summaries with omitted `detail`. Page their capture views, pass a retained capture reference to `compare_web_captures`, or request `detail: "complete"` for inline captures. #14368 #14662 42ce0ea. Thanks @gensokyo-dev, @N0zoM1z0.
- On the CLI, over-budget results without an explicit output path can write complete Evidence to REA's private cache. Use `--no-retain` or `REA_CLI_RETAINED_EVIDENCE_BYTES=0` to opt out. For over-budget failed operations, read `details.partial_observation_delivery` to retrieve the complete observation, or request complete detail. #14610 #14594 #14607 #14595 #14693 #14618. Thanks @Plastic-time, @vincentkoc.
- Android package and class summaries replace declaration lists with counts. Page components with the `android` view's `components` facet and class members with the `android-class` view, or request complete detail. Android reference traces and Apktool resource decodes can also return retained summaries when detail is omitted. #14697 e731ca7 5257f40 3228011 a16facb #9095 migration trailers. Thanks @gensokyo-dev, @N0zoM1z0.
- `search_android_classes` defaults to 256 matches and `inspect_elf_unwind_ranges` to 64 ranges. Follow `next_offset` or pass an explicit `limit`. Packet-field and sigrok discovery can return short pages at the record budget. Continue at `offset + returned` when `has_more` is true. #13846 #13845 2b69ddd 17eef93 #14621. Thanks @gensokyo-dev.
- For UEFI inspection or extraction over MCP, pass `detail: "complete"` to get every volume, file, section, or extraction entry inline. The retained views page the full maps and manifests. #13959 11ac37a #14019 e617a55 #8134 migration trailers. Thanks @Anurag-5ingh, @Axyl1410, @gensokyo-dev, @N0zoM1z0, @Plastic-time, @ShuaixinHuang, @vincentkoc, @XiaoBinGan, @xu91102.
- For target failures, migrate from `details.format_failure` to `details.failure_kind` and read top-level `retry`. A malformed or truncated selected file now commonly reports `unsupported_target`. Use `failure_kind` to distinguish the two. Read `details.path` and `details.reason` for the selected file and its diagnosis. Handle `partial` for work that stopped at a result limit and `host_io_failed` for host I/O failures. CLI remediation names CLI commands and options. #14247 #14416 #14289 #14281 #14277 #14268 #14265 #14225 #14224. Thanks @akushonkamen, @Anurag-5ingh, @Axyl1410, @bqw371, @Entrpi, @gensokyo-dev, @jgranie, @N0zoM1z0, @Plastic-time, @ShuaixinHuang, @vincentkoc, @XiaoBinGan, @xu91102.
- Treat a file that changed during a read as `artifact_changed` with `retry: "backoff"`. A failed admission identity check is non-retryable until the target is reopened. Use `details.integrity_check` to identify the failed check, and accept `target_integrity_mismatch` for declared checksum or digest mismatches. b7f662b.
- A mismatched IL2CPP metadata and binary pair reports `input_conflict` with `details.inputs`. Malformed method definition tokens are target failures of the metadata file. Managed readers that stop on a recognized but unsupported signature report partial metadata and keep the managed classification. #14272 #14230.
- Read parameter-budget failures from `details.limit` and `details.refusal`. Use the reported parameter, effective value, and `required_value` when present to retry. Fixed ceilings still require narrowing or another supported route. #14625.
- Native readers expose per-call allowances for structure, export rows and text, PE directories, DWARF decompression, Rust dependency data and Wasm sections, and IL2CPP pointer indexing. Use `max_structure_bytes` for PE COFF long section names and Android APS2 packed relocations, `max_decoded_bytes` for the decoded devicetree budget, and `max_table_rows` for BEAM tables. Read the parameter named by `details.limit` where a client previously expected a fixed ceiling or old boundary name. #14787 #14788 #14666 #14661 #14659 #14658 #14660 #14631 #14622 #14626 #14243 #14175. Thanks @Plastic-time.
- GPU inspection reports adjustable per-call limits for object size, work, report size, metadata, structure, and parser budgets. Read the binding parameter from `details.limit`. For AMDGPU results, accept `os_abi` and `abi` in target metadata and nullable `amd_pal_metadata`. PAL objects can report complete, partial, or unsupported coverage. #14882 #14244 #14154. Thanks @Plastic-time.
- For SQLite and PCAP snapshots and TShark, Apktool, assetutil, signal, and pwntools output or input ceilings, handle `details.limit` for the reported `producer_limits` field when available. On packet and signal tools, `producer.output_bytes` supplies the session default when the call omits its output limit. For SQLite fixed column or reply ceilings, follow `details.refusal`. #14624 #14648 #14627 #14280 #14208.
- Use `trace_limits` for Playwright archive allowances and the reported per-call controls for Flutter APKs, NTFS, Maven, and NuGet. To preserve the previous default input cutoff, pass 256 MiB explicitly to the SQLite, Go, and Rust inspectors, or 64 MiB to NuGet. #14628 #14623 #14629 #14653.
- Re-inspect older inventory Evidence if `effective_limits` lacks the required Deno, wxapkg, tar, or ISO 9660 groups. Accept directory subjects with a `rea-directory-tree` digest, unknown subjects for incomplete walks, and symlink rows with `link_target`. #14620 #13290 #14270.
- PE static readers now charge `max_file_bytes` against reads. Handle a spent read allowance as a capacity refusal, distinct from the fixed file-size ceiling. Import walks can continue past an undersized directory declaration to a null descriptor. PE resource inspection reports an unsupported optional-header magic as `unsupported_target`. #14262 #14167 #14253 #14168 #14169.
- Select `arm64e` or `arm64e.x1` explicitly for universal Mach-O reads. Decode an incomplete FAT header, table, or selected slice as truncated, with the available and required extents when known. #14881 #14880 #14233. Thanks @Lew1sWong.
- For ESP-IDF RISC-V images with supported flash overlays, update saved Ghidra selectors to use the ELF virtual address without the `.flash.text:` prefix. Recheck scripts that assume the old address space. Other executable section overlaps can be refused with the overlapping sections named. #8464 #8461. Thanks @Entrpi.
- Read Ghidra session-scoped limitations from the linked health Evidence via `get_evidence_bundle`. For native references, accept addresses outside procedures with null classification and an unavailable body, and read named cross-reference resolution from `resolved_name` and `candidates`. #14267 #14158 #14183 #14250 #14160 #14184.
- `execute_rizin_command` reports the observed tool name and version, with the executable path, digest, and version banner when available. Accept an unknown version if the probe cannot establish it. #7487. Thanks @Entrpi.
- For audit-wide doctor JSON, read `checks` and accept `healthy` as the classification of a passing provider inspection. In release exposure results, get checks that cannot apply from `coverage.inapplicable_checks` instead of expecting `not_applicable` rows or counts. #14251 #14166 #14200 #14240 #14163.
- Update desktop inspection decoders to accept the `native` family, `ui-framework` and `runtime-library` component categories, new probe operations, and the required `priority` and `deferred_probes` fields. #14264.
- Expect devicetree coverage to be `partial` when supported inspection leaves properties undecoded. Use the reported gaps before relying on the decoded tree as complete. #14966 #14965. Thanks @XiaoBinGan.
- Use the documented kebab-case CLI options, such as `--max-rows` and `--dry-run`. CamelCase spellings now fail argument validation. #14204.

Full contribution record: 1900 commits and 1697 merged PRs.

## 6.10.1 (2026-11-20)


### Bug Fixes

* **kuna:** use one constant for the serial job count (#12735) (3e3faf2)

## 6.10.0 (2026-11-20)

### Highlights

- Inspect and extract UEFI firmware volumes, files, and AMI NVRAM with three offline CLI and MCP tools. #12342. Thanks @bartman081523.
- Inspect Android boot images and OTA payloads, NES 2.0 containers, and Maven, Gradle, and NuGet package metadata. a88c0a5 #9487 #11378 #10674 05be423 #10353 43b9fa8 #10351 #8144. Thanks @Davmunrey, @gensokyo-dev, @jayykernel, @mvanhorn.
- Evidence revision 2 gives file, process, debugger, and browser observations explicit subject identities. See the migration details below.
- The verified Ghidra 12.2 lane opens recognized DOS COM files and supports more RISC-V, MIPS32, and PowerPC64 ELF targets. #4811 #4487 #2362 #2338 #12517 #12085. Thanks @abhay-2108, @AurelioB, @Davmunrey, @kaoru0822-kitauji, @Rinkia.

### Changes

- JavaScript semantic indexing uses fixed object shapes for nested evaluation contexts to reduce allocation overhead. #9007. Thanks @mshzy.
- Inspect ELF dynamic dependencies and required symbol versions, resolve separate debug-file linkage, inspect DWARF compilation units offline, and decode FDO packaging and dlopen notes. e9c72db #7868 54e3918 #9560 637e4cb #8523 #7237 #7235. Thanks @AniketR10, @gensokyo-dev, @mvanhorn.
- Read cargo-auditable dependencies from WebAssembly and export Go and Rust dependency Evidence as CycloneDX. #5069 237b1ea #8445. Thanks @gensokyo-dev, @kaoru0822-kitauji, @mvanhorn, @yu0809.
- Decode CPython 3.14 and 3.15 bytecode and use Kuna 1.1000. 1d08253 #10518 #12107. Thanks @abhisheksharma001, @gensokyo-dev, @N0zoM1z0.
- Managed member inspection retains `unresolved_definitions` and summarizes unresolved definition coordinates. Native inspection surfaces prototype instruction conflicts, resolves RISC-V initializer pointers, and identifies which Mach-O slices a signature covers. #12462 #8161 #1244 #12109 #11620. Thanks @akshad-exe, @N0zoM1z0, @ShuaixinHuang.
- GDB and Rizin explain why stopped sessions reject commands and why a debugger stop or close could not finish. #11652 #11517 #11185.
- Setup manages fx, Junie, Goose, and Kilo registrations, supports explicit MCP catalog profile selection, and flags a shared `enable: false` as a manual conflict. Compact MCP input schemas use a portable advertised dialect. #10709 #9354 #11019 #10632. Thanks @kaoru0822-kitauji.
- Reader errors name failed integrity checks and enforced limits. Bridge refusals identify whether the request was sent, and recovery names the relevant control or the next operation for an oversized MCP result. #11052 #11056 #11021 #11119 #11125 #11129 #11505 #11634 #11623 #11133 #11172 #11015 #11777.

### Fixes

- Desktop Evidence retains dconf failures with empty stderr. APT inspection honors disabled deb822 stanzas, uses ASCII separators, preserves tokens and effective identities for one-line sources, and verifies single-stanza identities. Desktop application lookup honors hidden overrides and rejects malformed overrides or desktop group padding before masking IDs. #10230 #10223 #12501 #12498 #12680 #12692 #12711 #12694 #12363 #12675 #12671 #12686 #12708. Thanks @kaoru0822-kitauji, @Plastic-time, @ShuaixinHuang.
- Windows shortcut inspection handles pre-epoch timestamps and validates LinkInfo offsets and fixed-size ExtraData blocks. Windows executable discovery uses PATH/PATHEXT, continues past malformed entries, and refuses unresolved objdump or Rizin commands. Headless IDA stdio bounds executable discovery, handles Windows launchers, and retains failed-launch cleanup for retry. #10305 #10303 #12403 #10361 422cff0 #10891 998faa4 #10739. Thanks @kaoru0822-kitauji, @wunianze666-netizen.
- Setup refresh preserves or repairs Hermes and Goose YAML aliases and merge-inherited settings, including inherited stdio transport. MCP records deferred schemas before protocol framing. b138f52 #10430 #9351. Thanks @kaoru0822-kitauji.
- Finalization keeps cancellation as the primary error when appropriate, captures cancellation during recovered-value publication, and preserves the initial failure after close. Cleanup reports live resources independently of failed closes, retains composite provider clients for retry, and combines provider cleanup failures while retaining their causes. Artifact readers also retain member stream failures during shutdown. 2e1e659 #10645 #12589 #12599 #12591 #12002 #12489 #12487. Thanks @anant8140, @Plastic-time.
- Browser capture admits relative Playwright trace paths through the CLI, validates large scenario reference lists, retains wide native numeric exclusions, reports capture-script semantic limits, keeps invalid CDP and Playwright response statuses unknown while preserving the trace’s reported status and error, bounds retained network-body verification memory, and speeds up script export conflict detection. 4822082 #10575 #10359 #10343 #10341 #11755 #11565 #12296 #12292 #12231 #12225 #12724. Thanks @chessing234, @kaoru0822-kitauji, @ShuaixinHuang.
- JavaScript analysis retains large async chunk collections, proven property presence at reads, shared array-iterator prototype effects, projected array dependencies, and lexical ordering across standalone blocks. It preserves uncertainty before initialization and after immutable pattern targets, and fixes V8 code-cache header handling. CommonJS wrapper redeclarations no longer invent application owners. Destructuring retains dependencies across const aliases, inactive defaults, and nested numeric properties. #10362 #12477 #7559 #12493 #12490 #12519 #12558 #12701 #12682 #12673 #10279 #12084 #12513 #12613 #12595. Thanks @coygeek, @kaoru0822-kitauji, @SII-YDD, @XiaoBinGan.
- ELF readers preserve literal directories in origin expansion, decode 32-bit PRPSINFO values correctly, and retain readable build IDs beside compressed notes. They preserve GNU version slots and dynamic-string diagnostics and distinguish an exhausted string table from a capped scan. ELF admission validates dynamic table framing, section and zlib declarations, interpreter sizes, and dependency table extents, and preserves unwind budget facts. #10215 #10189 #12674 #12685 #12678 #12693 #12445 #12193 #12113 #12344 #12308. Thanks @kaoru0822-kitauji, @wunianze666-netizen, @XiaoBinGan.
- PE readers reject out-of-file resource directories before applying the entry budget, validate certificate framing before capacity checks, and bound TLS and export reads to declared section content. GGUF readers reserve framing for fields following metadata values. UEFI extraction accepts the same `max_volumes` and `max_files` scan controls as inspection. #10375 #12336 #12432 #12338 #12538.
- Gradle recognizes metadata via the root version marker, reports unfamiliar format versions, and preserves variant identity. Maven preserves qualified property keys and non-ASCII whitespace in POM version values, and matches declarations in the project namespace. NuGet handles OPC part-name equivalence and rejects invalid manifest relationship target modes. #12488 #12648 #12677 #11860 #12672 #12691 #12684 #12714. Thanks @ShuaixinHuang, @xu91102.
- Android mapping inspection reports residual signatures without a mapping member. Boot and OTA readers validate boot headers, vendor ramdisk tables, and OTA manifest and signature extents before capacity checks. MIPS inspection identifies unsupported Android relocation declarations. Harmony inspection matches manifests at exact archive-root paths. Deno lockfile inspection retains valid specifiers alongside undecodable rows. #12494 #12396 #12395 #12431 #12397 #12700 #12667.

- Mach-O parsing validates symbol extents before the hardening scan limit and maps high-backed segments in their declared virtual range. Hopper verifies the Mach-O profile signature before loader selection. ELF and Android OTA share exact-frame Zstandard decoding. #12465 #12479 #12485 #12416 #12398.
- GPU inspection reports malformed containers as `invalid_format` and validates standalone PTX encoding during discovery. Core-note reads respect the recorded source range, and PyInstaller and Swift readers check entry framing and vtable bounds before applying capacity ceilings. #10644 #12707 #12634 #12622 #12627.
- Go SBOM export retains local modules without Package URL namespaces. Managed inspection retains module identity when its name is unreadable. The reference-source importer preserves cancellation during policy-file cleanup, and process capture handles Darwin-helper exit without crashing the host. #12293 #12441 #12323 #11714. Thanks @IvenKooLab.
- MCP doctor honors output choices on argument errors. Capture image readers validate PNG headers, and trace and keyed-archive errors expose the enforced parser limit. Sigrok catalog scans retain selected decoder rows only. The documentation site resolves authored links to their published routes. #2693 #12310 #12335 #12324 #12284 #12453. Thanks @jasonchen505.

### ⚠ BREAKING CHANGES

- Evidence records and hand-built bundles require `evidence_format: 2`. Recreate older observations, bundles, and snapshots with 6.10. Re-exporting old observations does not update their identities. Read `subject.identity` in place of `subject.digest`, `subject.format`, and `subject.architecture` (file identities use `sha256`). Every record has a subject, using an explicit unknown identity when appropriate. Identity, including an artifact's selection, participates in Evidence IDs. Recreate 6.7-era artifact summaries before using `compare_artifacts`. #11416 #10861.
- Snapshots use `target: {kind, identity}` and a non-null `execution.subject: {identity, name, local_path}`. Binding errors use the same target shape. Universal Mach-O Evidence IDs include the selected slice. Live page tools and their views use a `{kind: "url", url, origin}` identity with credentials removed, null origin for opaque URLs, and null subject name and local path. Withheld or unreadable URLs retain an unknown identity. Recreate affected Evidence and snapshots. #11551 PR 11559.
- Process captures require `manifest.root_process`. Their subject identity is `{kind: "process", pid, start_time, executable_sha256}` when observed, `{kind: "unknown", reason: "not-observed"}` when the start identity could not be read, and `{kind: "unknown", reason: "withheld-by-caller"}` when PID normalization is enabled. Accept `cleanup_outcome: "cleaned"` on quiesced settlements. Recreate saved process Evidence. Existing omission semantics still apply: `raw_data` is omitted when it equals `data`, and `residual_unknowns` is omitted when there are none. #11568 #10481 #8032 #10956. Thanks @gensokyo-dev, @N0zoM1z0, @Rinkia, @wunianze666-netizen.
- Rizin command Evidence and GDB startup and console Evidence use `{kind: "session", session_kind, id, target}`. The session target identifies the initial launch file when REA can observe it. GDB accepts an optional executable. Without one, or when the file identity could not be observed, the target is unknown with reason `not-observed`. The binding describes the launch file only. The current inferior's identity requires a separate observation. Recreate debugger Evidence because its IDs change. PR 11570 PR 11572 230db70 #11710 #11581. Thanks @gensokyo-dev, @N0zoM1z0.
- Ghidra and Hopper profiles replace hand-bumped markers with `analysis_profile.parameters.producer` containing `rea_version` and `sources_sha256`. Ghidra drops `bridge_sources_sha256` and version suffixes on selection values. Hopper drops `function_dossier_coverage`. Profiles and Evidence IDs change. Open the target and save a fresh snapshot. #11320.
- Ghidra requires a supported 12.x build starting at 12.2 and a JDK within that build's declared range (25 or newer for the verified 12.2 build). For a DOS COM file accepted by ComLoader, read the reported `load_address` (now linear `0x100`). The BinaryLoader fallback still uses `1000:0100`. #12081 #12086.
- IDA attached registrations must explicitly set `"protocol": "native"` and use the native plugin endpoint for an open GUI database. Migrate legacy 1.4 proxy registrations to that mode or to an ida-pro-mcp 2.x supervisor in headless mode. `procedure_callers` is removed from IDA profiles, and IDA assembly/instruction tools drop the `may_show_ui` annotation. #10846 #11546 #10516.
- Use `rea mcp` or `rea --mcp` in place of `rea <command> --mcp`. Regenerate shell hooks with `rea completions <shell>` and update Markdown argument-diagnostic snapshots for the new rendering. Flag-shaped unknown MCP subcommands honor the selected output format. 7d502dd #11724 62014b5 #11742 #10583 #11654. Thanks @gensokyo-dev, @N0zoM1z0.
- MCP rejects `full` input and output schema profiles. Remove those settings or select `compact`. An unset `REA_MCP_OUTPUT_SCHEMA_PROFILE` now means `off`; set it to `compact` to receive `tools/list[].outputSchema`. MCP limit errors omit `details.limit.cli_flag`; the CLI still supplies its own flag when applicable. #10693 #11413.
- Use absolute local paths in MCP calls to `inspect_pcap_capture`, `start_rizin_debug_session`, `start_gdb_session` (including `inferior_tty`), `load_frida_script`, and `instrument_with_frida`. CLI `--script-file` still accepts a relative path and records the resolved absolute `source_path`. #11508 #11079 #11580 #11506.
- Native `rea analyze` rejects JavaScript-only options such as `--integrity-policy` with `invalid_request` naming the flag. Pass those options only for JavaScript targets. For `inspect-managed-members --detail summary`, rename `--evidence-bundle <path>` to `--evidence_output <path>` and read `.summary` and `.evidence_bundle` in stdout. Publication failures use the shared error shape. Composite CLI failures such as those from `compare-managed-members` can carry completed inputs as `details.argument_observations[]` entries with `{argument, observation}`. PR 10808 PR 10845 PR 10961.
- For a missing, unreadable, or non-regular target-selected plist, decode `target_unavailable` with `details.path` and `reason` in place of `invalid_request` with input issues. Open a plist outside the current app bundle or resource root as a separate target. #9754 #10798. Thanks @Anandumv.
- In Cutter JSON command output, integers beyond JavaScript's safe range are decimal strings. Parse them with a lossless integer type. Cutter's `output_truncated` and `document_generation` may be null. Treat truncation as unknown and list sessions again before choosing `expected_generation`. GDB MI decodes `\e` to ESC instead of rejecting the record. #12457 #10726.
- ADB package output preserves whitespace in `version_name`. Decode `numeric_issues` and `coverage`; malformed `versionCode` and `user_id` declarations make coverage partial. For a malformed version token such as `45abc`, expect a `version_code` issue with reason `invalid_format`, an increased issue total, and a null version code unless a later valid declaration supplies it. 1adc3fa #10519 #7123 #7271 #7281 #7388 #7409 #7534 #7692 #8067 #8141 #8302 #9195 #10172 #10389. Thanks @1052326311, @2SinceJuly, @carcraze, @coygeek, @deepakrakshit, @Eldergenix, @gensokyo-dev, @HeadmasterEggy, @Hiba-Malik, @kittimzhe, @mawahnnie, @N0zoM1z0, @Rinkia, @saariuslystoned, @ShuaixinHuang, @sx4im, @theo-73, @wunianze666-netizen.
- Update coverage decoders for native initializers and kernel build configs to accept `partial` for observed but incomplete coverage and `unknown` when completeness could not be established. ELF unwind ranges use `partial` in place of `incomplete`, and capped model metadata arrays use `partial` in place of `preview`. #11483 #11486 #11463 #11469.
- Managed member comparison uses tagged objects in `limitations[]`; read `code` and `side` in place of `limitation_reasons` or message prefixes. Recreate managed observations. Supply explicit nullable `assembly`, boolean `nesting_read`, and `signature_resolution` as `"type-names-v2"` or null. Null is only valid without examined members, references, call edges, or field accesses. The historical bare-name comparison mode is removed. Call edges and field accesses require `target_row_resolved`. #11177 #10952 #11334 PR 10992.
- Recreate JavaScript and Electron captures missing runtime `scripts.parse_failed_total` or active Electron `parameters.resolved_paths`. Application analysis requires `statistics.skipped_javascript_files` and `summary.protocol_registrations`. Original-source and module-edge links require `source_index` and `declaration_index`. #10958 #10990.
- Recreate browser captures using the current producers. Source-map items require `effective_url`, invalid maps require `response_identity`, and mapping rows require `source_index` and `declaration_index`. WebMCP declarations require `schema_property_names_coverage`. Storage results require `content_fingerprints`, `fingerprint_algorithm`, and `fingerprints_complete`; IndexedDB schema fingerprints require `projection_version: 2`. Link rows require `context_url` and `context_scope`. PR 10991 PR 11002.
- Browser page inspections require accessibility states, script `frame_id`, and worker `opener_target_id` and `parent_frame_id`. Web-bundle captures require `capture.target_origin`. Scenario network rows with a null redirect predecessor require `redirected_from_transaction_state`. In page network requests, include `redirects: []` when there are no redirects. DOM snapshots require `node_value_length_unit`, and redirect timeline rows require `redirect_response`. Recreate captures before comparing them, including inline inspections. Re-import reference sources so every `exclusions[]` row carries `entry_kind`, using the explicit unknown kind where applicable. #11344 PR 11014 PR 10897.
- Recreate PCAP Evidence with `dns_queries[].query_labels_hex` and explicit tshark/capinfos identity fields. Recreate desktop state Evidence with `effective_view_policy.sqlite_view_bytes`, SQLite Evidence with `worker_timeout_ms`, and Dart AOT Evidence with `string_pool.policy`. PR 10879 PR 10886.
- Recreate Android packages, component views, and reference observations with component declaration facets, `target_definition`, and `direct_invokes_coverage`. Declaration coverage and counts drop `unknown`; manifest views declare `facet: "manifest"`. JNI failures with kind `integrity` require `integrity_check`. #11624 PR 10904.
- Recreate native Evidence for Mach-O encryption, malformed slice causes, import facts and symbol `runtime_name`; ELF import/export encoding and export visibility; value-flow `limits`; load-image permissions and relocation symbols; Swift `type_reference_kind`; and GPU `amd_target_metadata`. Update strict readers for removed legacy values such as unknown ELF export visibility and `modinfo_field_exceeds_limit`. PR 10946.
- Recreate inventory Evidence missing ESP `format_metadata.flash_dump`, PE signer observations missing `unsigned_attribute_oids`, and firmware inspection or extraction results missing `analysis_timeout_ms`. #11595.

Full contribution record: 1589 commits and 1383 merged PRs.

## 6.9.0 (2026-11-11)

### Highlights

- Build and test desktop tasks from recorded application state, including downloaded Linux apps, reusable build computers and multiple tasks per capture.
- Inspect more shipped artifacts offline: standalone application bundles, embedded firmware, NTFS acquisitions, API contracts and V8 code-cache containers.
- Keep native and runtime investigations grounded in retained Evidence, with paged results, explicit coverage and recoverable resource limits.

### Changes

- Analyze targets and create private runtimes on fixed local ReFS volumes as well as NTFS, preserving persistent ACL, file identity, snapshot and cleanup checks. #10086. Thanks @QianNangong.
- Capture, export and witness desktop tasks inside a build computer; keep an agentenv computer available through MCP and prepare a build host from one command. #8954, #9041, #9045, #9049, #9199. Thanks @earakely-scale.
- Install desktop apps from SHA-256-pinned AppImages or upstream archives, retain selected package dependencies, and isolate explicitly declared build secrets. #9215, #9112, #9225. Thanks @earakely-scale.
- Choose seed/end checkpoints, open seed documents at launch, build several tasks from one capture, and evaluate unreadable app state through headless checks or a screen judge. #9037, #9054, #9216, #9217, issue #9676. Thanks @earakely-scale.
- Read gzip and XML desktop documents and draft assertions for nested fields, attribute text, child text and member counts. #9050, #9111, #9114, #9132, #9185. Thanks @earakely-scale.
- Inventory and extract .NET single-file, Bun standalone and Deno compile executables, with caller-selected entries and output destinations. #3787, #4031, #6998, #8527, issue #2352, issue #3490. Thanks @gensokyo-dev, @jsk1004ha, @matbrgz, @mvanhorn, @Rinkia, @Zhong-fan.
- Read UnityFS bundles, Godot 3 PCK archives, WeChat mini-program packages, Zstandard ZIP members and classic iNES regions. #7699, #7781, #8148, #7780, #2816. Thanks @blankym, @gensokyo-dev, @ShuaixinHuang, @XiaoBinGan, @Zhong-fan.
- Inspect and extract Intel HEX, Motorola S-record, U-Boot uImage/FIT, ESP flash, UF2 and DfuSe firmware regions while retaining their container declarations. #7136, #7234, #7771, #7498, #8228, #8230. Thanks @555aaditya, @Entrpi, @gensokyo-dev, @iamcipherdev.
- Inventory offline NTFS MFT records and paired USN journal acquisitions; retain source names, journal-version coverage and verified extension-attribute ownership. #9911, #9914, #9957, #10006, issue #9867. Thanks @2SinceJuly, @gensokyo-dev, @jayykernel, @N0zoM1z0.
- Inspect V8 code-cache headers and retained byte patterns without executing the cache; report Electron cachedData boundaries and custom URL protocol registrations. #8993, #9501, #2978. Thanks @2SinceJuly, @gensokyo-dev, @UnknownHacker1, @XiaoBinGan.
- Inventory local OpenAPI operations and GraphQL SDL fields/references; compare static JavaScript endpoints with HAR observations. #9104, #9140, #9090, issue #3591. Thanks @gensokyo-dev, @Y0UW1SH.
- Import saved Playwright v10 trace Evidence, page scenario summaries, reuse saved response values across steps, and validate browser scenarios offline. #9127, #7120, #7267, #7343, issue #5488, issue #6167. Thanks @debavelaerel, @earakely-scale, @gensokyo-dev, @jayykernel, @kaoru0822-kitauji, @z2Ace0107.
- Replay captured environment writes, including variable member sets, sorted creates, references, toggles and subsequent reads that explain the resulting state. #7260, #7274, #7332, #7539, #7600. Thanks @earakely-scale.
- Apply selected R8 mappings, inspect Android manifest component declarations, link static JNI candidates and trace callers of external DEX methods. #7456, #7379, #7472, #8154, issue #4448, issue #6329, issue #6403, issue #7811. Thanks @555aaditya, @coygeek, @gensokyo-dev, @harshjohiya, @jayykernel, @Rinkia, @xu91102.
- Expose managed field defaults, project retained member views, suggest Unity managed members and retain IL2CPP v108 header/string Evidence. #8015, #7968, #5511, #9925, issue #7282. Thanks @379061296, @8rulerstar, @dhruvac29, @Entrpi, @gensokyo-dev, @Henglie, @kaoru0822-kitauji, @ShuaixinHuang, @XiaoBinGan, @xu91102.
- Report ELF/PE/Mach-O hardening, per-slice Mach-O encryption, initializer/finalizer functions and ELF function ranges recovered from unwind tables. #8524, #5359, #9574, #9585, issue #4306. Thanks @chordpli, @coygeek, @gensokyo-dev, @mvanhorn.
- Read Linux core-dump process/mapping notes, kernel version/configuration data and Android ELF identity notes; join Apple IPS images to admitted Mach-O slices. #8830, #9573, #9502, #9570. Thanks @2SinceJuly, @mvanhorn, @rishikeshgowdakk, @saariuslystoned.
- Open native extension/framework/XPC/plugin bundles, retain LLDB source coordinates and recover bounded Go string literals from pointer/length headers. #8117, #2800, #9206. Thanks @kaoru0822-kitauji, @matbrgz, @saariuslystoned.
- Reuse Ghidra projects through verified copies and checkpoint owned Programs across sessions; add Windows P0 DOS MZ and RISC-V ilp32 admission. #7236, #9236, #7144, #8229, issue #1048. Thanks @akushonkamen, @corysutyak, @dark13b, @Entrpi, @gensokyo-dev.
- Retry failed Kuna or directory decompiles independently and preserve stored pointer references and decompile-export source facts. #8793, #8811, #8851, #8805.
- Read selected Evidence records and discover missing links without transferring whole bundles; aggregate retained comparison references and compare artifact inventories. #8528, #8633, #8267, #7869, issue #7678, issue #8214, issue #8307, issue #8454. Thanks @Entrpi, @gensokyo-dev, @kaoru0822-kitauji.
- Page retained native observations, procedure/instruction references, feature traces and batch decompile summaries instead of repeating complete results. #7134, #7146, #8585, #8588, #8591, #8594, #8629, #8631, issue #8498, issue #8510. Thanks @gensokyo-dev, @kaoru0822-kitauji.
- Expose guided workflows and installed guidance search through CLI/MCP, recover from common argument-name mistakes, and support CSV/TSV analysis views. #6995, #6996, #8305, #8649, #7254, issue #2146, issue #5482, issue #6916, issue #6918, issue #8290. Thanks @coygeek, @Deepak-Kambala, @gensokyo-dev, @HarsH-1877, @jayykernel, @kaoru0822-kitauji, @pablodiazjorge, @Tapraj-Pathak.
- Select MCP tool families and compact output schemas; refresh provider candidates without switching and inspect provider-selection/release-verification diagnostics. #7228, #7218, #8487, #8485, #9171, #9603, issue #2512, issue #3246, issue #8403, issue #9134, issue #9136. Thanks @0xLLVEL, @2SinceJuly, @akshad-exe, @codebuff-team, @gensokyo-dev, @Henglie, @phucicb-hub, @wu546526.
- Add non-executing process-scenario dry runs, opt-in command timings and caller-selected reference-source exclusions. #8469, #7042, #2630, issue #2443, issue #5484, issue #8398. Thanks @2SinceJuly, @dhruvac29, @gensokyo-dev, @jayykernel, @matbrgz, @trackoor, @YunzhouLi-hub.
- Make resource-budget failures actionable across CLI/MCP and read per-call limits from the selected operation snapshot. #9706, #9889, issue #9881.
- Ship self-contained Claude Code/Codex plugin installs and a Cursor Marketplace plugin; add CodeBuddy and LM Studio setup registration. #7514, #9878, #2492, #8611, issue #2490. Thanks @cainiao1992, @cpruijsen, @GamerDubz, @gensokyo-dev.
- Inspect Windows Shell Link files and qualify recognized Python 3.14/3.15 pyc headers; choose Rizin decoder and map address for one-shot commands. #7859, #8927, #8991, issue #8206. Thanks @Entrpi, @mvanhorn, @XiaoBinGan, @xuanhieu.
- Register REA with Cline through its native MCP client settings during setup. #10128, issue #10127. Thanks @bramrahmadi.

### Fixes

- Keep UnityFS directory and payload reads within the declared bundle, reject undersized declarations, and prevent appended bytes from replacing the inventory or increasing its work budget. 58a0511660.
- Validate runtime configuration before doctor reports readiness or registration writes files; preserve the source of malformed stored settings and proposed overrides. #10102.
- Retry owned inspection descriptors before fresh process queries, preserve physical failures alongside cancellation, and retain cleanup authority until release succeeds. #10113, #10141, #10109.
- Keep distinct linker-map occurrences when source-map declarations overlap, including path spellings that normalize to the same location. aa017c61ff, f668c86271.
- Preserve remote OpenCode registrations and Hermes YAML anchor consumers instead of treating REA-like text as proof of local ownership. #5152, issue #3325. Thanks @coygeek, @gensokyo-dev, @xu91102.
- Reject malformed UTF-8 CDP discovery replies, preserve partial Playwright-import Evidence, and retain initial child scope when replaying WebMCP scripts. #4524, #9543. Thanks @Afloat16, @Plastic-time.
- Report unsupported filesystem paths and host-capacity failures at the responsible adb input boundary; retain local filesystem error provenance. #6188. Thanks @chordpli.
- Preserve uncertainty when JavaScript alias walks exhaust their budget, keep unisolated program-var routes unknown, and analyze first-party code before dependencies. #9387, #6778, #9341, issue #8201, issue #9321. Thanks @gongfpp, @mvanhorn, @Rfxan, @xuanhieu, @yaneyba.
- Resolve relative ESM backslash paths and exported/computed initializers; reject TLS versions and child-process literals Node itself refuses. #4323, #5387, #9557, #9594, issue #4269. Thanks @6eanut, @ahmed-husssain, @coygeek, @XiaoBinGan.
- Validate PE certificate alignment, name structures and RDN grouping, and distinguish legacy Windows targets before PE header admission. #9276, #9625, #10048, #10070, issue #10003, issue #9946. Thanks @AixSxT, @coygeek, @gensokyo-dev, @N0zoM1z0, @ShuaixinHuang, @wunianze666-netizen.
- Retain UTF-8 ZIP names in desktop exports, resolve nested desktop-entry IDs, and preserve reader inspection failures. #9431, #9563, #9773, issue #9449, issue #9558, issue #9766. Thanks @2SinceJuly, @ShuaixinHuang, @xu91102.
- Report the actual link-time kernel banner, list ELF initializers in images with COPY relocations, and leave cross-code-page shortcut-icon comparisons unknown. #9690, #10084, #9691, issue #9688, issue #9689. Thanks @Plastic-time, @thunderq10.
- Retain actionable debugger/provider failures: reconnect stale JEB MCP sessions, preserve GDB inferior-TTY checks, and report invalid IDA regex syntax. #3754, #5539, #9544, issue #5099. Thanks @akushonkamen, @coygeek, @flitzrrr, @Plastic-time.
- Keep missing native call-input bindings and exhausted MCP discovery pages distinct from absence. #10088, #10017, issue #8358, issue #9995. Thanks @coygeek, @gensokyo-dev, @N0zoM1z0.
- Preserve admitted EVM and pwntools replies and completed SQLite member facts through acquisition/finalization failures. d77cf61, e813c4c, 669e617.
- Attribute keyed-archive errors to the archive argument, distinguish launcher failures from registry errors, and validate capture limiters before starting work. #7731, #7843, #7947, issue #7292, issue #7597, issue #7630, issue #7638. Thanks @coygeek, @gensokyo-dev.
- Preserve unknown CDP coordinates and prior-hop response facts, deduplicate scenario guidance and recognize AppKit cell ownership. #7842, #7807, #7933, #7916, issue #7342, issue #7426, issue #7434, issue #7681. Thanks @coygeek, @gensokyo-dev.
- Read legacy Erlang atom tables correctly, exclude Harmony symlinks from unavailable files, and preserve uncertain JavaScript with-scope member writes. #7844, #7886, #7914, issue #7418, issue #7545, issue #7602. Thanks @coygeek.
- Preserve known artifact metadata without hashes, report missing Ghidra project programs as configuration errors, and retain unbacked file-offset diagnostics. #7932, #8222, #8308, issue #7341, issue #8216, issue #8244. Thanks @coygeek, @kaoru0822-kitauji, @macjayz.
- Scope Hopper recovery to the caller lifetime and preserve Mach-O host-slice, Godot digest, browser-resource and selected-slice distinctions. #9905, #10016.
- Retain partial OpenAPI Evidence, reject unrepresentable adb activity arguments, and preserve worker, Frida and owned-command failure/cancellation facts through cleanup. #9908, #9918, #10055, #9963, #9964.
- Decode escaped HAR, qlog and Playwright JSON strings without retaining the fragmented strings that inflated decoder heap usage. #10139, issue #10132. Thanks @fcumaoglu, @mecrimino.
- Preserve physical web-worker launch failures as the primary error when cancellation overlaps; retain cancellation separately from the exact launcher observation. #10145.
- Classify adb wireless-debugging mDNS serials as TCP while preserving USB precedence and unknown device kind. #10134. Thanks @rudycelekli.
- Normalize lipo’s i386 CPU spelling before Mach-O slice selection and recognize the `__chk_fail` FORTIFY handler import. #10136, #10036, issue #10025. Thanks @2SinceJuly, @coygeek, @rudycelekli.
- Retain process CLI cleanup owners until delivery, preserve known local retry leases alongside unknown prior cleanup, and align lifecycle boundaries with tagged cancellation facts. #10147. Thanks @wunianze666-netizen.
- Count only syntactically valid CSP nonce/hash sources when reporting browser policy. #10135. Thanks @rudycelekli.
- Reject ELF tables inside the declared header and unmatched NT_FILE mapping pathnames; keep PE imports within their declared directory bounds. #10133, #10138, #10044. Thanks @rudycelekli, @ShuaixinHuang, @wunianze666-netizen.
- Classify private nested Swift types by their own kind rather than their enclosing declaration. #10085, issue #7501. Thanks @BeqaKs, @Rinkia.

### ⚠ BREAKING CHANGES

- Settings clients must replace `effect`, `rea_restart_required`, `restart_required` and `restartRequired` with `update_mode` (`runtime`, `restart`, `parameter`) and `pending_restart`. Parameter-supplied limits cannot be changed by the runtime setter; restart-mode values retain their startup value until restart. #9885, be20bdfb26f7, aee1178839dd. Thanks @gensokyo-dev, @N0zoM1z0.
- Process and desktop callers must inspect `details.secondary_failures`/`secondaryFailures`: mixed batches keep physical/provider failures primary and retain typed cancellation with its original cause. Retained descriptors can produce `cleanup_incomplete`; follow the returned recovery instead of treating it as ordinary cancellation. Custom adapters must consume owner-issued inspection/sampling facts and retain their cleanup scopes until release succeeds. #10141, #10113, #10109.
- `rea mcp add --command` now accepts a local stdio launcher only: HTTP(S) executable URLs are rejected before settings writes, and package acquisition is removed. Configure remote transports in each client’s native settings and install/select the local launcher before registration. #10102.
- Runtime-instance graph identities now require `identity.capture_evidence_id` in addition to the capture digest and runtime key. Node IDs digest that identity, so regenerate reconciliation Evidence and rebuild node-keyed lookups even when the digest and runtime key are unchanged. #10063.
- Retained process symlinks require their stored target bytes; recapture legacy observations that only described a link without retaining its target. #10082.
- Function dossiers must record Swift literal inventory and its omissions together. Regenerate one-sided observations through a canonical provider; both-absent unsupported observations remain valid. #10068.
- Conformance manifest schema v2 separates exact string markers from fragments and rejects the old ambiguous `strings` field. Regenerate unversioned fixtures with `npm run build:fixtures`. #9977.
- Unavailable native/BEAM/Go/Rust view collections return `items.rows: null`, `coverage.status: "unavailable"`, `coverage.total: null` and `coverage.exhausted: false`; recorded empty collections still return `rows: []`. Refresh schemas, stop paging unavailable data and inspect `unknowns`; older saved views retain their recorded facts. #9893, #8291, issue #8276. Thanks @Xinglan233.
- Desktop witnessing requires the current generated verifier: re-export old bundles using their original Evidence/task inputs. Pre-6.9 captures missing required `state.baseline_non_files` are rejected before state inspection, drafting or export; capture the application again to obtain contemporaneous SQLite member facts. #9898, #9470.
- New browser captures record `save: []` for request actions that save nothing, changing scenario/Evidence digests. Keep historical digests with historical captures and use freshly recorded digests for new ones. #9896.
- Selected SQLite rows require `row_offset` and `next_row_offset`; `rows.order` is `rowid`, `primary_key` or `unspecified`. A null next offset means either no continuation or no stated order: an unordered sample can still have `truncated: true`. Inspect both `order` and `truncated` before concluding the sample is complete. #9331, issue #8234. Thanks @2SinceJuly, @555aaditya.
- Windows entropy Evidence now uses the admitted filesystem path spelling, so fresh analysis of a differently cased caller path can change `evidence_id`. Invalidate or re-key cached associations against the fresh Evidence, retaining old IDs only for their original observations. #9393. Thanks @HusnainMaroof.
- `caller_input_paths` values may be ordered arrays of strings as well as strings. Update strict consumers to preserve repeated selections. #9626, #9624.
- `observe_javascript_runtime` adds required `execution_context_id` fields to scripts and contexts. `context_key` is an opaque capture-local lifetime identity, not a reusable protocol ID, and Evidence identities change. Refresh schemas and recapture when new lifetime associations are needed. #9471, issue #3382. Thanks @coygeek.
- Refresh cached `inspect_address_context` schemas: unavailable facets may carry typed input or resource-constraint errors while successful sibling facets remain available. #8444, #8424, #8419.
- `analyze_function`/`trace_native_values` require `native_value_flow.limitations` on available and unavailable variants. Ghidra memory effects cover explicit high-p-code `LOAD`/`STORE` operations only; empty effects do not prove no memory access. The `value_flow_effect_scope` profile commitment invalidates older snapshots: retain embedded historical Evidence, reopen without the snapshot and save a fresh one. #8651.
- Ghidra byte searches require `skipped_overlays`; loaded overlays no longer count as not loaded, and adjacent initialized blocks are searched with explicit coverage. Reopen targets and save fresh analysis snapshots after the profile/search-policy changes; historical Evidence stays importable. #8608, #8376, #8840, issue #8374, issue #8563, issue #8607.
- `compare_functions` adds `function_match.method: "same-evidence"` when both inputs authenticate to one Evidence ID and entry comparison is unavailable. Accept the new matched variant, retain unknown dimensions and do not infer complete equivalence; one observation cannot have contradictory changed dimensions or hashes. #8442, issue #8367.
- Kuna `analyze_function` can return `native_value_flow: {available: false, reason, limitations}` instead of null. Check `available` and preserve the provider reason; null means procedure-scoped unrecorded unknown, not confirmed absence. The workflow-profile digest changes: older trace Evidence remains history but must be rerun to satisfy current replay. #8785, issue #8783.
- The opt-in hot/cold MCP catalog no longer preloads `inspect_analysis_view`. Discover it before use or batch it with its producer; the default full catalog remains available. #9151. Thanks @gensokyo-dev.
- `batch_decompile` and retained batch views now use `items[].status: "unavailable"` with `reason: "no_pseudocode"` for null pseudocode, replacing the former `error`/`capability_unavailable` item. Empty or non-text values remain `status: "error"` with `unreadable_output`. Both count toward `failed`; preserve item limitations and accept historical error items. #8737, issue #8736.
- `import_evidence_bundle`/CLI `evidence-import` now reject snapshot-shaped JSON with `invalid_request` instead of `evidence_integrity_mismatch`. Restore it with `open_binary.snapshot_path` or a compatible CLI `--snapshot`; bundle imports require a canonical bundle from `export_evidence_bundle`. #8867.
- REA-launched Chromium keeps its sandbox. If launch fails on root/container hosts, first enable host sandbox support, such as a suitable non-root user or namespace/setuid facilities. The explicit `REA_BROWSER_NO_SANDBOX=true` fallback disables Chromium’s sandbox and does not establish an REA isolation boundary. #8738, issue #8722. Thanks @chordpli, @hkeysai.
- Fresh objdump Evidence changes provider identity from `gnu.objdump`/`GNU objdump` to `{id: "objdump.command", name: "objdump command", version: null}`; launch errors use the same ID and architecture-list subjects may be null. Update provider-keyed caches/readers and retain the selected executable parameters without assuming GNU semantics; historical Evidence stays readable. #8824, issue #8823.
- Kuna verification policy is separate from analysis identity. Earlier snapshots and resumable directory exports are incompatible even with the same executable. Preserve old files, reopen without the snapshot and save a fresh one or choose a new export directory; the Kuna guide explains extracting/importing embedded Evidence as history. #8699.
- `inspect_analysis_view` rejects mismatched native parent predicates with `invalid_request` at `source.predicate_type`: function/inventory/observation views require `rea.analysis`, and matching views require `rea.native-function-matching`. Select the original correctly typed Evidence or rerun its producer; patching an existing predicate invalidates its identity. #8451.
- `trace_feature` can succeed when xrefs exist but owner lookup is unavailable. Accept `references[].containing_procedure.status: "unavailable"` with provider/reason fields instead of requiring a `found` member, and inspect `residual_unknowns`; `truncated: false` does not establish resolved ownership. #8368.
- `close_binary` retains investigation records; use `reset_investigation` to clear them. Cross-process recovery requires an explicitly acknowledged Evidence-bundle checkpoint. #8361, issue #8347. Thanks @gensokyo-dev.
- `compare_functions` adds the matched `function_match.method: "same-entry"` variant with required `entry_address` when authenticated artifact, architecture, mapping, slice and entry commitments agree despite a rename. Refresh schemas and keep name/identity changes separate from entry correspondence. #8263, issue #8213. Thanks @gensokyo-dev.
- `inspect_native_load_image` NativeAOT `metadata_recovery` uses a status-discriminated union: complete reports require `reason: null`; partial/not-applicable reports carry `{code, ...}` instead of prose reasons. Branch on codes and their fields while preserving historical/optional-extension strings. Invalid budgets now produce typed input/resource errors. #8053.
- `trace_javascript_semantics` adds `influences` edges and moves direct literal-argument seeds from call-site to expression nodes. Relevant unknown dependencies can change `found` to `partial`: handle that status and inspect unknowns. Reanalyze retained application graphs to obtain the new edges; old graphs stay readable. #7939, issue #7500. Thanks @Rinkia.
- `inspect_managed_members` changes `signature_resolution` from `type-names-v1` to `type-names-v2` and appends readable names to signature operands, such as `class:4 (Fixture.Program)`. Branch on the resolution version, accept annotated v2 strings and preserve historical v1/null displays. Signature digests are unchanged; `InternalCall` methods remain runtime-provided boundaries. #5309, #9547, issue #5149. Thanks @elricfd, @gensokyo-dev, @ln-bodicherla, @Plastic-time.
- MCP calls default to 1,024 combined array elements/object members; excess input is rejected before dispatch with nonretryable `resource_constraint`, `resource: "transport"` and `reported_limits.max_input_elements`. For larger inline calls, set `REA_MCP_MAX_INPUT_ELEMENTS` to a digit-only positive decimal safe integer (1–9007199254740991) and restart, or select retained/file inputs. Fractional/exponent spellings are invalid; inputs are never truncated. #7905, issue #7882. Thanks @gensokyo-dev.
- `inspect_macho` text names/paths can be null for non-UTF-8 bytes, with `name_bytes_hex`, `segment_bytes_hex` and `path_bytes_hex` alternatives; unsafe numeric sizes/offsets/alignments can be null with exact companion fields, and delayed-init `options` are numeric. Refresh schemas and preserve these facts; absent byte fields in older Evidence remain unrecorded. #7952, issue #7391. Thanks @coygeek.
- Environment file-source errors move from the generic `evidence` issue path to `capture` for `environment-build` and `source.path` for environment bundle build/export. Missing/non-file/invalid UTF-8/JSON sources return `invalid_request` with `invalid_value`/`invalid_format` issues and `inspect_input_contract` recovery; repair the selected file. #7900, issue #7523. Thanks @coygeek.
- Selected unpaired UTF-16 surrogates now make TOON, Markdown, CSV and TSV output fail with `invalid_request` and a nonzero exit even after a successful operation; Markdown also refuses NUL. Use `--format json` or `--format yaml` to preserve these values rather than accepting substituted text. #7852, issue #7592, issue #7593. Thanks @coygeek.
- Reconstruction `evidence_bundle` inputs reject authenticated standalone records as `invalid_request` with field-level issues instead of accepting/misclassifying them as damaged bundles. Bundle-file import/export/comparison reports `invalid_request`/`invalid_input` with `details.reason: "wrong-kind"`. Supply a canonical bundle from `export_evidence_bundle`; tampered data remains an integrity failure. #7895, issue #7562. Thanks @coygeek.
- Environment coverage can use `method-replay` for non-GET safe reads. Clock-generating write plans without a global clock anchor now return `served: false`, `reason: "unknown-clock"` instead of being served. Extend reason handling and recapture usable start times/completed durations before replaying those writes. #7834, 63220edcc3b4, issue #7387. Thanks @coygeek.
- Ghidra returns `not-in-listing` for in-memory addresses lacking listed instructions or defined data, replacing the former `undecodable` interpretation. Accept the new status and recreate snapshots after the raw-profile change; retain old embedded Evidence as history. #7823, issue #7490. Thanks @Entrpi.
- `capture_process_scenario`/CLI process capture rejects `columns: 1` before target launch; update both initial terminal widths and every resize to at least 2. Sensitive interaction `data` is empty with `sensitive`/`input_bytes`, and raw echoes are redacted. Recapture both sides before comparing older private-input Evidence. #7848, #7804, issue #7582, issue #7782. Thanks @coygeek, @gensokyo-dev.
- Managed setup registrations bind the selected absolute runtime and REA entry script, including package-runner cache paths. Keep that installation available; unknown registrations need confirmed manual repair. Setup no longer returns `prewarm` or emits its progress events. c77735fa83a6. Thanks @gensokyo-dev.
- macOS Hopper launch paths/arguments reject double quotes, backslashes and line breaks before handoff. Select literal-safe prepared paths/loader arguments or a compatible provider. #7732, issue #7727. Thanks @gensokyo-dev.
- New JavaScript application graphs omit the derived package `renderer` property. Use `renderer_declarations` for source fields and package-load edges for the selected candidate; historical Evidence remains readable. 5cf7133f823b.
- Replace Cutter `--json=true/false` with `--json-output=true/false`; bare `--json` still selects CLI result formatting. Replace `rea compare-bundles` with `rea compare`; MCP `compare_bundles` is unchanged. 567ea4b1e8bb, 3515b262218f.
- JEB engine refusals report `execution_failure` rather than `unsupported_target`; inspect retained upstream diagnostics for recovery. c4cdb7658b0e.
- ASAR file occurrences may contain `unpacked: false`. Accept an optional boolean; absent historical fields remain unknown. 60834e391c3f.
- Non-loopback MCP HTTP binds require `MCP_ALLOWED_HOSTS` or `rea mcp --http --allowed-hosts`. Bundle names must be unchanged HTTP hostnames within the 63-octet DNS-label limit. #7172. Thanks @DeryFerd, @gensokyo-dev.
- `binary_session {}` is compact by default and omits provider availability diagnostics/remediation, target-support diagnostics/capabilities and tool-group surface/effects/annotations. Request `{"detail":"complete"}` for these facts and recovery guidance. #7127, issue #7109. Thanks @kaoru0822-kitauji.
- Native input errors now include `details.operation` and field-level `details.issues`. Supply a nonempty `trace_native_values.procedure`; CLI `trace-native-values` rejects an empty procedure before opening the target as `VALIDATION_ERROR` with `fieldErrors`, while MCP reports `invalid_request` at `procedure`. #7889, issue #7572. Thanks @coygeek.
- Readable JavaScript members that normalize to one logical path now stop `analyze_javascript_application` with `artifact_operation_failed`, `details.reason: "path"` and a partial inventory instead of selecting one occurrence. Inspect the inventory and analyze a copy without collisions; all-unavailable colliding sources remain unknown. #7864, issue #7626. Thanks @coygeek.
- `trace_web_module_imports` with an empty/relative `REA_BROWSER_EXECUTABLE` now reports `capability_unavailable` with `invalid_browser_executable` instead of `missing_browser_executable`, retaining `details.diagnostics.executable`. Set an absolute Chromium path; an unset selection still means missing. #7903, issue #7639. Thanks @coygeek.
- Unresolvable `import-reference-source` roots, capture scenario files and web-network capture/Protobuf descriptor paths (`ELOOP`/`ENAMETOOLONG`) now report `invalid_request`/`invalid_input` with responsible field/host-code issues rather than generic execution/unreadable-output failures. Repair the symlink chain or choose a shorter path. #7847, #7814, issue #7607, issue #7636. Thanks @Abelo9996, @coygeek.
- `close_binary` with `snapshot_path` on a profileless/archive target now returns nonretryable `capability_unavailable` instead of `evidence_integrity_mismatch`, writes no snapshot and leaves the session open. Export needed Evidence, then close again without `snapshot_path`. #7837, issue #7311. Thanks @coygeek.
- adb local-file refusals occur before device commands: missing/non-file/uninspectable `local_path`/`apk_path` and file-blocked `output_directory` return `invalid_request` with field issues/host codes; output-producing calls formerly used `unreadable_output`. Supply regular source files and a directory path whose parents are directories. #7885, issue #7549, issue #7550. Thanks @coygeek.
- Evidence writes failing with `EFBIG`, `ENOSPC` or `EDQUOT` now report nonretryable `resource_constraint`, `details.reason: "storage-limit"`, path and optional `system_code` instead of `execution_failure`/`io`. Raise file-size allowance or free space/quota before retrying; a failed staged-file cleanup remains `cleanup_incomplete`. #7887, issue #7573. Thanks @coygeek.
- PE signers add optional nullable `unsigned_attribute_oids`: fresh null means absent, an OID array means present, and omission in old Evidence is unrecorded. Unsigned attributes produce `coverage.status: "partial"` because nested signatures/timestamp contents remain undecoded; accept the new field and limitations. #7920, issue #7767. Thanks @Rinkia.
- Valid ASN.1 exceeding certificate nesting/OID allowances now returns nonretryable `resource_constraint` rather than `invalid_request`/`invalid_input`, with `max_asn1_depth`/`max_oid_bytes`. These format/resource bounds have no runtime override; retain the diagnostics and use an independently suitable parser when necessary. #9932.
- `trace_call_path`/`build_call_path` require discovery and observed-result fields in `search_scope`. An exhausted observed graph can still yield `goal_status: "unknown"` when provider discovery is incomplete. Refresh result schemas and workflow-profile expectations instead of equating graph exhaustion with complete discovery. #8443.
- `inspect_native_instruction` adds `containing_instruction` for `not-instruction-boundary` and `containing_data` for `data`, with address/extent/identity/provenance. Accept these facts; omission in old Evidence is unrecorded. The Ghidra profile changes: reopen and save a fresh snapshot. #8777.
- `trace_native_values` adds required `page_truncated` and tagged `traversal` coverage. `truncated` combines page omission with traversal truncation; exactly filling a budget alone no longer proves truncation. Inspect page coverage before fetching another page and traversal reason before raising budgets. #8309, issue #8283. Thanks @kaoru0822-kitauji.
- `batch_decompile.addresses` has a separate hard ceiling of 20,000 entries. Split larger batches into calls of at most that size; increasing the configurable MCP transport allowance cannot remove this operation limit. #5937, issue #5930. Thanks @dakjdakd.
- `close_binary` can retire the target while retaining cleanup owners: `cleanup_incomplete` may have `recovery.kind: "retry_cleanup"` despite `retryable: false`. Keep the same connection open and call `close_binary` again without `snapshot_path` to retry owned cleanup. #8329, issue #8211. Thanks @kaoru0822-kitauji.
- Unconfirmed cleanup in `inspect_address_context`, `get_call_graph` or `trace_call_path` now produces tool-level `cleanup_incomplete` rather than a successful partial result or cancellation. Keep admitted partial Evidence and follow the returned same-session cleanup recovery. #8417, #8516, issue #8369, issue #8416. Thanks @kaoru0822-kitauji.
- `inspect_ntfs_journal` omits detailed `mftMetadata.record_headers` by default and leaves continuation at the first omitted record. Select `mft_record_limit` from 1 to 32 when those details are needed; inventory counts and explicit coverage remain inline. 1a8a9b749a. Thanks @gensokyo-dev, @N0zoM1z0.
- Desktop state directories now use `application.state_directories[].exists_at_start: null` plus `existence_error` when inspection fails (for example, access denial). Accept the tri-state field and preserve unknown instead of treating it as absence. #9899.

Full contribution record: 1848 commits and 1073 merged PRs.

## 6.8.0 (2026-10-25)

### Highlights

- Build local agent environments from network captures, browser scenarios, or a prompt, then serve derived reads and evidence-gated writes and compare them with fresh application captures.
- Inspect more shipped formats, including GPU code objects, BEAM, Python bytecode, Unity IL2CPP metadata, Godot PCK, PyInstaller, Node.js SEA, devicetree, and additional PE/ELF tables.
- Keep large investigations focused with retained summaries, selected fact queries, configurable recovery limits, and row-oriented CLI exports. Complete Evidence remains available.

### ⚠ BREAKING CHANGES

- **Function analysis:** `analyze_function` now defaults to a retained summary. Set `detail: "complete"` for the previous inline dossier; the CLI retains its complete default and requires `--evidence_output` when selecting a summary. #5660. Thanks @CryptoJones, @gensokyo-dev, @RishTheFish21.
- **Accessibility:** Accept JSON numbers and booleans in node `value`, alongside strings and null. Update consumers that previously assumed text-only values. cc90771, #6759, #6467. Thanks @coygeek, @gensokyo-dev, @mvanhorn.
- **JSON Lines:** `--format jsonl` now emits object-collection rows followed by a `$rea: "jsonl/v1"`, `type: "metadata"` record; scalar selections and unsupported reports are refused. Parse control records separately, select a single supported collection when necessary, and use `--format json` for the previous whole-document output. See JSON Lines framing. #5629, #5487. Thanks @gensokyo-dev, @jayykernel, @vijaykiran06.
- **Interface Builder:** Keyed-archive graph identities use decimal table UIDs instead of authored `objectID`/`object-id`. Treat authored IDs as attributes and update persisted graph lookups; ibtool and native NIBArchive identities keep their source semantics. 6fbe67d.
- **Frida:** `instrument-with-frida` JSON returns the canonical Evidence directly. Read `normalized_result.cleanup_error` instead of the former top-level wrapper field. 48f700e.
- **Reconstruction proof:** ID-array proof records no longer establish verified or ready ledgers. Supply implementation/revision bindings and individual claim outcomes; handle inapplicable, unavailable, and failed proof diagnostics. f8b65e7.
- **Mach-O imports:** Handle a null import `name` when identity is ambiguous; use `raw_name` and `name_status` to distinguish observed expressions from exact symbols. 5d0d243, 169512a.
- **Node.js:** Use a runtime satisfying `^22.23.4 || ^24.22.1 || >=26.12.1`; Node 23 and 25 are unsupported. Upgrade Node before installing or updating REA; the installer does not upgrade it. #6315, #6283. Thanks @GamerDubz, @gensokyo-dev, @ShikamaruNaaraa.
- **Browser storage:** Historical hashed storage remains readable, but comparisons stay unknown until both captures are recaptured in the new representation. #6341, #6289. Thanks @coygeek, @gongfpp.
- **Environment serving:** `environment-serve` serves derived state by default, including write tools whose effects are confirmed by recorded evidence. Use `--replay-only` for stateless replay of manifest tools. Read stop-summary `state` instead of `state_evidence_id`. #5351, #6158. Thanks @earakely-scale, @gensokyo-dev, @kaoru0822-kitauji.
- **MCP schemas:** Input advertisements default to compact. Set `REA_MCP_INPUT_SCHEMA_PROFILE=full` for complete advertised guidance and nested constraints. #5975. Thanks @gensokyo-dev.
- **Browser console arguments:** Accept null `argument_types` and `text_capture.status: "unavailable"` when the protocol argument inventory is omitted or malformed; preserve that uncertainty. #6016, #5934. Thanks @coygeek, @kaoru0822-kitauji.
- **Reconstruction summaries:** `summary.by_evidence_authority` is keyed by Evidence authority; read the former source-state counts from required `summary.by_source_state`. Regenerate ledgers whose closure digests depended on the old projection. #5875, #5838. Thanks @coygeek, @kaoru0822-kitauji.
- **Swift bindings:** Conformance `type_name` and `protocol_name` may be null; consume typed `type_binding`/`protocol_binding` evidence. Replace the former Objective-C-specific import-binding type/schema with `MachoImportBinding`. d0067ba.
- **WebSocket frames:** Accept null opcodes and preserve unknown frame facts; numeric opcodes are restricted to the four-bit protocol range. 0bc2b42.
- **Resource-only inspection:** Evidence subjects and executable digests may be null. Use `resource_root` and each resource's reported provenance instead of requiring an executable target. 6a6adf7.
- **Browser timestamps:** Console and session-timeline timestamps may be null when the protocol supplies no finite/comparable time. Keep unknown time explicit in sorting and comparisons. 690fc51, 2a0410f.
- **Reference sources:** Read failed root enumeration from `rootFailure` rather than a synthetic failed child at `"."`; preserve the top-level source-graph limitation. 6296fdf.
- **Filesystem capture:** Accept `entry_unavailable` and `identity_changed` enumeration omission reasons in addition to the previous reason literals. c85b44e. Thanks @rudrakshagarwal4200-ai.
- **APK locales:** Replace numeric legacy selectors such as `es-r419` with `es-419` or `b+es+419`. Two-letter regions remain supported. 29910d1. Thanks @mertkayacs.
- **XML plist scalars:** Recognize `$plist_type: "unknown"` and read `element`, `literal`, and `reason`; unresolved XML scalars use this wrapper instead of the former real/null unknown marker or malformed scalar prefixes. Supported extended UTC years preserve their timestamp. 3537e58.

### Changes

- **Binary layouts:** Inspect ELF32 i386, little-endian ARM, and little- or big-endian MIPS `EXEC`/`DYN`/`REL` layouts on Linux x64 using a caller-supplied pwntools environment. #7052, #6934. Thanks @roblennon, @salmanalmutairi1.
- **Agent environments:** Project network captures and Evidence files into manifests, preserve template path pairs and positions, export AgentEnv bundles, and serve manifests as replay environments. #4954, #5293, #5664, #4999, #4975. Thanks @earakely-scale, @gensokyo-dev, @kaoru0822-kitauji.
- **Capture to environment:** Build environments from browser scenarios or a prompt, extract the initial observed state, and compare the environment with application probe captures. #5182, #6946, #5319, #5699. Thanks @earakely-scale, @gensokyo-dev, @kaoru0822-kitauji.
- **State-backed tools:** Render read filters, search, sorting and paging from state; apply confirmed write effects with broader state targets and recording-based write admission. #5352, 293832b, #5800, #5787, #5600, 5375ff0, #6169, #6385, #6897. Thanks @earakely-scale, @gensokyo-dev, @kaoru0822-kitauji.
- **State learning:** Model application-assigned values, preserve view-specific clock spellings, learn write clocks from scenario timing, derive fields, and learn creates across sorted arrays and referenced entities. 7ec9b6e, #6136, 957bcfa, #6138, #6967, #7025, #7034. Thanks @earakely-scale.
- **Recorded writes:** Serve creates whose compatible read-backs add omitted fields or express timestamps at a different precision, and whole-object updates that regenerate observed slugs or modification times. Conflicting observations still withhold writes. State views and bundles carrying the new read-back data need REA 6.8.0 or later to serve. #7080. Thanks @earakely-scale.
- **Native investigations:** Page native inventory summaries, match functions across builds, export pseudocode to resumable directories, and select objdump disassembly by symbol. #5378, #5390, #6170, #5171, #4249, #5343, #5159. Thanks @coygeek, @CryptoJones, @gensokyo-dev, @kaoru0822-kitauji.
- **Engine workflows:** Bound a single Ghidra decompilation without closing its session, analyze GameCube/Wii DOL executables, and inspect static CUDA/HIP code objects. #5662, #6240, #5813, #5340, #5345. Thanks @arielfikru, @coygeek, @gensokyo-dev, @RishTheFish21.
- **PE/ELF:** Inspect export tables without an engine, PE imports/delay-loads, Authenticode certificates, TLS callbacks/load configuration, ELF notes, Linux kernel module metadata, and Zstandard section-name tables. #6278, #6509, #4830, #7008, #4837, #7010, #6987, #4057. Thanks @gensokyo-dev, @kaoru0822-kitauji, @mvanhorn, @Rinkia, @ShuaixinHuang.
- **Apple/native metadata:** Inspect IPS crash reports, decode Swift nominal declarations, and select universal Mach-O slices in Go/Rust metadata readers. #6511, #6257, #6219, #5341, #4102. Thanks @coygeek, @gensokyo-dev, @kaoru0822-kitauji, @mvanhorn, @Rinkia.
- **Packaged applications:** Triage desktop installation directories and inspect/extract Godot PCK, PyInstaller archives, and Node.js single-executable application blobs. #5207, #3634, afa5da7, #2433, #7000, #4399. Thanks @0xthearchitect, @coygeek, @gensokyo-dev, @mvanhorn.
- **Unity and managed code:** Inventory IL2CPP images/types/methods and metadata versions 24/27; read member names and literals, link native methods and generic instances, and export Ghidra seeds. Project managed call/field-access edges and page managed member summaries. #3807, #5326, 52d1a72, #5327, #5785, #6260, #5167, #3784, #5112, #4056, #5148. Thanks @8rulerstar, @alexlanghart, @elricfd, @gensokyo-dev, @jaelliot, @kaoru0822-kitauji, @Rinkia.
- **Android:** Inspect APK signing declarations and structured manifest components; report static-final DEX field values. e93e3b1, #4158, #5025, #6981, #4537, #6397. Thanks @Abelo9996, @BaaRai, @FerroLx, @gensokyo-dev, @sserrgo12.
- **Bytecode and firmware:** Inspect and query CPython pyc and BEAM facts, inspect flattened devicetrees, and attribute MMIO peripheral regions in native disassembly. #4826, #6928, #4833, #6943, #7009, #5348, #6922, #6938. Thanks @gensokyo-dev, @liziye627-design, @mvanhorn.
- **JavaScript:** Retain queryable static route inventories, link assignment values to writes, and accept source selections as a JSON array or file. #6019, #6206, #5029, #4772, #6193. Thanks @gensokyo-dev, @IvenKooLab, @jacobmalibiran, @JoshOsullivan-au, @kaoru0822-kitauji, @KJLavender.
- **Data inspection:** Decode selected protobuf/gRPC bodies, inspect GGUF/safetensors declarations, and produce byte-entropy profiles. #5031, #5603, #2331, #4986, #3323. Thanks @AayushJB03, @gensokyo-dev, @kaoru0822-kitauji, @KJLavender, @michaelkillgta, @mvanhorn.
- **CLI input/output:** Accept structured request documents on stdin and expose version/runtime output formats. Row-oriented JSONL exports use the migration above. #7040, #5486, #6530, 169512a, #5483. Thanks @Abelo9996, @ahmed-husssain, @CassieFox23, @DeryFerd, @eco-null, @ezrabrilliant, @GamerDubz, @gensokyo-dev, @gongfpp, @hifzabuildsai, @jayykernel, @mhamzasakhi, @pablodiazjorge, @Plastic-time, @raidnouredden-ux, @SandstromPL, @ShuaixinHuang, @Sriram-PR, @XiaoBinGan.
- **MCP and setup:** Add opt-in Streamable HTTP and FreeBuff setup registration. FreeBuff support first appears in 6.8.0; installed native FreeBuff loading and skill discovery remain unverified. #4955, #2736, #3243. Thanks @0xLLVEL, @codebuff-team, @earakely-scale, @gensokyo-dev, @kaoru0822-kitauji.
- **Recovery controls:** Adjust per-call WASM/SQLite/firmware deadlines, MCP startup budgets, regex matching deadlines/worker heap, capture decoder heap, ASAR header admission, Apple dispatch input, and the bridge request ceiling. MCP runtime limit recovery reports actionable settings. #5798, #5818, aa53c06, #5863, #6304, #6267, #6301, #6299, #6209, #6233, #6376, #7049, #5797, #5812, #5851, #6176, #3917. Thanks @gensokyo-dev, @jaychou813, @kaoru0822-kitauji.
- **APK output:** Set `string_tables_only` or CLI `--string-tables-only` to omit duplicate primary strings and avoid their output-capacity charge. 7c458f0, #4990, #4982. Thanks @gensokyo-dev, @kaoru0822-kitauji, @N0zoM1z0.
- **Retained analysis:** Reuse successful validation of authenticated immutable native/imported-JavaScript parents and captures. Query retained Go build identity, Rust dependencies, JavaScript source-to-bundle mappings, and native export facts without repeating full output. 8f7d12e, #4962, #5349, #5524, #5815, #6128, #6907, #4810, #5499, #5802, #6112, #6900. Thanks @gensokyo-dev, @kaoru0822-kitauji, @N0zoM1z0.
- **Compact results:** Use retained Frida/GDB/objdump summaries, omit redundant Ghidra raw results, and defer the analysis runtime during MCP catalog discovery. #5661, #5614, #5355, #4424, #5640, #5584, #5337. Thanks @coygeek, @gensokyo-dev, @kaoru0822-kitauji, @leeguooooo.
- **Analysis work:** Reuse Hopper literal-string records, JavaScript workers and captured prefix selections, Interface Builder validation and plist scalar schemas; bound stable reads to one snapshot buffer and avoid decoding omitted GGUF strings. #5017, #5819, 31de177, #5885, 85e38ac, #6966, #5781, #5010, #5855, #6954, #5774. Thanks @gensokyo-dev, @kaoru0822-kitauji.
- **Native scheduling:** Batch modern IDA callee lookups, schedule decompilation reads on demand, index NativeAOT type closure, and retain call-path ancestry once per visited node. 0c6fed9, 06fe7ee, ce61680, 5e4ec0f.
- **Selected processing:** Prepare CLI positional schemas only for the selected command, separate entropy reads from report resolution, prune typed-array reference escapes, index state-write cutoffs, decode only selected replay query values, and skip payload text during WAT framing. 315b234, #6950, #5139, #5350, 96ea32b, 70835d3, #5766, #6947, #5760. Thanks @galleonli, @gensokyo-dev, @kaoru0822-kitauji.

### Fixes

- **IPS report fields:** Preserve the recorded terminating process and PID, termination flags, parent PID, and build/platform metadata. #7079, #7078. Thanks @rodricksz4h5.
- **Ghidra language selection:** Accept stock language IDs containing `LEBE` or slash-separated processor names, and report conflicting DOL language overrides as configuration errors naming `REA_GHIDRA_LANGUAGE_ID`. #7070, #7072, #7081, #7082. Thanks @Adolanium.
- **Setup and Hopper:** Preserve the Linux embedding runtime, supported x86_64 host restriction, readiness-based provider choices, orderly demo-helper shutdown, and installed apt dependency versions. Keep cleanup and skill publication ownership through retries. #5041, #3422, f5d1012, #4966, #6974, 211e353, #6920, #5015, #3419, #4921, #6975. Thanks @Abel-I-Akhigbe, @Adolanium, @DavidFB-creator, @DeryFerd, @gensokyo-dev, @kaoru0822-kitauji, @sx4im.
- **Client setup:** Treat empty APPDATA as unset, distinguish MSIX Claude Desktop process views, preserve aliased Hermes server tables, reuse client dialect/alias bindings, and materialize the pinned package-runner cache before the first start. #5126, #4903, #3785, b7eeded, #7032, #5104, #4278, #3320, #7027. Thanks @CmsChase, @coygeek, @myso-kr, @pablodiazjorge, @vaidehi-snk, @wxj006007.
- **Target admission:** Preserve thin arm64_32 Mach-O support, distinguish JVM identity before FAT admission, validate FAT format/CPU identity, preserve original DOS header padding, and reject NULs in local objdump/rizin paths. #5788, 6843dbe, 497037e, #7013, #3600, #5713, #6510. Thanks @coygeek, @dhruvac29, @kaoru0822-kitauji, @Lew1sWong, @qorvr.
- **Mach-O and dylibs:** Preserve container framing, facts when dyld rejects a missing UUID, verified-signature snapshot identity, unsigned diagnostics, absolute paths inside the selected root, legacy platform rules, lazy-load payloads, and reasons for rejecting present dylibs. cf3288d, 2b263a7, eb7acc7, 1502cfb, 90062c0, #5650, 3b67b36, #5551. Thanks @coygeek.
- **Native facts:** Admit direct dispatch-metadata providers; preserve record-local Objective-C omissions, snapshot profiles, class-import binding identity, stripped class labels, version-like names, and qualified Swift protocol identities. 50b6975, 9eec57b, 0ba4d6f, 4d7de00, 22c84ce, 4852c83, aa9043f.
- **Apple resources:** Preserve independent plist scalars, processing instructions, nonstandard table widths, unsupported NIB connector coverage, and strict IPS JSON surrogate validation; classify Interface Builder objects by their declared superclass chains. fd728f2, #5806, 4526862, 14cd78c, #6990, #5805, #5228, #5218. Thanks @coygeek, @DeryFerd, @kaoru0822-kitauji, @Mangolycheematcha, @mhamzasakhi, @Shreyash021104.
- **Archives and files:** Complete positional ZIP reads, preserve bounded ASAR signatures, report stable symlink loops as resolution failures, retain target applicability, and report unknown traversal coverage. Retain reported integrity contradictions for members present in only one compared artifact. #4414, e8da7e1, #5571, #5763, #5867, #5521, #5731, #5837, #7076. Thanks @Afloat16, @coygeek, @jdotc1, @kaoru0822-kitauji, @WenyuChiou.
- **Extraction and file ownership:** Restrict destination-case recovery to owned collisions, retain physical-read failures through late cancellation/cleanup, preserve cleanup capabilities for retry, and retain independent firmware extraction failures. 932fbb7, 9499667, 56679dd, b3c912a, 7298bd0.
- **Processes and cancellation:** Retain partial samples and shutdown gaps, unresolved descendants and caller abort reasons; bind cleanup errors to their owners, propagate comparison contradictions, and report no normal exit code for signalled targets. ba866a2, #5270, #6144, a721c42, #6298, #6486, #5935, #5944, #6100, #6101, #6110, #6113, #6121, #6131, #6132, #6218, #6445. Thanks @agorevski, @coygeek, @gongfpp, @kwakhyun, @mhamzasakhi.
- **Provider cleanup:** Preserve Windows native handles until close is confirmed, native/Inspector/Electron cleanup ownership, Kuna probe identity and cleanup, IDA registration configuration, and Hopper preparation ownership. #5772, 87ab054, ff78165, 04ae07a, dd0015a, b231c28, #4505, #5616.
- **Provider diagnostics:** Give Ghidra restart recovery, stable Homebrew aliases, unsupported-host results for Linux-only integrations, correct IDA regex/readiness handling, and clear diagnostics when Windows refuses a verified native addon. #5356, 7c6142e, #5793, #4862, 99ccfb6, #6832, #5730, #4860, #5723. Thanks @coygeek, @dark13b, @gensokyo-dev, @jgt87, @jpmorris41488, @Lew1sWong.
- **MCP results:** Preserve protocol envelopes on oversized errors, enforce and advertise absolute Evidence paths, retain typed output-filter errors and selected JSON paths, and give client/provider timeout recovery. Compact advertisements now normalize reported enum and union shapes for strict gateway translation. 562dab0, 3cf6206, 0e83d92, 4714c7e, 1bfa60a, #5608, #3806, #5598, #3800. Thanks @gensokyo-dev, @Hahaa909, @wang1xiang.
- **Browser lifecycles:** Retain historical outcomes through cleanup, stop late navigation before session release, stop expired work, observe aborted fetch settlement, and mark later scenario actions skipped after failure or cancellation. 2e5171e, 599fdac, b2fad36, 13a8640, #6023, #5943. Thanks @coygeek, @kaoru0822-kitauji.
- **Browser comparisons:** Preserve frame identity, default origin scope, unknown body/shape coverage, correspondence and uncertainty, and independent retained-observation budgets. #4040, #4413, #4476, a0c22ff, a0fcc60, #3878, #3910, #3941, #4385, #4477. Thanks @Adolanium, @coygeek, @eco-null, @gensokyo-dev, @kaoru0822-kitauji, @XY-code1.
- **Electron observations:** Preserve listener callback ownership and count registrations by source callsite; block trash calls in the active hook, retain window handles through cancelled selection, and preserve cancellation during finalization. dfe8378, 5064007, 816a9dc, 1707d17, 4e2a566.
- **JavaScript source maps:** Keep unmapped and missing mappings unknown, preserve partial indexed-map facts and section paths, propagate preparation capability errors, and retain observed worker failures through cancellation. a4dbb36, 2b2e362, 498a667, #6149, #6214, f01dcca, #6082, #6061. Thanks @coygeek, @diyasharma05, @kaoru0822-kitauji.
- **JavaScript semantics:** Preserve overflowing timer uncertainty, unavailable-scope comparisons, directory-form URL/ESM path intent, and artifact confinement. Replaced globals lose built-in effects; erased imports no longer become runtime bindings. Treat a known truthy `fork()` `silent` option as piped stdio unless a string/array `stdio` override takes precedence; unresolved options stay dynamic. #3456, 8d198d6, #4646, #2700, #4565, #6994, #3400, #3882, #3367, #7083, #7084. Thanks @Adolanium, @amyanger, @coygeek, @gensokyo-dev, @HawkForge, @rohitg00, @viniciusdsandrade.
- **JavaScript routes and imports:** Treat path data as route candidates, preserve route flag and lexical RPC identities, package-main trailing-slash selection, catch aliases, and factory parameter ownership. #6360, 38ecc02, #4219, 21097b1, f774dc4, #6349, #4189. Thanks @coygeek, @hemv-857, @kaoru0822-kitauji, @Nikhi00718.
- **Managed/IL2CPP:** Preserve extension-only scope uncertainty and type discovery after member limits, nested names, ReadyToRun/declaration facts, selected type scope, valid shared-suffix strings, and truncated IL2CPP metadata prefixes. #5674, #5312, 87fa1b6, bc2d494, 1f0eb22, 4c5fae5, b3aadaf, #5467, #5146. Thanks @coygeek, @eco-null, @elricfd, @umi008.
- **Format boundaries:** Preserve independent facts across malformed inputs in model, GPU, WASM, Rust, Android, and SQLite inspection; report optional metadata warnings without discarding core results. eb41f35, #5789, 00a9e95, fc63fe8, 39a91d4, 6c6e2ad, 929a0a7, d137a4c, ef475fc, #5749. Thanks @coygeek, @gensokyo-dev.
- **Capture decoding:** Preserve malformed protobuf trailer facts and wire/schema identity, HTTP/2 URI and UTF-8 failure facts, WebMCP property coverage, and offline capture availability without a browser provider. Report invalid record ordinals as selection errors with actual bounds where available, and trim surrounding SP/HTAB from gRPC-web trailer values while preserving internal whitespace. 9cf7a7c, b3c3b21, 4cb1f1d, 51e5938, d23be5c, #6725, #3947, #7067, #7068, #7069, #7071. Thanks @Adolanium, @coygeek, @Sriram-PR.
- **Evidence and errors:** Authenticate ledger Evidence before committing; preserve parent-schema diagnostics, canonical correction details and owned cleanup outcomes; identify the rejected function-Evidence side/kind. Fixed allowances now name their actual limits. 0407bbf, #6361, 1629266, #6969, #5860, #6034, #5932, #5847. Thanks @AyoubElleuch, @coygeek, @dhruvac29, @kaoru0822-kitauji.
- **ADB and firmware recovery:** Report an unparsed push checksum as unverified, normalize absent installer-package sentinels, describe extraction-relative Unblob links, and avoid recommending a budget increase at its fixed ceiling. #6010, #4073, #4573, #6971, #5924, #4175. Thanks @coygeek, @Ganesh2325, @kaoru0822-kitauji, @Rinkia, @XiaoBinGan, @yankikucuk.
- **CLI formatting:** Share Markdown report formatting, exclude inherited row values, and preserve arrays of empty objects as JSON. Render Markdown table headers and cells literally while keeping intraword underscores readable. b784912, #6984, #7058, #7057, #7073. Thanks @Plastic-time, @ShuaixinHuang, @viniciusdsandrade.
- **Format identity:** Preserve Python marshal scalar/decode limits, empty optional BEAM chunks, PE resource branch identities and certificate alignment, unsupported compressed ELF notes, and codec-framed GPU bundle extents. 0603223, c46064c, 66671e8, 03077d5, #6721, 9fb8c11, f6a1e2c, #6694. Thanks @coygeek, @Deepak-Kambala.
- **WASM and APK metadata:** Preserve ambiguous WASM identity and partial facts, glue URL query/fragment text across line terminators, APK signer identity, and raw issuer identity when comparison rules are unknown. af8f0ba, #6802, f783f0f, 115a78f, #6639. Thanks @coygeek, @gensokyo-dev, @gongfpp.
- **Source identity:** Preserve Next route spelling, module grammar and loader request identity, directory package-main behavior, accessor effects, exact source targets, and resolver-discovery versus module-loading distinctions. ddd7ac7, 9974512, f2e5fd1, baf1678, 6e324b2, 75daf0c, f91b7f8.
- **Graphs and selected facts:** Preserve JavaScript graph omissions/version facts, Electron native-loader facts, web JSON identity/coverage, module-path selection, feature-trace qualifications, selected native paths, endpoint context, and mixed Swift demangler outcomes. 30db499, 5a7bddb, 79805f2, f719dc4, 7784fdb, 76500f1, 676d29f, edf7b3d, 93de7bc.
- **Managed boundaries:** Honor native platform symbol lookup, consume resolved IL2CPP ELF declarations, and attribute malformed comparison inputs to the supplied argument. 64fa1db, 87745af, 96ad94f.
- **Provider and worker recovery:** Preserve output loss after successful command exit, physical refusal diagnostics, bounded worker control framing, JavaScript worker-phase/budget attribution, admitted ambiguity choices, and selected EVM limiter availability. Scope objdump debug-link limitations to DWARF requests and keep process-capture preparation nonexecuting. e639edf, 171b33b, 34563fc, 3f9357b, cec8f1e, a74d859, c284168, 4fb936f.
- **Setup and limits:** Retain unknown environment-budget facts, selected-skill/maintenance uncertainty, Hopper URL admission and bookmark verification, and listener failure recovery that matches the system cause. a718037, d1fbebb, 60accad, fd7da77, 0c440bf.
- **State and Evidence:** Retain export tarball ownership and SQLite primary outcomes through cleanup retry, count emitted SQLite schema names across encodings, scope display refresh to matching snapshot bindings, and report retained-result validation failures consistently. Reconstruction uses one effective completion scope and kind-based labels when names are blank. ab58edc, 1006714, a47788a, 8aa40e9, b8c1b45, a35b933, #6137, #6126. Thanks @carlogiovannineri-rgb, @mohithhhh.
- **Capture coverage:** Name browser bundle budgets and deadline recovery, separate domain readiness from worker attribution, attribute rendered-frame omissions to their producing stage, share offline-capture host admission with discovery, preserve selected signal-file semantics, and retain short Flutter GNU build IDs. #6036, ba78133, 5934387, ad629b2, 928ba76, 678c4cf.
- **Additional boundary facts:** Retain parser format/query occurrence identity and independent malformed-input facts, unresolved nested Swift identifiers, and completed signing-capture coverage; describe crash documents without assuming a provider. 5f702dd, 99d2d7a, 90e433d, #5548, ee12d51, #5538. Thanks @coygeek, @ShuaixinHuang.
- **Documentation:** Add the Romanian README. #7026. Thanks @An3treiu.

Full contribution record: 1740 commits and 497 merged PRs.

## 6.7.0 (2026-10-18)

### Highlights

- Client configuration edits follow the duplicate-member semantics used by MCP clients.

### Changes

- Includes the 6.6.0 changes and migration notes. That version was tagged but was not published to npm.

### Fixes

- **Client configuration:** Setup edits the last repeated JSON/JSONC member, matching the value clients actually read. Setup and uninstall refuse a removal that would reactivate a shadowed duplicate, preserving the original configuration. (#4957, #4952). Thanks @kaoru0822-kitauji, @xu91102.

Full contribution record: 4 commits and 1 merged PR.

## 6.6.0 (2026-10-18)

### Highlights

- Add Kuna as a caller-supplied static-analysis provider.
- Query selected JavaScript facts and multiple APK locale tables without repeating the underlying analysis.
- Extend Ghidra analysis to Windows ARM PE targets and explicit raw m68k images.
- Preserve completed Evidence, cancellation reasons and retryable cleanup across provider and CLI finalization.

### Changes

- **Kuna analysis:** Use a caller-installed Kuna for procedure listings, pseudocode, assembly, call relationships, exact-address xrefs and cached string searches. Project exports retain source spans and digests; repeated requests reuse completed work. Recorded real-provider coverage uses Kuna 1.833 on Linux; Windows, PE and universal Mach-O are unsupported. See [the provider guide](docs/kuna-provider.md). (#3832, #3854, #4071, #4095). Thanks @gensokyo-dev, @kaoru0822-kitauji, @N0zoM1z0.
- **Retained JavaScript facts:** Query exact application paths, selected properties and filtered module references through `inspect_analysis_view`, with paging and complete row Evidence. These views reuse completed analysis and preserve source selection and unknown coverage. (#4265, #4190, #4097, #4092). Thanks @kaoru0822-kitauji, @N0zoM1z0.
- **APK locale tables:** Request several resource locales in one decode with repeatable CLI `--locales` or MCP `locales`. Each table reports its status and coverage; existing single-locale fields remain available. (#4804, #4777). Thanks @abhay-2108, @N0zoM1z0.
- **Windows ARM binaries:** Ghidra admits ARMNT/Thumb-2 and ARM64 PE applications and DLLs on the Windows x64 host lane. Recorded Ghidra 12.1.4 verification uses `WindowsResourceReference` disabled and raised startup budgets; default-analyzer completion, ARM64EC/ARM64X and Windows-on-Arm hosts remain unverified or unsupported. See [the exact scope](docs/providers/windows-ghidra-p0.md#native-authority-and-target-identity). (#3965, #2186). Thanks @N0zoM1z0, @WestLabsAI.
- **Raw m68k images:** Analyze explicitly selected big-endian m68k raw binaries using Ghidra’s fixed 68000 profile and a caller-supplied aligned entry. Real CLI/MCP verification used Ghidra 12.1.4 on macOS arm64; Linux is unverified and Windows P0 does not admit m68k. See [mapping requirements](docs/providers/raw-binary.md). (#4018). Thanks @icedac.
- **JADX deadlines:** Set `REA_JADX_OPERATION_TIMEOUT_MS` to extend APK loading and upstream operation deadlines together. Doctor reports the effective value and setup forwards an explicit selection. (#4466, #3918). Thanks @jaychou813, @SandstromPL.
- **Electron window options:** Resolve stable local constant `BrowserWindow` options while retaining source provenance. Relevant writes and escapes keep the result unknown. (#4400, #4366). Thanks @kaoru0822-kitauji, @N0zoM1z0.
- **Language editions:** Add the Greek website edition and Malayalam documentation, with Korean typography and translation corrections across the site. (#3520, #4792, #3821, #3820, #3799, #3798, #4344, #3856, #4166). Thanks @gensokyo-dev, @hi2242, @kalayciburak, @kaoru0822-kitauji, @kraken-503, @kukinghan, @N0zoM1z0, @yeseong0412.

### Fixes

- **Cancellation and cleanup:** Keep completed observations, exact cancellation reasons and the original physical failure through finalization. Failed cleanup retains its process or file owner for retry; recovered resources disappear from pending-cleanup reports without replacing the original error. (#4238, #4232, #4274, #3923, 3e82366, 16924e2, bbfe6ed, 1f23e97, 08fbeb8). Thanks @coygeek.
- **Provider startup:** Join prerequisite probes and in-flight readiness work before shutdown, preserve typed timeout and JVM-memory failures, and retain startup diagnostics through cleanup. Ghidra recognizes keg-only Homebrew JDKs and names the setting responsible for a startup timeout. (376eeca, ceeff5a, 3ad1032, 964decd, 3fa972a, #4557, #4556, #4590, #4241). Thanks @DanielCvz1, @J0UH, @Rinkia, @RishTheFish21, @vadlachary2002.
- **Client configuration:** Preserve the selected launcher, destination file, caller timeout choices and unresolved configuration evidence. Setup/uninstall recovery stays bound to the exact published file, keeps current verified backups, and transfers failed cleanup ownership for retry. (d0253c9, 7e4eed9, 2fb5e20, 8235210, d818c3d, 19329e4, dadf909, 333e0ab, c15c206). Thanks @Adolanium.
- **Configuration formats:** Read signed 64-bit TOML integers without rounding, handle large TOML documents without argument-spread failures, preserve JSONC trivia and Hermes YAML scalar text, and reject NUL bytes in registration environment values. (#4937, #4917, c43bc0b, 4fd28fc, #3568, #4335). Thanks @alfredo1491, @gensokyo-dev, @kaoru0822-kitauji, @N0zoM1z0, @ShuaixinHuang, @xu91102.
- **Claude Code configuration:** Setup, doctor and uninstall now accept only the strict JSON format Claude Code reads, including a leading UTF-8 BOM. Comments and trailing commas are refused before backup or writing; clients that support JSONC retain their existing behavior. (#4944, #4940). Thanks @kaoru0822-kitauji, @xu91102.
- **CLI output and dispatch:** Accept `--flag=value` and spaced global output values, keep array positions in filtered JSON, validate integer tokens before coercion, and exit quietly when the output reader closes. Cancellation remains effective through command finalization; app bundles and static native inspections select the intended workflow. (#3811, #4823, 2ae4e16, 8d82579, #3781, 279c590, #3511, #3321, f31b231). Thanks @arjunprabhulal, @coygeek, @kaoru0822-kitauji, @ShuaixinHuang, @Sriram-PR, @Tapraj-Pathak.
- **Updates:** Route `--update` through the verified updater and bound retained package-manager diagnostics. (4f7b5fb, 01cdbbd).
- **MCP contracts:** Advertise self-contained tool inputs while preserving tuple, array, Boolean and nested-JSON constraints across schema profiles. Schema-reference handling no longer rewrites literal metadata; catalog identity includes the output-schema profile. (5e30969, 10aa74d, 204b9f3, b3389a5, a2e3016, ba98130, c5fb86d). Thanks @akushonkamen, @HarsH-1877, @kaoru0822-kitauji, @xingzihai.
- **Session ordering:** Keep snapshot admission ahead of later calls on the same connection, retain shutdown signals until cleanup succeeds, and preserve inspection authority through investigation publication. (#3661, #3334, 8873b39, 663d07f). Thanks @coygeek, @rudycelekli, @Swatantra-66.
- **JavaScript exports and resolution:** Retain CommonJS exports created with `Object.defineProperty` and track export receiver lifetimes. Resolve scoped packages, package `main`, JSON requires and `.mts`/`.cts` imports using the owning loader; overwritten `require` bindings and erased type-only imports no longer create false runtime links. (#4725, #4724, #3567, #3541, #4838, #4632, #3844, #3383, #4164, #3915, #4223, #3801, #3393, #4165, #3932). Thanks @Abishek0070, @coygeek, @JNTMTMTM, @kaoru0822-kitauji, @prasad2512, @rodricksz4h5, @xu91102.
- **JavaScript value flow:** Preserve values captured before later assignments, guarded factory fallthrough and nested destructuring. Track exact property keys and setter writes; direct `eval`, compound assignments and incoming callbacks preserve unresolved effects instead of inventing certainty. (#4196, #3881, #4341, #3963, bfb7ed0, #3480, #3831, #3312, 9ac76d3, #4342, #4206, #4243, #3880). Thanks @coygeek, @kaoru0822-kitauji, @maxazure, @N0zoM1z0, @ShuaixinHuang.
- **JavaScript relationships:** Distinguish `Map` reads from network endpoints, associate response endpoints only with writes that reach the read, and preserve child-process receiver ownership and effective stdio choices. Version comparisons keep relocation and unknown relationships distinct from application changes. (fbfdb6a, #4759, #4606, #3819, #3362, #4336, #3355, 556504e, 4d980d0). Thanks @Abdooo2235, @coygeek, @kaoru0822-kitauji, @Xinglan233.
- **JavaScript source admission:** Parse JavaScript with its own grammar, refuse FIFO recovery inputs without blocking, and report oversized or resource-skipped files with their actual capacity and coverage state. Malformed runtime events stay excluded rather than becoming policy-filtered facts. (#3782, #3780, #3788, #3332, #4757, #4629, #3852, #3670, #4755, #4685). Thanks @andresaragon, @coygeek, @kaoru0822-kitauji, @sx4im.
- **Browser capture:** Bound CDP handshakes and command responses, preserve malformed inventory uncertainty and partial cleanup diagnostics, and report cancellation after content reads and final cleanup. Accessibility comparisons require observed coverage; attached emulation teardown limits remain explicit. (#3555, #3553, #3901, #3379, 4cc044b, #4406, #4403, #2893, 0123d59, 2ff0867). Thanks @coygeek, @dakjdakd, @kaoru0822-kitauji, @maxazure, @N0zoM1z0, @YunzhouLi-hub.
- **Browser page facts:** Preserve URL path bytes when removing credentials, repeated document `Link` headers and complete COOP/COEP structured items. WebMCP discovery reads the actual schema properties and exact receiver path. (#4731, df2fc25, c360cfc, ebd5a82, 38f92d1). Thanks @Abdooo2235, @geekwolf, @ShuaixinHuang.
- **Electron runtime capture:** Keep native IPC listener and one-shot dispatch behavior, block synchronous shell effects during capture, refuse active scenarios when the inspect fuse is disabled, and preserve fuse/transport cleanup ownership. (#4389, #4390, #4605, #4593, #4562, #4393, #3605, #3453, f9de413, e7df00e). Thanks @Adolanium, @gensokyo-dev, @gkobayashi0, @HarsH-1877, @kaoru0822-kitauji, @keeponlight, @N0zoM1z0, @Nitin13-git, @xu91102.
- **APK resource accuracy:** Retain completed tables and decode facts after interrupted or failed reads. Derive locale limits from resource configuration fields, disclose unselectable qualified tables, distinguish document failures from omitted entries, and bind Evidence to the decoded snapshot. (34a88d6, f5fcf52, 6385ef4, 98886ad, dc2e811, #4771, #4768). Thanks @abhay-2108, @gensokyo-dev, @Iyanuoluwa007, @kaoru0822-kitauji, @N0zoM1z0.
- **Apktool guidance:** Retain the observed version and disclose the matching platform/release advisory windows without treating a version string as proof of decoder safety. Missing prerequisites and decode refusals identify the selected APK or launcher. (d38f099, 63696d2, cc038da). Thanks @GovinduSasanka, @peter-research.
- **Android method bodies:** Recover original bytecode bodies when Java source is omitted while preserving genuine native/abstract body absence and primary failures during retryable cleanup. (63c65a2, 742b6f5, 9fa6d2b). Thanks @balkan16, @Chessing234.
- **ADB observations and transfers:** Preserve display-scoped focus, distinguish missing declarations from absent focus, retain numeric physical density and mark unknown permission coverage partial. Transfers use consumed snapshot identity and refuse unknown destination existence; uninstall requests explicitly select user zero. (7086768, 3d028db, #4074, #3942, #4663, #4665, 1342127, 61e6880, be0b2d1). Thanks @coygeek, @gongfpp, @Tapraj-Pathak, @yankikucuk.
- **Apple metadata:** Preserve exact plist/keyed-archive integers, negative zero, non-finite real identity and dictionary keys. Reject malformed XML before value decoding, retain undecodable dates as unknown and report unsupported OpenStep entries explicitly. (#4324, #4292, 2cf9c28, #4839, #4834, f2b7bbb, 6c98708, 78cf610, c7e9e09, #3793, #4105, #3892). Thanks @coygeek, @kaoru0822-kitauji, @mertkayacs, @pablodiazjorge, @pollychen-lab, @xu91102.
- **Apple application structure:** Derive bundle components and launchd domains from their owning directories, retain unavailable components, and select only exact `Assets.car` names as asset catalogs. Interface Builder keeps unresolved classes and counts hierarchy records beyond the returned object page. (149a0fc, 5d6029e, c192c58, #4094, #3914, #4118, #3958, #4162, #3950). Thanks @coygeek, @kaoru0822-kitauji.
- **Native names and layout:** Keep valid Objective-C records beside malformed neighbors, preserve leading U+FEFF and repeated load-command fields, and select exact arm64e.x1 slices. PE resource ownership and NativeAOT reads stay within declared image/header ranges. (#3833, #3336, #4549, #4540, #4541, #4730, #4048, #4008, #3500, #3389, #4463, #4373, #4455, 3fc0075, 4a076f3). Thanks @coygeek, @Iyanuoluwa007, @jayinvers, @kaoru0822-kitauji, @kevinjosh10, @maxazure, @ShuaixinHuang.
- **Native analysis providers:** Keep Ghidra byte matches within examined coverage, retain PE PDB/function-boundary limitations and preserve configured MIPS choices. Attached IDA refuses universal Mach-O rather than silently choosing a slice; request timeout identity and captured output survive adapter handling. (#4531, #2933, #2259, 01a1b3f, 50dd9fc, #4765, #3871, c0cfccb). Thanks @BeLit-Development-2, @coygeek, @kaoru0822-kitauji, @N0zoM1z0, @ShuaixinHuang.
- **Recorded crashes:** Prevent GDB from discovering an executable named by an untrusted core, reject core mapping paths that escape the isolated sysroot, and preserve pwntools worker ownership across launcher exec. Completed decode facts and cancellation reasons remain available through failed final cleanup. (5bf4fff, b33c0df, #4435, #4011). Thanks @coygeek, @N0zoM1z0.
- **Cutter and Rizin:** Read Cutter’s active document from core configuration and attribute its host version correctly. Keep interrupted Rizin frames and output whitespace before completion markers, with exact command and cleanup failure attribution. (#4507, #4497, #4514, #4498, #4459, #4015, d5fc7e6, 199396f). Thanks @coygeek, @N0zoM1z0, @Xander-AJ.
- **Windows cleanup:** Retain unpublished runtimes after failed removal, handle read-only attributes and sharing conflicts, preserve primary snapshot failures and honor caller environment overrides. (f78d137, d69acc3, 0679a79, 5f9ac2c, 1bbf4bd). Thanks @DeryFerd.
- **Managed metadata:** Compare nominal signatures and declaring identities across builds, preserve empty names without display substitutions, verify ABI-prefixed Mach-O exports exactly, and charge cached metadata once. Metadata errors report artifact file offsets; mixed-mode assemblies retain their actual boundary classification. (#3059, #3079, #3853, #3352, #3974, #3961, #3491, #3449, #4418, #4372, #3516, #3366). Thanks @8rulerstar, @coygeek, @duckhunt113, @Hahaa909, @JayOfTheKeyboard, @kaoru0822-kitauji, @keeponlight, @N0zoM1z0, @tomyrms.
- **Archive and filesystem identity:** Reject colliding extraction paths before writing, classify ZIP offsets beyond EOF as malformed, normalize ZIP current-directory prefixes once, and preserve symlink and unreadable-path provenance. A directory named `*.map` is no longer mistaken for a source-map file. (862a0b2, c209dcb, 6b1c36e, 25c2222, d6e4fe4, #4131, #3909). Thanks @Adkid-Zephyr, @coygeek, @jackie-cqz, @kaoru0822-kitauji, @maxazure, @XY-code1.
- **Evidence and reconstruction:** Authenticate all retained inventory substeps, preserve source-attributed caveats in composed workflows, and require comparable cited Evidence before declaring reconstruction coverage or readiness. Missing Evidence and residual replay uncertainty stay explicit. (9ac91e0, c4608a2, #4075, #3357, #3526, #3363, 153017d). Thanks @coygeek, @gensokyo-dev, @kaoru0822-kitauji, @N0zoM1z0, @rudycelekli.
- **Offline data:** Preserve exact UTC packet-capture instants, SQLite column identity and snapshot admission failures, and cooked WASM directive literals. Cleanup cancellation retains completed EVM/WASM observations rather than losing them. (796faa0, 748ac7f, bc51d0e, 4f87f02, d694aef, 321cacb). Thanks @himamaheswarreddy, @mertkayacs, @rollroyces, @viniciusdsandrade.
- **Kuna recovery:** Share concurrent single-function requests and cache repeats, validate warm exports once, stream string inventories beyond the former fixed buffer ceiling, and keep unproven processes in their run slots until close confirms release. Failure messages distinguish final buffer refusals from configurable deadlines. (#4045, #4169, #4049, #4318, #4052, #4098, #4343). Thanks @kaoru0822-kitauji.
- **Flutter snapshots:** Check symbol-table ranges against loadable segments and retain completed inspection facts when cancellation occurs during snapshot cleanup. (#3859, #3346, #4766, #4717, #4762, #4640). Thanks @coygeek, @kaoru0822-kitauji.
- **Native metadata recovery:** Keep unknown Objective-C category classes, empty protocol names, undecoded Swift aliases and unfinished property types explicit instead of discarding neighboring valid records. Preserve unnamed segment identity and exclude a dylib’s own install name from dependencies. (#4093, #4012, #4078, #3873, #4085, #3934, #3825, #3345, #4051, #3875, #4050, #3872). Thanks @coygeek, @kaoru0822-kitauji.
- **Document selection:** Preserve explicitly selected plist paths and bundle defaults, and only use document fallback after confirming its applicability. Finalization keeps completed selection facts and cancellation outcomes. (e6c4877, #3774, 9df559b). Thanks @kaoru0822-kitauji.
- **Capture and comparison accuracy:** Admit schema-valid HAR numeric values while retaining exact-publication limits, preserve empty URL path segments, and keep unrelated process traces and unnamed reference endpoints distinct or unknown. (#3159, #3145, #3792, #3307, #4178, #3931, #3809, #3388). Thanks @coygeek, @gensokyo-dev, @kaoru0822-kitauji, @N0zoM1z0, @pablodiazjorge, @xu91102.
- **Evidence publication:** Recheck staged output identity after its final write, classify missing review Evidence and duplicate ledger entries as caller input, and preserve the selected freshness requirement in comparison parameters. (#4764, #4613, #4452, #4444, #4065, #4000). Thanks @amyanger, @coygeek, @kaoru0822-kitauji, @Rinkia, @Swatantra-66.

### ⚠ BREAKING CHANGES

- **Saved Evidence:** Evidence and analysis snapshots now require explicit nullable `relationship_coverage` in their identity commitments. Earlier records whose digest omitted null coverage are incompatible even when the serialized field is explicitly null. Artifact inventories require scoped coverage and explicit `integrity_contradictions`; obsolete `coverage_status` and prose-based coverage inference are removed. Regenerate old Evidence/snapshots and inventory observations with this release: saved files are not migrated and omitted facts are not filled with guessed defaults. (db8128d, 0405c9d, a9588be).
- **Browser capture results:** Consumers must retain resolved capture limits, event families and omission facts. Set desired budgets through the supported capture options; omitted caller inputs still select defaults, but stored observations must report the resolved values. Admitted content reads queue behind bounded concurrency. (57a23f0).
- **Android version codes:** `inspect_adb_package.version_code` is a decimal string rather than a JSON number. Read it as a string, or use `BigInt` for numeric comparison. (#3485, #3368, 7666a48). Thanks @coygeek, @kaoru0822-kitauji.
- **Native UI failures:** Failed or cancelled native UI scenarios now return typed errors with the collected report in `partial_observation`. Handle the error path and read that report instead of expecting a successful result containing failed steps. (d909919).
- **Provider status:** `binary_session` candidate availability can be unknown during owner finalization. Preserve that state rather than treating it as unavailable; internal consumers must await the asynchronous session status API. (150e996).
- **Swift symbol locations:** `swift_symbols` entries may have a null `address` when the provider supplies no location. Handle unknown addresses; optional `evidence.reported_address` retains the original provider value. (8116dc0).
- **Linux Hopper admission:** Older builds previously admitted by a fixed allowlist need retained publisher-signed package evidence or an approved update to the current public demo. Update explicit `HOPPER_LAUNCHER_PATH` selections when migrating; the live feed offers only its current release. The official RPM metadata mismatch remains unresolved and is refused. (#3590, #3577, 70cd4cb). Thanks @gensokyo-dev, @kaoru0822-kitauji, @N0zoM1z0.

Full contribution record: 571 commits and 236 merged PRs.

## 6.5.0 (2026-10-13)

Provider prerequisites and recorded verification scope are listed in [the testing guide](docs/development/testing.md).

### Highlights

- Analyze selected JavaScript files and recover cross-bundle relationships without expanding the selected source scope.
- Read compact summaries and page retained Evidence across binary, managed, Android, Dart, WASM and network workflows.
- Inspect SQLite snapshots, packet and signal recordings, WebAssembly, Rust dependency metadata and Electron fuses offline.
- Keep completed Evidence and partial observations available when analysis or cleanup fails.

### Changes

- **JavaScript source selection:** analyze exact application paths without expanding imports into the selected scope. Unselected files retain identity and explicit unknown coverage; summary delivery remains separate from source selection. (#1944, issue #1848). Thanks @kaoru0822-kitauji, @N0zoM1z0.
- **Code-split recovery:** recover related bundles from multiple selected inputs, retaining per-file provenance and downstream cross-chunk imports. Recorded CLI/MCP coverage is Linux x64 with Wakaru 1.14.0 and source-owned esbuild/webpack fixtures; other hosts, releases and arbitrary application equivalence remain unverified. (#1686, issue #1605). Thanks @JingHao-Leon, @pionxzh.
- **Package imports:** resolve exact package import aliases using the selected loader and package ancestry, rather than guessing sibling files. (#1862, issue #1838). Thanks @AWUQAQ, @mvanhorn.
- **Retained analysis views:** opt into compact inventory/WASM, managed metadata, Android manifest, Dart AOT, Mach-O and EVM summaries, then page retained Evidence without rerunning analysis. Summary delivery preserves the complete recorded result and its original coverage. (#2122, #2193, #2413, #2438, #2455, #2634, #2308, 9a18251). Thanks @kaoru0822-kitauji, @N0zoM1z0.
- **Managed assemblies:** Select declaring types when inspecting members, decode inspected `ldstr` literals with independent coverage, and page retained member summaries. Call and field targets expose `target_declaring_type` and `field_declaring_type`, including supported generic method targets; unresolved metadata remains unknown. (#1706, #2125, issue #2121, #2162, issue #2158, #3061, issue #3010, #2163, issue #2160). Thanks @kaoru0822-kitauji, @N0zoM1z0, @Nelglor, @skoodster.
- **Packet captures:** inspect saved packets with bounded TShark output, compact capture summaries and retained pages; discover installed protocol/field definitions. Recorded real-engine coverage uses Linux and Wireshark 4.6.6; native Windows/macOS and Bun behavior remain unverified. (#2318, #2340, #2496). Thanks @3QL, @N0zoM1z0, @Olorinm.
- **Recorded signals:** decode existing recordings and discover installed decoders/options through caller-supplied sigrok-cli 0.7.2. This is Linux-only and requires util-linux `prlimit`; it acquires no hardware samples. (#2339, #2487). Thanks @N0zoM1z0, @Olorinm.
- **Web captures:** derive an inferred method/origin/path-template API surface from retained HAR data including observed query-parameter names while retaining unknowns; query values, headers and bodies remain excluded. (#1891, #2982, issue #2913). Thanks @mvanhorn, @wunianze666-netizen, @zhangguiping-xydt.
- **QUIC captures:** inspect retained aioquic 1.5.0 JSON qlog 0.3 objects and page traces/streams/observations. Other qlog layouts remain unsupported; overlap and loss declarations do not prove retransmission or network loss. (#2277). Thanks @LuisTaffelli, @N0zoM1z0.
- **Fiddler captures:** inspect native SAZ archives with retained HTTP provenance and bounded decoding. Recorded producer coverage is the pinned public encoding corpus; current Fiddler Everywhere variants and Bun-native execution remain unverified. (#2409). Thanks @N0zoM1z0, @zahhak.
- **SQLite snapshots:** inspect an explicitly selected offline database with table/column selection and bounded Evidence. This operation requires Node 24.x >=24.15 or 26+ with `DatabaseSync.limits`; supported Node 22 and earlier 24 runtimes cannot use it. A live database/WAL copy does not establish an atomic snapshot. (#2271). Thanks @N0zoM1z0, @Y0UW1SH.
- **WASM artifacts:** Inspect local modules with bring-your-own WABT 1.0.42 without executing them. Compare imports/exports from two complete core-module inspection Evidence records without requiring an active WABT installation; unsupported signatures and duplicate identities remain unknown, and comparisons do not establish runtime compatibility. Recorded real-tool inspection coverage is macOS arm64. (#1533, issue #884, #2464, issue #2356). Thanks @matbrgz, @N0zoM1z0, @thangldw.
- **Go binaries:** inspect embedded build metadata, including file-backed unmapped Mach-O debug segments. (#1363, 7fb097d). Thanks @Y0UW1SH.
- **Flutter APKs:** identify snapshot/engine builds and inspect AOT structure without an external engine. Recorded real APK coverage uses the documented Flutter Gallery fixture; macOS/Windows and complete pool semantics remain unverified, and pool coverage stays partial. (#1582). Thanks @3QL.
- **HarmonyOS packages:** inventory HAP/HSP/App Pack structures without executing code. The recorded real workflow covers one pinned HAP through repository-built CLI/MCP; installed-package and real HSP/App Pack coverage remain unverified. (#1447). Thanks @BaaRai.
- **Ghidra raw inputs and references:** compatible Linux/macOS Ghidra profiles accept caller-selected raw architecture/entry information and expose typed incoming references at exact addresses. Windows Ghidra P0 admits the raw NMOS 6502 profile described below; other raw targets and the incoming-reference facet remain outside Windows P0. (#1868, issue #1836, #1715, issue #1245). Thanks @bugstan, @casesolved-co-uk, @mvanhorn, @N0zoM1z0.
- **Ghidra MIPS:** Add bounded MIPS32r2/o32 relocatable objects, soft-float integer-register storage, admitted MIPS16 shared ELF, and a narrowly admitted recordless legacy MIPS32 executable profile. The latter pins an endian-matched 32-bit language and records inferred o32 as an analysis assumption. Admission follows each documented ABI/flag/relocation boundary. (#1949, issue #1937, #1950, issue #1938, #1991, issue #1851, #1898, issue #1620). Thanks @AurelioB, @BaaRai, @bqw371, @kaoru0822-kitauji, @N0zoM1z0.
- **Ghidra RISC-V:** admit little-endian RV32/RV64 `ET_EXEC` ELF declaring the supported double-float ABI. Relocatable/shared, big-endian and other ABI profiles remain refused; see [the profile and recorded lane](docs/providers/ghidra-riscv.md). (#2151). Thanks @NIU-123370.
- **PSP static ELF profile:** the Ghidra profile is Linux x64, bounded little-endian ELF32 `ET_EXEC` with the documented PSP/ABI declarations and a compatible caller-installed Allegrex extension. PRX, shared/relocatable images, PBP/ISO/CSO and runtime emulation are outside scope. Historical extension experiments are separate from public-provider verification; real public Ghidra PSP coverage remains unverified. (#1599). Thanks @jaelliot.
- **Ghidra analysis settings:** apply validated analyzer overrides before analysis while retaining the selected analysis profile. (#1913). Thanks @akushonkamen, @kaoru0822-kitauji, @N0zoM1z0.
- **Attached native IDA MCP:** add an optional native bridge alongside existing legacy/headless profiles. Recorded native runs use Linux IDA Free 9.4 with a navigation correction and Windows IDA Pro 9.3 with a loopback-listener change; stock native switching, native macOS and Windows IDA Free remain unverified. Attached databases remain read-only and are never saved or closed. (#1544). Thanks @imissapixel, @N0zoM1z0.
- **Frida instrumentation:** add explicit local/remote target selection, caller-supplied scripts and retained messages, with script-read/input diagnostics and bounded message eviction. Recorded real coverage is the Linux local Node marker workflow; macOS, Windows and remote devices/servers remain unverified. Instrumentation executes foreign code and is destructive, not read-only. (#1359, #2211, issue #2209, #2217, issue #2213, #2628). Thanks @dandgabr, @kaoru0822-kitauji, @N0zoM1z0.
- **Client setup:** register Qoder, Trae, ZCode, DeepSeek Harness, Kimi Code, Factory Droid and WorkBuddy through the existing scoped setup flow. DeepSeek is included from 6.5.0; the historical npm 6.4 check did not cover it. Live Trae and DeepSeek API integration remain unverified. (#1564, #1572, #1573, #1929, issue #1839, #2744, #2309, #3041, issue #3040). Thanks @0xRafie, @BaaRai, @cainiao1992, @IvenKooLab, @whoishaha, @ysntony.
- **Website:** Add maintained language editions, persistent/system-aware themes, keyboard styling and nested Evidence indentation, plus the reverse-engineering models essay. A simpler home page and beginner journey connect platform prerequisites, client/provider setup and a supplied first investigation. (#1779, issue #1022, #1699, #1714, #1894, #2250, #2432, #2732, #3274). Thanks @CassieFox23, @kaoru0822-kitauji, @N0zoM1z0.

- **Rust dependency metadata:** Inspect embedded cargo-auditable package/dependency records in ELF, PE and thin Mach-O without executing the file. Missing metadata and inferred compiler hashes retain explicit limitations; universal Mach-O requires a selected thin slice. (#2456). Thanks @mvanhorn.
- **Electron fuses:** Read packaged fuse bytes and per-slice runtime implications without launching or modifying the app. Missing, truncated and unknown wires remain explicit; fuse observations do not prove other Inspector-enablement paths. (#2399). Thanks @kaoru0822-kitauji, @mvanhorn, @N0zoM1z0.
- **Ghidra PowerPC:** Admit bounded ELF32 big-endian `ET_EXEC` PowerPC with an explicit language profile on supported Linux/macOS hosts. PPC64, DOL and other variants remain outside this lane; see [the profile and verification prerequisites](docs/ghidra-ppc.md). (#1747). Thanks @arielfikru.

- **Reference-source summaries:** Use CLI `import-reference-source --detail summary` for compact manifest, count, state and path-outline output. The complete graph remains available and is still the default; hidden outline entries retain separate coverage counts. (#2768, issue #2442). Thanks @matbrgz, @To3akaRin.

- **Recorded AArch64 crashes:** Decode 34 ABI register values per thread from supported Linux ELF64 little-endian core notes using the documented caller-provided Python dependencies. These are recorded facts, not proof of current process or library identity. (#2505, issue #2353). Thanks @matbrgz, @NIU-123370.

- **Ghidra byte search:** Search initialized analyzed memory using wildcards, bit masks, address bounds and paged results. Unloaded, overlay and uninitialized blocks retain skipped coverage; this is not a raw-file search. (#2341). Thanks @mvanhorn.

- **Raw NMOS 6502 images:** Analyze explicitly selected headerless images with Ghidra, including Windows P0, using a caller-selected entry and source mapping within the 16-bit address space. Cartridge parsing, reset-vector inference and 65C02/65816 are outside this profile. (#2079). Thanks @Zhong-fan.

- **Swift String observations:** Ghidra function dossiers derive supported AArch64 Swift String literals from constant-register pairs at recognized use sites, retaining instruction/register provenance and explicit omissions. This is a bounded derivation, not a complete string inventory. (#2049, issue #2030). Thanks @thefolahan.

- **Headless IDA procedure lookup:** Resolve addresses to canonical containing-procedure entries and identify the session’s admitted program document in the modern headless profile. Incomplete surveys remain errors; attached profiles do not advertise this containment capability. (#2374, issue #2335). Thanks @nikolay-dementiev.

- **Passive browser attachment:** Six existing passive browser tools accept an explicit-port loopback browser WebSocket endpoint when HTTP target discovery is unavailable. Existing consent and target/origin checks remain required; this does not launch a browser or enable runtime instrumentation. (#2346). Thanks @all-black-493.

- **Android DEX references:** Retain exact method descriptors and individual direct-invoke observations with source method, DEX entry, opcode and code-unit offset. These are static references; unavailable instruction facts remain separate from method-level usage totals. (#2439). Thanks @LcokHcak.

- **Offline EVM metadata:** Retain bounded, lossless facts from plausible terminal Solidity CBOR root-map candidates. Candidates do not prove Solidity origin or source/compiler identity, and linked metadata is not fetched. (#2790). Thanks @matbrgz.

### Fixes

- **JavaScript loader and export identity:** Respect import/require conditions and unavailable package metadata, keep export links separate from writes, and resolve default identifier exports to the value captured at the export statement. (7e5cffa, 322506d, 81f7638, dae1e55). Thanks @paoValle, @VarunGore36, @xu91102.
- **JavaScript traces:** Retain nested bridge calls and surviving early-return predicates. Honor node-ID match options, match route seeds against source values, and keep ambiguous runtime candidates unknown. (0351328, 5031099, 44c9d29, 5e79d46). Thanks @jpdefo.
- **Browser comparison coverage:** Compare only known redirect response fields and retain network-selection recovery guidance alongside independent event changes. Missing response facts do not prove equality or a change. (2b60e09).
- **Evidence comparison and ledger input:** Report display-only bundle differences as unchanged while retaining digests, and classify noncanonical bundle records as invalid caller input. (030c477, 3a34ad3).
- **Capture and admission cleanup:** Keep deleted-file observations and original bytes when a parent becomes a file, preserve unrelated I/O failures during cancellation, and require explicit pre-launch proof before releasing an unknown LLDB target owner. LLDB failure controls used simulated boundaries. (e67c364, 2daeff4, 45b6a7f). Thanks @SII-YDD, @xu91102.
- **Client configuration:** Validate MCP output-schema profiles before setup writes, ignore untrusted Gemini workspace settings before parsing them, and identify installed skills independently of marker-only client roots. (0930e94, aade9bb, ba33c70). Thanks @CmsChase, @paoValle, @sx4im.
- **Host tool discovery:** Share macOS Hopper launcher discovery across setup and runtime, preserve explicit paths, and report validated ADB and Apktool availability. (7582f0d, e5deb83). Thanks @Chessing234, @kaoru0822-kitauji, @viniciusdsandrade.
- **SAZ encoding validation:** Reject invalid XML bytes, unsupported encodings and declarations that contradict the archive bytes, including records outside the selected request. (1250aae).
- **Managed member matching:** Keep malformed TypeDef list ownership unknown, distinguish constants during structural method matching, and accept legacy small exception-section sizes. (3f6b575, ee5cfbe).
- **Bounded diagnostics:** Bound SDK validation messages and terminal normalization before allocation while retaining diagnostics and explicit unknown final output sizes. (7fb0a0c, 1d826f3). Thanks @CRYPTONIKAV.

- **Windows artifact classification:** identify `.exe`, `.com`, `.bat` and `.cmd` artifacts as launchable host executables. (#1823, #1824, issue #1819). Thanks @dollarsmoney, @JasonBuildAI, @kaoru0822-kitauji.

- **CLI/MCP delivery:** defer command-specific startup work, bundle runtime entries, retain field/input correction details across output formats and preserve shared optional-provider lifetime. MCP selectors, paging continuation and retained partial-error references remain explicit; session liveness/provider-attribution corrections retain their controlled-provider verification limits. (#1691, issue #1685, #1705, issue #1695, #1755, issue #1746, #1773, issue #1771, #1780, #1814, #1910, issue #1849, #1996, #2140, issue #2135, #2205, issue #2195, #2230, issue #2180, #2294, #2482, a82d14e, a4dd4e8, 48c352b, 07b36c1, 570c40c, 8fc2043, 7fc0b5e). Thanks @369Apps, @chqcjq, @cold-atom, @coygeek, @JackOdegard, @kaoru0822-kitauji, @N0zoM1z0, @sx4im.
- **Evidence import/replay:** import bundles across session transitions while authenticating selected target and file identities, preserve literal keys, metadata/mutation intent and relationship coverage, and honor cancellation before session mutation. Reuse authenticated snapshots and comparisons within their owned lifetime; reject malformed/non-object snapshots and unsupported metadata without disguising uncertainty. (#1694, #1716, issue #1680, #1721, issue #1718, #1733, issue #1723, issue #1724, #1776, #1873, #2001, #2013, issue #2009, #2083, #2303, #2685, issue #2675, c002b89, 9c85114, aada0ca, 4a4d36f, 1c64fe3, 6fb3a34, 3bcc68c, 6bae774, e997085, d1dcebc, b123b2e, 049132a, 042dcaa, acf75e6, 1f7f808, 26bffb9). Thanks @coygeek, @DeryFerd, @jiangjiang248, @kaoru0822-kitauji, @khanukov, @N0zoM1z0, @NIU-123370, @rohitg00, @sx4im.
- **Ghidra setup and analysis:** preserve launcher/JVM diagnostics, Java-property and extension identity, stale-client recovery, UTF-8 bridge output and pending-startup progress. File-offset decompilation is Ghidra-specific; recorded coverage is Linux x64 with Ghidra 12.1.4. Startup/progress/compiler failure paths that use simulations remain unverified with a real engine. (#1698, #1877, #1931, #2011, issue #1992, #2014, #2101, issue #2078, #2206, issue #2204, 2187e16, b953f96). Thanks @EDMND-SRC, @Ha1baraA11, @kaoru0822-kitauji, @lovecontroing, @lyly-bonbon, @N0zoM1z0, @nosmile99, @Petru101, @sx4im, @Zhong-fan.
- **Process and cleanup ownership:** retain private runtime/file owners and detailed incomplete-cleanup observations, bound trace cycles/order state, preserve caller paths, and use monotonic time for budgets while retaining wall dates. Windows affinity/admission (#2202, issue #2181) and Bun memory-enforcement paths retain their recorded native-versus-controlled-fixture limits; these fixes are not a general process-ownership guarantee. (#1700, issue #1697, #1730, #1756, issue #1753, #1760, issue #1757, #1826, #1907, issue #1856, #1999, issue #1993, #2232, issue #2170, #2252, issue #2218, #2467, issue #2257, #2468, #2488, 09b6828, 7285e15, b5ededd, d8c76b6, 98d8470, c22111e, cecc6ec, 10935b7, 63e796d, d9e9fb2, 9049dba, ed881c6). Thanks @Ashen00001, @charan-rathore, @coygeek, @EDMND-SRC, @JasonBuildAI, @jimpablo, @kaoru0822-kitauji, @N0zoM1z0, @NIU-123370, @Rinkia, @rudycelekli, @sx4im, @xeropresence, @XiaoBinGan, @xthunder0, @hzh666kevin-hue.
- **Native image identity:** preserve universal Mach-O containers and selected slice/subtype identity, chained fixup locations and library ordinals, exact signing text, PE resource capacity and ELF/header framing. Mach-O summary selection and independent slice commands avoid unnecessary delivery/work. Controlled routing/parser fixtures do not establish every installed-provider path. (#1703, issue #1702, #1708, #1709, #1713, #1772, issue #1765, #1784, issue #1775, #1982, #1995, issue #1990, #2040, #2107, #2161, issue #2105, #2248, issue #2176, #2281, issue #2274, #2292, #2466, #2506, #2733, issue #2661, f598bab, 108b5f9, f1924cf, 8bd5ba2, b38429c, 8d4d631, ac57c88, dc038d1, 34a4bb6, ebc22d9, c02fb0e). Thanks @1NormalGuy, @Aliciawque, @baron, @coygeek, @dhl84, @hemanthrayuduu, @JasonBuildAI, @kaoru0822-kitauji, @N0zoM1z0, @thangldw, @viniciusdsandrade, @XiaoBinGan, @Zburgers.
- **Archive and artifact provenance:** keep physical ZIP occurrence identity, exact signatures/names and partial inventory coverage; bound decompression and reject malformed keys/integers. Directory/ASAR/DMG reads retain ownership through cleanup and publication cancellation. Duplicate ZIP names remain explicitly ambiguous where the public projection cannot represent them; synthetic archive/cleanup cases do not prove every real Unblob or DMG failure path. (#1726, issue #1725, #1854, issue #1844, #1865, issue #1860, #2069, #2106, #2144, #2365, #2493, 918713a, eb97da3, 2260887, 74d7da6, ed485a3, 921bb95, d8ceb3f, 9435c7a, bb54082, a73a55f, 3c57e1a, ec0b081, e7882b3, b955b82). Thanks @1052326311, @1NormalGuy, @baron, @Bortlesboat, @Chaoqi31, @DeryFerd, @kaoru0822-kitauji, @N0zoM1z0, @XiaoBinGan.
- **Setup/uninstall recovery:** preserve unrelated YAML text, caller-selected roots, symlinked data and existing recovery snapshots; explain malformed configuration shapes and retain failed rollback/cleanup owners. Show terminal dry-run plans and each selected skill location. Bunx registration and fault-injected recovery cases remain simulated rather than live-client verification. (#1731, #1754, #1821, issue #1816, #1983, #2118, issue #2111, #2154, issue #2152, #2157, #2182, issue #2159, #2481, bb50813, c240768, dcfc5d4, 21eff3b, 94153f1, 2397137, c339f9e, f6775a3). Thanks @BeqaKs, @Jax367, @kaoru0822-kitauji, @NIU-123370, @shoyann, @viniciusdsandrade, @xeropresence, @zaydiscold.
- **Bun updates:** locate global installations before changing directories and reuse parsed client activation during maintenance. The update flow is covered with package-manager/filesystem simulations; a real Bun global installation update remains unverified. (#1735, e90acae, b045df1). Thanks @xeropresence.
- **JavaScript relationships:** preserve loader-specific package/TypeScript/CommonJS boundaries, exact file-URL and source-map identity, Electron intrinsic receivers/IPC guards and chunk metadata. Index repeated lookups and retain completed facts through resource limits and cancellation. Real Electron integration, Bun worker integration and failure-path cleanup remain unverified where the recorded lanes use fixtures. (#1740, #1759, issue #1748, #1762, issue #1761, #1767, #1788, issue #1781, issue #1782, #1789, #1799, issue #1793, #1827, issue #1802, #1833, issue #1831, #1857, issue #1842, #1871, #1874, #1905, #1912, issue #1909, #1915, issue #1911, #1916, #1921, #1934, #1939, issue #1881, issue #1882, issue #1883, #1941, #2062, issue #2058, #2104, #2422, #2475, #2737, issue #2663, d3088c3, 1dfb933, f8513a4, b8fab74, 42b0ed1, c0904b4, 9f67e44, e4532b5, 1c37914, 5ab0cbb, b7169c8, f43fc02, 3ae826c, 1b95302, eaa9616, c923fb0, c7a890d). Thanks @Aurantium-47, @baron, @chqcjq, @coygeek, @cyanseek, @fengdwx, @flitzrrr, @immanuwell, @kaoru0822-kitauji, @N0zoM1z0, @Nelglor, @ranmori, @rudycelekli, @shoyann, @xu91102.
- **Browser observations:** preserve effective source-map URLs, empty query/fragment identity, response-body provenance, service-worker policies and explicit uncertainty for malformed events. Bound discovery lifetimes and retain cleanup ownership. Interrupt/retry/failure cases validated with controlled CDP/session fixtures do not establish those paths in real Chromium. (#1742, issue #1729, #1829, #2074, #2099, #2239, issue #2169, #2477, 486b567, a82e37c, a8d4984, 966f7cc, 221c856, 951b095, f09bb8a, 6bd2b28). Thanks @1052326311, @chAng-L19, @chqcjq, @coygeek, @evenafterallisaid, @fisforfaheem, @itsF4LCON, @N0zoM1z0, @shayanxcyber.
- **Managed metadata/CIL:** preserve ExportedType and pointer-table ownership, generic/array/function-pointer/modifier signatures, ReadyToRun host identity, metadata ExtraData and signed zero. Charge retained facts and decoded instruction counts instead of broad decoding bounds; malformed layouts remain caller input errors. (#1743, issue #1736, #1768, #1822, issue #1801, #1828, issue #1812, #1835, issue #1832, #1886, #1893, #1897, issue #1878, #1943, issue #1940, #1985, #2194, issue #2191, #2437, 52e76c5). Thanks @ac1982, @chqcjq, @fisHarly0, @flitzrrr, @JasonBuildAI, @JayOfTheKeyboard, @jhuang-tw, @kaoru0822-kitauji, @N0zoM1z0, @Nelglor.
- **Hopper failure ownership:** preserve startup/process outcomes, retain cleanup leases across one-shot failures, wait for late bridges, and stop owned Linux demo children when their REA owner exits. Denied/crashed/late-bridge/queued-request failure paths use simulated process or bridge fixtures; they are not fresh installed-Hopper verification. (#1763, issue #1751, #1817, #1866, #1927, #2474, #2499, issue #2459). Thanks @coygeek, @Joshwong1908, @kaoru0822-kitauji, @N0zoM1z0, @rudycelekli.
- **IDA session boundaries:** retain non-x86 call coverage and unresolved-procedure uncertainty, and bound private universal-Mach-O inputs to the exact selected slice. Transient headless busy recovery was exercised on macOS arm64 IDA Pro 9.1; Linux headless, attached GUI navigation and worker-reaped cleanup paths retain their documented verification gaps. (#1764, issue #1712, #1778, issue #1766, #1785, issue #1769, #1906, issue #1794, #2201, issue #2139, #2291, issue #2285, #2324, 12fa8fd). Thanks @akushonkamen, @coygeek, @kaoru0822-kitauji, @N0zoM1z0, @nikolay-dementiev, @zecaro.
- **Input and capability diagnostics:** identify invalid paths, format refusals, missing host tools and non-retryable errors without losing caller selections or retryable capability facts. Foreign execution/device mutation annotations remain destructive, analysis-target text is untrusted, and output ordering follows code points rather than host locale. (#1770, #1867, #1869, issue #1855, #1872, #1879, issue #1853, #1899, #1902, #1904, #1908, #1925, #1987, issue #1979, #2004, issue #2002, #2026, #2091, #2133, issue #2129, #2145, issue #2143, #2472, #2478, issue #2454, #2494, #2507, #2509, #2708, 3d83135, c9fed50, 8b18171, 7a2cd1e). Thanks @astralyx0129, @CassieFox23, @DeryFerd, @dollarsmoney, @fisforfaheem, @flitzrrr, @Ha1baraA11, @jimpablo, @kaoru0822-kitauji, @larinyo, @N0zoM1z0, @rudycelekli, @SII-YDD, @viniciusdsandrade, @XiaoBinGan.
- **Android analysis:** retain decoded values, duplicate-class inventories and executable static initializers, reject malformed JADX UTF-8, and keep inline search provenance. Apktool accepts `--no-strings` and explains host requirements. Windows batch-launcher selection also resolves PATH/PATHEXT before choosing its launch mode. Recorded Apktool coverage is Linux/OpenJDK, and changed JADX/batch failure paths do not establish native Windows behavior. (#1777, issue #1774, #1876, issue #1846, #1890, issue #1850, #1946, issue #1945, #2707, issue #2672, 0677468, fe8d0bd, #2802). Thanks @akushonkamen, @coygeek, @HeadmasterEggy, @kaoru0822-kitauji, @N0zoM1z0, @psipher.
- **ADB acquisition:** preserve device paths and directory identity, prevent host destination collisions/overwrites, count UTF-8 logcat bytes and restricted permissions, and evaluate the complete Activity Manager start report. Launch attempts, status, activity and raw failure output remain observations; real-device timeout/mixed-report and Android 8 directory-read paths remain unverified beyond the documented fixtures. (#1962, #2212, issue #2175, #2221, issue #2220, #2359, c42232f, 55b6148, 3bdc873, c89972c, e1cd292). Thanks @coygeek, @dakjdakd, @DeryFerd, @huiq777, @sx4im.
- **WASM names and diagnostics:** preserve debug/custom-section names including NUL and leading BOM, accept unpadded WABT section rows, and avoid irrelevant tool-remediation advice on unrelated runtime-root failures. (#1963, issue #1956, #1967, #1981, #2084, #2102). Thanks @1052326311, @bugstan, @N0zoM1z0, @sathariels, @STiFLeR7, @viniciusdsandrade.

- **Source-map and path handling:** retain source-map entries when embedded-content counts differ or an optional `sourceMappingURL` is used, and keep `file:` URLs out of operator-relative path resolution. (#2873, #2886, #2882, issue #2821, issue #2883, issue #2577). Thanks @JFSAS, @rileygramlich, @shoyann, @shubhamahuja9999, @coygeek.
- **Native metadata:** accept declared facts in native dispatch inventories and share native verification input diagnostics. (#2906, #2901, issue #2564, issue #2621). Thanks @ShitK, @coygeek.

### ⚠ BREAKING CHANGES

- **Runtime attachment state:** `attached` may be `null` in JavaScript, browser and Electron discovery/inspection results. Treat null as unknown; do not coerce it to false. (e55ef72).
- **Source maps:** original-source and mapping rows preserve a null source name when unavailable. Handle null explicitly instead of expecting an invented unknown-source string; new index fields remain optional when reading older Evidence. (ee50ed1).
- **Streamed filtered JSON:** `--filter-output` now emits JSON `null` instead of `{}` when the selected value is null; consumers must distinguish a present null from a missing selection. Use `--full-output` when an object envelope is required. (#2333). Thanks @Jackmeson1.
- **Call graphs:** `get_call_graph.normalized_result` is now `{ graph, limitations }`; read traversal-depth groups under `graph` and retain relationship-specific caveats. Contract/fixture validation does not establish new Ghidra or IDA engine coverage. (5dfb9d0).
- **MCP discovery:** `binary_session` no longer repeats `server_identity.catalog.tools`. Use the connected server tool list, grouped `tool_availability` and provider capabilities; see [MCP contracts](docs/reference/mcp-contracts.md). Origin: 6395e8d. (#1988). Thanks @kaoru0822-kitauji, @N0zoM1z0.

- **Provider admission:** MIPS targets with unresolved GNU ABI attributes are refused. Supply supported ABI declarations. Saved Hopper databases on macOS are unavailable because the launcher cannot run the analysis bridge when opening a database; select an executable target instead. Database support requires a script-capable database launch route. (d4bd65c).
- **Segment extents:** `binary_overview` segment length may be null when Hopper coordinates cannot establish a finite extent in one address space. Preserve unknown rather than converting it to zero or a saturated value. (36db19c).
- **Invocation identity:** `server.command_path` may be null, and registration/setup statuses or doctor classifications may be unknown. Preserve these states and establish the actual invocation before treating a registration as aligned. (187f113). Thanks @hemv-857, @qorvr.
- **ADB installation:** the optional `replace` input is unchanged. Results now require `replace_requested` to record the requested `adb install -r` mode; `replaced` is nullable because prior device package state was not observed. Update result readers to accept null instead of treating reinstall intent as proof of replacement. (864314a).
- **Managed/native verification:** unresolved P/Invoke results may retain `matched_native` and candidate facts when module identity is unknown. Interpret `status`, `basis` and `limitations`; `module-identity-unknown` does not verify correspondence, and unresolved no longer implies empty observations. (3f6b575).

Full contribution record: 893 commits and 529 merged PRs.


## 6.4.0 (2026-10-11)

### Highlights

- Android: added device inspection, split-APK acquisition, logs, screenshots, file transfers and explicit app lifecycle actions through ADB, plus manifest and localized-string decoding with Apktool. (#1552, #1556) Thanks @3QL.
- JEB: browse project units and decompile selected items through a caller-started local JEB MCP server. (#1536) Thanks @3QL.
- Large analyses: discover retained Evidence without loading every payload, and inspect JavaScript graphs, binary layouts and function dossiers through summaries and selected views. (#1682, #1568, #1570, #1345, #1507, #1247) Thanks @jhuang-tw, @kaoru0822-kitauji, @N0zoM1z0.
- JavaScript: isolate source analysis in an owned process with configurable heap and timeout limits; retain completed facts and explicit unknowns when analysis runs out of resources. (#1651, #1563, #1565) Thanks @N0zoM1z0, @peter-research.
- Ghidra: configure import language/compiler specifications and seed functions, code and labels before auto-analysis. (#1667) Thanks @sqmagellan.
- RPC discovery: recognize supported tRPC calls, HTTP-link URLs and named GraphQL operations in JavaScript applications and web bundles. (#1670) Thanks @pompiliodonatoapp.

### Changes

- Added Ghidra support for Windows PE DLLs and bounded MIPS ELF analysis, including carved MIPS inputs with incomplete section tables. Windows P0 remains read-only. (#1303, #1362, #1629, #1290, #718, #1619) Thanks @bqw371, @jaelliot, @kvalls, @N0zoM1z0.
- Enabled `set_address_name` and `set_addresses_names` for Ghidra sessions with mutation authority, including namespace-aware data labels and per-address batch results. (#1635, #1634) Thanks @giri256.
- Recovered additional signed AArch64 relative jump-table patterns. (#1592) Thanks @RishTheFish21.
- Added PE resource inspection and read-only NativeAOT metadata parsing for supported x64 PE32+/.NET 8 RTR 9.1 inputs. The NativeAOT parser’s Windows-host Ghidra workflow remains unverified on a real Windows host. (#1482, 76d8f68, #1254) Thanks @N0zoM1z0, @thangldw.
- Added Pi, Hermes and Qwen Code setup, including Hermes active-profile support. (#1376, #1403, #1415, #1409) Thanks @rasatpetabit, @yiliang114, @zaydiscold.
- Added `REA_MCP_INPUT_SCHEMA_PROFILE=compact` for size-capped MCP clients such as Kimi/Moonshot, while retaining canonical runtime validation. (#1514, #1580, #1484, #1581) Thanks @haythemsellami, @N0zoM1z0.
- Added live process-capture progress and optional `finalization_ms` to capture shutdown output before timeout escalation; cancellation remains immediate. (#1483, #1583, #1252, #1253, [modelcontextprotocol/typescript-sdk#2997](https://github.com/modelcontextprotocol/typescript-sdk/issues/2997)) Thanks @N0zoM1z0, @nikolay-dementiev, @sathariels.
- Improved Codex onboarding and recovery from observed client, PATH and provider blockers. (#1613) Thanks @N0zoM1z0.
- Reduced redirected JSON and terminal output size, and deferred heavy imports until their commands need them. (#1413, #1450, #1439, 21dbcf7) Thanks @kaoru0822-kitauji.

### Fixes

- Electron analysis: follow renamed and default-imported APIs and optional calls, ignore overwritten identities and media preload attributes, and resolve packaged `app.asar` pages and unpacked companions. (#1391, #1393, #1400, #1664, #1673) Thanks @kaoru0822-kitauji, @marnixpluim, @N0zoM1z0, @suninrain086.
- JavaScript data flow: preserve returned/yielded reference uncertainty, invalidate property-stored aliases correctly, and retain bundled-module runtime scope. (#1437, #1445, #1471, #1577, #1428, #1442, #1449, #1576) Thanks @CassieFox23, @dakjdakd, @N0zoM1z0.
- JavaScript packages: resolve exact exports subpaths, preserve trailing-slash directory requests and exact CommonJS keys, and respect shadowed `require` bindings. (#1424, #1615, 5485483, 8b2f851, f998fcb, 1e51c73, #1365) Thanks @akshitkhokhani, @AWUQAQ, @immanuwell, @rudycelekli.
- Large JavaScript inputs: handle oversized inline source maps, deep returns and reassignment loops; avoid argument expansion limits and yield during large analysis passes. (#1386, #1368, #1390, #1539, #1525, #1542, #1545, #1557, #1380, #1401, #1538, #1462) Thanks @cold-atom, @KadirJeager, @kaoru0822-kitauji, @marnixpluim, @N0zoM1z0, @rudycelekli.
- JavaScript receivers: expand escaped methods once, index returned-object targets, and avoid replaying earlier writes or duplicating retained graph allocations. (#1517, #1537, #1444, #1601, #1495) Thanks @CassieFox23, @geekwolf, @kaoru0822-kitauji, @N0zoM1z0, @zeynelacikgoez.
- Browser captures: retain WebSocket URLs, empty connections and frame order; compare only common known payload coverage and preserve incomplete WebMCP replay coverage. (db4e360, aa257ea, e52c0a7)
- Browser scenarios: seed storage in the correct partition, normalize loopback attach identities, retain declared-secret redaction and require verified lineage before Windows Electron signals. (#1604, #1590, #1588, 8b4c3de, #1497, #1591, #1589) Thanks @Adolanium, @akushonkamen, @dakjdakd.
- Added Termux Android browser-scenario support. (#1655) Thanks @tyloryang.
- Web inputs: accept BOM-prefixed HAR, preserve the first duplicate DOM attribute and resolve SVG/XLink URLs in HTML and XHTML. (#1509, #1516, #1602, #1683, #1496, #1586) Thanks @CassieFox23, @kaoru0822-kitauji, @sathariels, @taljeri.
- Screenshot comparisons: validate PNG chunks, distinguish corruption from unsupported encodings and bound comparison memory. (4e4b15b, b3e977e) Thanks @rudycelekli.
- Archives: preserve case-distinct names, report collisions at their diverging segment, detect nested formats from bytes and reject Windows alternate-stream extraction paths. (#1480, #1505, #1553, 573598c, #1470, #1491) Thanks @CassieFox23, @kaoru0822-kitauji.
- Cleanup: retain failed readers, ASAR handles, output trees and provider workers for retry without discarding completed output or partial observations. (ffe0574, de0d341, 3f8c51e, d1235fa, 026126e)
- Providers: canonicalize IDA workspace roots before identity checks, respect IDA cancellation, serialize JEB acquisition and correct Ghidra no-return/imported-symbol recovery. (#1481, #1419, 5f30ea6, f88c990, 49e6f00) Thanks @AS9929, @JonahSimon, @Y0UW1SH.
- Binary metadata: respect PE/.NET section extents, bound binary-plist expansion, scope keyed-archive traversal and decode app `Info.plist` files without `plutil`. (#1678, #1515, #1378, #1476, 975dff2, 76296c5) Thanks @jayhemnani9910, @kaoru0822-kitauji, @rudycelekli.
- Windows runtimes: preserve drive-root paths when creating private provider directories. (ee46323)
- Compatibility: load Windows native controls under Node-API hosts with renamed executables, preserve dylib directory requirements, support Wakaru 1.x and reject directory-valued Hopper launchers. (#1531, #1623, #1540, #1426) Thanks @evenafterallisaid, @Fazmin, @pionxzh, @xeropresence.
- Reference imports: normalize internal symlink lookup consistently, preserve exact paths and exclusion provenance, report root access failures and reject FIFO replacements without blocking. (#1535, 2ca3ad2, 6636045, 3967cfa, f1c58cc) Thanks @anujsingh-cse.
- Setup: honor active configuration and skill roots, preserve configured MCP environments, validate Hermes/OMP profiles before writing, recognize Omarchy and retain recovery backups. (#1504, #1607, #1528, #1562, #1662, a011485, #1606, #1521, #1561) Thanks @Adkid-Zephyr, @CassieFox23, @LuisTaffelli, @N0zoM1z0, @peter-research.
- Process capture: retain descendant lineage after launcher exit, preserve identity uncertainty before signaling and release terminals after observation failures. (80896a1, c916850) Thanks @Y0UW1SH.
- CLI/MCP errors: accept JSON files for web comparisons, preserve native option help and union correction details, remove invalid aliases and validate doctor against its discovered output contract. (#1397, #1395, #1425, #1461, 8b4c96e, #1421, #1454) Thanks @Fazmin, @kaoru0822-kitauji, @N0zoM1z0.

### ⚠ BREAKING CHANGES

- WebSocket results: use `network.websocket_connections` instead of `network.websocket_events`. Connections contain `request_id`, `url` and `events`; allow `payload_bytes: null` when size is unknown. No legacy alias remains. (db4e360)
- Direct resource APIs: pass a caller-owned `ArtifactResourceScope` to inventory/extraction, JavaScript analysis, reference imports and web exports; retain it through cleanup/shutdown. For `readJavaScriptArtifactFiles`, scope is argument three and abort signal is argument four. Keep each root inventory source’s single cleanup owner. Use `OwnedFileHandle` owners, injected ASAR `fd`/`read` handles instead of `createReadStream`, VCS `Result` values, and `WebScriptExportError`’s options object. CLI/MCP inputs for the scoped operations are unchanged. (ffe0574, 53e7fad, 684199b, be75ed5, be6272f, e0e49e9, 95a77b6)
- Saved reference graphs: exclusions require their matching `pattern` and distinguish `project-ignored` from `default-ignored`. Re-import graphs missing that provenance. (6585293)
- Terminal captures: keep initial and resized buffers within 1,000,000 cells using `columns × (rows + scrollback)`; oversized scenarios are rejected before launch. (f9ea9a9)
- Optional agent-verification reports: accept schema version 4, nullable `expectedFirstTool` and `targetClarificationPassed`. Production CLI/MCP contracts are unchanged. (#1613)
- Capture comparisons: recapture both sides with matching `literal-replacements-v1` semantics when custom normalization patterns are used. Legacy unversioned pattern captures remain readable but cannot be compared with new pattern captures; captures without patterns are unaffected. (#1456, 2b6f14f) Thanks @Madhavan006, @N0zoM1z0.
- Artifact graph edges: read child artifact IDs and paths from the occurrence selected by `occurrence_id`, not edge fields `child_artifact_id`/`logical_path`. Earlier inventory Evidence no longer validates against the new commitment. (#1493) Thanks @kaoru0822-kitauji.
- Semantic graph schema: nodes and relations no longer include `identifier_strategy`, and relation IDs no longer hash it. Earlier Evidence no longer validates against this schema. (#1474) Thanks @kaoru0822-kitauji.
- Semantic identities: select IDs from the parent graph; read exact event names from `event_name`, endpoints from `endpoint` and literal values from `properties.value`. New analyses use digest-based IDs for long/reserved event and endpoint names and `value-sha256` literal role keys, with shorter labels; string literal labels now read `string literal`. Previously stored graphs retain their original IDs and remain valid workflow inputs. (#1427, #1423, #1407) Thanks @N0zoM1z0.

### Contributors

- Thanks also to @BaaRai, @commit-regrets, @coygeek, @Franky100-pig, @inii-sayaa, @jopemachine, @JosephDemarest, @keemsisi, @Totopo27 for contributions included in this release.

Full contribution record: 336 commits and 163 merged PRs.

## 6.3.0 (2026-10-09)


### ⚠ BREAKING CHANGES

* **captures:** Historical captures without current producer accounting or transaction identity, and web diffs missing accessibility or storage dimensions, are rejected. Preserve original captures and recapture with the current producer; update comparison consumers to include every dimension rather than synthesizing missing observations. See the [process capture guide](docs/guides/runtime/process-capture.md) and [browser scenario contract](docs/guides/web/browser-scenario-contract.md). (3283a45)
* **browser:** JSON shape paths now contain typed property and array-element segments. WebMCP input_schema_shape is replaced by input_schema and input_schema_sha256, retaining declared examples and defaults.
* **process:** Filesystem digest omission entries now require system_code; budget and changed-file omissions use null, and unavailable-file omissions preserve the operating-system error code.
* **contracts:** Provider analysis outputs must explicitly supply metadata previously repaired with defaults; unsupported nullable facets must be reported as null.
* **javascript:** Semantic graph facts now store evidence context IDs and locations. Graph and semantic trace results require an inline evidence_contexts table.
* **contracts:** source-map URLs now live in target observations selected by declared_url_sha256, and doctor skill identity no longer emits installed_catalog_digest. Use the documented observation join and identity.skill.state instead.
* **javascript:** remove the never-incremented truncated_scopes statistic from JavaScript application analysis results and schemas.
* **native:** Objective-C attribute tokens now contain only name and value. Properties report nullable atomicity and readonly facts; class flags, ivar counts, and method requirement flags are nullable when unobserved.

### Features

- Apply Ghidra's call0 prototype to Xtensa ELF declarations, preserve caller conventions across checkpoints, and give new callback types the active call0 default. #16940. Thanks @Entrpi. Verify edited callback conventions through the owned Program checkpoint and reject overwritten-input pseudocode.

* **setup:** register OMP during setup (#1301) (8b4c359)
* **javascript:** record Electron integrity mismatches (7915ee5)


### Bug Fixes

* **inspector:** retain observations after capture failures (dea3498)
* **artifacts:** bind ASAR interpretation to owned snapshots (d79317c)
* **artifacts:** infer legacy Mach-O simulator platforms (5aa2002)
* **artifacts:** preserve archive facts and Unicode path identity (5751f5c)
* **artifacts:** reject incomplete inventoried extraction (5e8fb53)
* **artifacts:** retain DMG ownership through uncertain attachment (a27794c)
* **artifacts:** validate only active extraction entries (cfb12e4)
* **browser:** follow only HTTP redirect statuses for source maps (82bbe74)
* **browser:** preserve payload shapes and WebMCP declarations (4951a89)
* **browser:** release attached viewport overrides without resizing the external page (f6cfbfc)
* **browser:** retain attached scenario emulation until cleanup (a0523b3)
* **browser:** retain malformed redirect diagnostics (617cd84)
* **browser:** serialize attached scenarios through cleanup settlement (cfce91d)
* **ci:** scope verification and reuse native runners (#1344) (d5cb8ae)
* **cli:** avoid duplicate primary cleanup diagnostics (37fcea7)
* **cli:** classify JSON input permission denials (08daf05)
* **cli:** classify oversized JSON inputs (f7cf4c8)
* **cli:** stream JSON inputs beyond the whole-document string limit (#1360) (6ce3288), closes #1331
* **cli:** stream JSON results at the shared command boundary (810107a)
* **contracts:** advertise NUL with a portable hex escape (3f59a84), closes #1329
* **contracts:** require observed provider output metadata (a4ba8ae)
* **electron:** preserve unrepresentable numeric option evidence (41a228c)
* **evidence:** order canonical projections independently of locale (614fb76)
* **files:** reject nonregular capture and JSON inputs (5f16124)
* **filesystem:** reject unstable artifact targets (7829b1a)
* **ghidra:** reject a native decompiler built for another host (#1280) (3728c82), closes #1192
* **ghidra:** retain process ownership after failed launch rollback (07675f7)
* **ghidra:** verify dense jump tables on an optimized fixture (#1374) (73a664b)
* **hopper:** allow restart after verified owned-provider shutdown (1c12349)
* **hopper:** probe interior navigation from multi-byte instructions (#1285) (bf934d5)
* **ida:** compare admitted document paths consistently (890bb66)
* **javascript:** avoid positive-zero evidence for signed zero (9055bd6)
* **javascript:** decline source-map UNC references with an unusable host (#1372) (f504c2a)
* **javascript:** distinguish prefix-only builtins from packages (2b4abbf)
* **javascript:** honor module-sync package exports (#1361) (d0e6069)
* **javascript:** parse declaration artifacts in ambient mode (4896adc)
* **javascript:** preserve agreeing module provenance (db171be)
* **javascript:** preserve capture-time guards and ordering (001851f)
* **javascript:** preserve semantic evidence through satisfies (e995b19)
* **javascript:** preserve uncertainty after references escape to calls (#1292) (355a292)
* **javascript:** reject invalid package exports configurations (7a4f268)
* **javascript:** resolve exported callables through lexical bindings (#1351) (a9f5dad)
* **javascript:** resolve query-only HTML references to their document (55a46f7)
* **javascript:** retain array identity after length mutations (4bcea1a)
* **javascript:** retain conditional mutation ordering uncertainty (b8a8190)
* **javascript:** retain distinct module provenance path components (2bd7de6)
* **javascript:** retain unresolved value frontiers in provenance queries (3e19875)
* **javascript:** store source map URLs once (ed8fcae)
* **json:** preserve runtime limits across JSON file readers (#1350) (9c4a68b)
* **managed:** bind graph facts to their source Evidence (cc7b5af)
* **mcp:** admit composed analysis through result bookkeeping (e11f4d3)
* **mcp:** advertise object roots for union input schemas (#1373) (39dabd0)
* **mcp:** advertise primitive semantic literal seeds (f62b449)
* **mcp:** preserve JavaScript workflow identity validation (#1366) (53ed942), closes #1364 #1065
* **mcp:** retry failed shutdown resources and retain failure reasons (e64678e)
* **native:** distinguish symbol definitions from metadata (70bad53)
* **native:** preserve unknown Objective-C metadata (b112d44)
* **native:** refuse to list architectures of non-Mach-O targets (#1325) (1b73b5a)
* **native:** retain LLDB cleanup ownership through client close (7ad353f)
* **process:** keep unobserved file contents unknown (#1358) (f91f279)
* **process:** retain per-file digest open failures (415145d)
* **reference:** report malformed UTF-8 before import parsing (f166a2a)
* report malformed application evidence as input errors (218c131)
* retain completed observations when later analysis steps fail (35f121f)
* **setup:** install the skill for Claude Code (b4a1919)
* **setup:** recognize supported Nobara hosts (f0dc233)
* **skill:** pin packaged commands to the shipping package version (2793672)
* **skill:** pin packaged commands to the shipping package version (#1346) (f39e71c)
* **snapshot:** preserve complete investigation revision histories (#1354) (1c0cc8a)
* **targets:** cancel resolution before provider admission (f3c4a33)
* **update:** preserve disabled client registrations (abf5e24)


### Performance Improvements

* **javascript:** index version relationships once per comparison (#1347) (b1e85ad)
* **javascript:** validate the version change graph once (#1370) (037709a)
* **json:** encode streamed JSON iteratively (#1322) (56598be)


### Code Refactoring

* use canonical implementations and types directly (765e809)
* **artifacts:** remove unused root classifier (5291bca)
* **artifacts:** test inventory changes at materialization boundary (750fb65)
* **browser:** open scenario sessions without a factory wrapper (d1983a4)
* **catalog:** import CLI metadata from its owner (8c96baa)
* consolidate boundary semantics and prune redundant tests (392f1f3)
* **javascript:** normalize erased expression syntax once (b628bba)
* **javascript:** parse runtime evidence into one verified owner (006b295)
* **javascript:** remove obsolete scope truncation statistic (449d570)
* **javascript:** share Babel child traversal (0f10499)
* **javascript:** share semantic evidence at fact construction (e3bbb9a)
* **process:** remove duplicate observation and trace entry points (070339a)
* **providers:** use canonical artifact and managed identities (87f0051)
* **reference:** simplify malformed UTF-8 handling (377df71)
* remove obsolete source exclusions and identity wrapper (44c92f8)
* remove single-use forwarding helpers (4144e45)


### Documentation

* keep license sections text-only (e10f1f0)
* align translated README artwork and layout (ccfbe87)
* add README artwork and refine closing sections (4b8e744)
* add repository-local REA tool design skill (7738c1f)
* celebrate 40,000 GitHub stars 🎉 (3edb217)
* celebrate 40,000 GitHub stars 🎉 (5ecc98a)
* consolidate agent guidance around ownership and boundaries (ba44222)
* **contracts:** explain canonical URL and skill metadata ownership (e36afa1)
* correct MCP error and capture import guidance (077d6c4)
* correct README setup and runtime guidance (5b3715e)
* explain CI scope and native runner reuse (#1348) (6c9161d)
* prune repeated contributor and tool design instructions (5d79387)
* remove retired architecture and migration artifacts (7a0c800)


### Tests

* share the client registration command to restore the jscpd gate (#1317) (5d16be2)
* **mcp:** remove arbitrary schema inventory thresholds (24673aa)
* **android:** allow provider readiness under load (961c3c3)
* **artifacts:** verify extraction races with real filesystem changes (1ac8389)
* **browser:** avoid duplicating source-map listener setup (9367dc1)
* **browser:** report redirect status cases independently (5a61562)
* **cli:** remove duplicate malformed JSON assertion (5d32e42)
* exercise source test selection through Git and Vitest (25711ad)
* **filesystem:** bound FIFO regressions at consumers (0bfb6e0)
* **ghidra:** allow rollback tests to reach spawned process (d761d73)
* **javascript:** share primitive expansion producer fixtures (c867bcd)
* **javascript:** share semantic graph test facts (ac356c4)
* **javascript:** verify distinct module origins through reconstruction (96b2b24)
* **json:** remove assertions covered by CLI output consumers (a959a83)
* **managed:** include shared dossier fixture in artifact inputs (66a20a2)
* **native:** retain trace diagnostics when observed hits differ (048b798)
* **package:** share validated native dossier fixtures (ca90109)
* **process:** publish capture readiness atomically (74be526)
* **process:** report cleanup details on cancellation failures (79d5b9a)
* **process:** use owned CLI and workspace fixtures (4940a86)
* share snapshot replay and managed graph fixtures (d83cbd2)


### Continuous Integration

* enforce architecture guards with portable checkout paths (ecc67ca)

## 6.2.0 (2026-10-09)


### ⚠ BREAKING CHANGES

Read the [6.1 to 6.2 migration guide](docs/migrations/migration-6.2.md) before upgrading. REA's `always-bump-minor` policy includes breaking changes; 6.2 is not a backward-compatibility promise. Preserve original saved files and regenerate missing observations rather than fabricating identities or facts.

* **MCP / Evidence / snapshots / artifacts:** Success results are direct canonical Evidence; read `normalized_result` rather than the old `result`/`evidence` wrapper. Evidence requires nullable `analysis_profile`, session provider aliases are removed, snapshots require complete profile-bound query records, and artifact roles/permissions belong to occurrences. Recreate incompatible saved data; adding fields without recomputing their semantic identity is invalid. (63bf914)
* **Process captures:** Legacy v3 conversion is removed. Explicit executable identity and `event_journal` are required; retain old captures and recapture when current comparisons are needed instead of inventing launch identity or event order. (2a77469)
* **Cleanup and evaluation:** A one-shot analysis reports cleanup failure while preserving the completed observation or primary diagnostic. Handle `cleanup_incomplete` and retained observations/resources. Configured agent-evaluation fixtures require Evidence-backed correctness, not routing or answer wording alone. (#1211, 27a9cea)
* **JavaScript:** Return-field projections require explicit presence; export-shape changes carry both sides' presence and property inventory coverage. Semantic object operations retain complete `property_path` segments. Regenerate old analysis and distinguish unknown values from unknown presence. (475a0f8)
* **Function comparisons:** Remove the unreachable `truncated` dimension state and `summary.truncated` counter; update enum and display consumers while retaining explicit `unknown` facts. (5510b27)
* **Historical sources:** Unreadable/unknown symlink targets require `target: null`; external targets retain the observed absolute target. Reimport graphs containing display placeholders such as `<outside-root>` and handle nullable targets. (b7b4333)

### Features

* **javascript:** report observed export property presence (#1160) (45e3edc)
* **mcp:** select views of retained analysis results (#1180) (db675f1)
* **website:** add an Aegis APK code-generation showcase (0270dd5)
* **website:** add an Android showcase and clearer project prompts (6cc817e)
* **website:** add beginner examples and synchronized publishing (0fec65d)
* **website:** add beginner examples and synchronized publishing (#1203) (0fec65d)
* **website:** add Discord link beside GitHub badge (cc39fc5)
* **website:** add homepage navigation and faster reading paths (863674b)
* **website:** add homepage navigation and faster reading paths (c94f06d)
* **website:** add homepage navigation and faster reading paths (#1213) (863674b)
* **website:** add search metadata and automatic sitemap (99f257b)
* **website:** add search metadata and automatic sitemap (b8851cb), closes #1283
* **website:** clarify reverse engineering and showcase goals (e750c26)
* **website:** explain REA through a first investigation (5160d9b)
* **website:** explain REA with Calculator and a playable dinosaur lab (11b9f03)
* **website:** lead with the playable dinosaur example (19c52f5)
* **website:** show manual analysis beside a one-prompt workflow (291bc6f)


### Bug Fixes

* **dev:** accept formatter-ignored staged documentation without failing the commit hook; malformed JSON remains rejected. (bd2db2f)

* **release:** publish reviewed release-PR merges from their exact reviewed source. (c12bad7)

* **android:** support owned JADX stdio on Windows (#1276) (636b245), closes #1262
* **android:** validate engine archive prerequisites (#1145) (e9ebfb9)
* **apple:** report unusable dylib-resolution roots as invalid input (6a1e558)
* **apple:** report unusable dylib-resolution roots as invalid input (24a30fd)
* **artifacts:** keep cancellation and the caller path in extraction refusals (37025cc)
* **artifacts:** keep cancellation and the caller path in extraction refusals (eacf846)
* **artifacts:** match lipo arm64e variant names to their FAT slices (de5bfec)
* **artifacts:** match lipo arm64e variant names to their FAT slices (0b32577), closes #1168
* **artifacts:** name only host-available workflows for non-archive plists (f4c99ab)
* **artifacts:** name only host-available workflows for non-archive plists (2295855)
* **artifacts:** recheck failed DMG detaches before reporting cleanup failure (#1155) (58a91f0)
* **artifacts:** refuse unsupported extraction formats before scanning (8e74c9c)
* **artifacts:** report encrypted archive entries as unsupported extraction (de43da7)
* **artifacts:** report non-archive keyed-archive selections as unsupported targets (fef38e4)
* **artifacts:** report non-archive keyed-archive selections as unsupported targets (8c5088c)
* **artifacts:** report wrong target kinds as unsupported targets (b34bdcd)
* **artifacts:** report wrong target kinds as unsupported targets (637bcb5)
* **browser:** classify export-web-scripts capture selection failures by cause (ddaa183)
* **browser:** classify export-web-scripts capture selection failures by cause (8c5e34c)
* **browser:** report Windows HAR heap exhaustion (#1147) (1393507)
* **browser:** retain scenario observations across failures (614e0c2)
* **browser:** retain scenario resources until cleanup succeeds (88640f6)
* **ci:** pass selected environment to Windows Ghidra fixture (#1281) (f085589)
* **cli:** advertise defaulted inputs as optional in --schema and help (#1175) (b4927a0), closes #1169
* **cli:** cancel routed JavaScript analysis in rea analyze (#1156) (089bbf5)
* **cli:** complete cleanup after relayed interrupts (#1202) (911152a)
* **cli:** list the read failure cause for an unreadable JSON input file (db0afce)
* **cli:** list the read failure cause for an unreadable JSON input file (6020df5)
* **cli:** resolve xrefs symbol selectors after address validation (#1209) (7e9c911)
* **config:** name the rejected setting and its constraint in configuration errors (c3acc34)
* **config:** name the rejected setting and its constraint in configuration errors (0a0244d), closes #1184
* **doctor:** find the Homebrew Hopper cask without writing Homebrew caches (98b07d0)
* **doctor:** find the Homebrew Hopper cask without writing Homebrew caches (a503376), closes #1165
* **domain:** report target read-permission denials as access_denied (f36c10f)
* **domain:** report target read-permission denials as access_denied (d0ff57a), closes #1188
* **electron:** resolve effective preload after option overrides (#1286) (411498d)
* emit v-mode-compatible patterns for tool schemas (#1220) (f0da05f)
* **errors:** report caller-selected evidence path failures as invalid input (d4a598e)
* **errors:** report caller-selected evidence path failures as invalid input (db177c9)
* **evidence:** cancel exports before atomic publication (16624f1)
* **ghidra:** classify modern Swift manglings in swift type analysis (#1208) (6935dc7)
* **ghidra:** do not run Java from a relative JAVA_HOME in doctor and setup (04a516b)
* **ghidra:** do not run Java from a relative JAVA_HOME in doctor and setup (c3f1698)
* **ghidra:** keep and name a runtime directory that close could not remove (5b769d3)
* **ghidra:** keep and name a runtime directory that close could not remove (b79d379), closes #1190
* **ghidra:** keep the NativeAOT target refusal's own recovery advice (f198993)
* **ghidra:** preserve decoded return flow evidence (b189c3c)
* **ghidra:** preserve decoded return flow evidence (bcc8a77)
* **ghidra:** reject relative installation and Java paths in doctor and setup (8998438)
* **ghidra:** reject relative installation and Java paths in doctor and setup (5356856), closes #1183
* **ghidra:** report NativeAOT host and target refusals as unsupported, not failures (cfb49eb)
* **ghidra:** report NativeAOT host and target refusals as unsupported, not failures (42c276a), closes #1185
* **ghidra:** resolve secondary symbols at function entries (#1195) (6fbdbd6)
* **ghidra:** stop dereferencing the removed error payload in address verification (b80bd2d)
* **ghidra:** stop dereferencing the removed error payload in address verification (59fbaa2)
* **ghidra:** use dot-free private session paths (c3fc6c3)
* **hopper:** keep the OS error when the FAT64 source cannot be reopened (9f5dc52)
* **hopper:** reserve Linux demo application before launch (#1158) (33d5ae0)
* **javascript:** allow cancellation during semantic graph commitment (#1218) (9405bd6)
* **javascript:** classify application input selection failures by cause (fe5291e)
* **javascript:** classify application input selection failures by cause (0a14bbb)
* **javascript:** keep Wakaru version stderr out of the refusal message (6489d58)
* **javascript:** match source-map originals that name parent directories (#1215) (889fb37)
* **javascript:** omit self-referential static references with disclosure (#1157) (b620e2a)
* **javascript:** preserve alias and container uncertainty (73e98b2)
* **javascript:** preserve graphs with async chunk self-references (#1152) (7220166)
* **javascript:** preserve property paths and uncertain slot presence (475a0f8)
* **javascript:** reject encoded separators joined by HTML URL whitespace (2ddd945)
* **javascript:** reject encoded separators joined by HTML URL whitespace (fb57c86)
* **javascript:** report located sources with differing digests as modified (#1216) (01174c4)
* **javascript:** resolve HTML script URLs after URL whitespace and percent decoding (d601b80)
* **javascript:** resolve HTML script URLs after URL whitespace and percent decoding (502528c), closes #1236
* **javascript:** resolve package exports targets only to the exact file (#1181) (2a620c0), closes #1174
* keep the Ghidra session root free of dot-prefixed path elements (a8b8288)
* **managed:** preserve literal library names during native matching (81b70bc)
* **managed:** separate metadata and signature completeness (2f02eff)
* **mcp:** advertise input patterns without look-around (1f099a6)
* **mcp:** advertise input patterns without look-around (a8701ea), closes #1282
* **mcp:** deliver tool errors within advertised schema contracts (da606ff), closes #1261
* **mcp:** deliver typed errors without invalid structured output (#1277) (7e96f25)
* **mcp:** emit portable Unicode NUL patterns (#1230) (aa5750c)
* **mcp:** measure tool errors against their text-only delivery (fe34ec2)
* **mcp:** measure tool errors against their text-only delivery (7b51121)
* **mcp:** only recommend exporting retained evidence (5f749c2)
* name host and tool requirements in optional adapter refusals (68cb02f)
* name host and tool requirements in optional adapter refusals (170d0bf)
* **native:** distinguish batch selectors from resolved entries (13c3b68)
* **native:** distinguish batch selectors from resolved entries (bfaa5a6)
* **native:** name the CLI flag that selects another plist (9b69503)
* **native:** name the plist selection that works when Info.plist is missing (5612496)
* **native:** name the plist selection that works when Info.plist is missing (a6fdf42)
* **native:** refuse truncated executable headers at target admission (d39a450)
* **native:** refuse truncated executable headers at target admission (0b04d38), closes #1189
* **process:** apply one timeout rule to both execFileOutput modes (3d32819)
* **process:** await cleanup on CLI and MCP cancellation (f6fe575)
* **process:** keep ports before a chunk-final period (184ed97)
* **process:** localize capture truncation diagnostics (#1284) (33bf585)
* **process:** normalize ports that end a sentence (098d769)
* **process:** normalize ports that end a sentence (db98a51)
* **process:** preserve numeric output and original PTY evidence (c5c75c3)
* **process:** preserve numeric output and original PTY evidence (00d8e44)
* **process:** preserve unknown filesystem absence in partial captures (c8544b1)
* **process:** refuse malformed timeouts for stoppable commands (136d4aa)
* **process:** refuse malformed timeouts for stoppable commands (59c91c8)
* **process:** require current captures and preserve cleanup failures (2a77469)
* **process:** retain known events from incomplete captures (5eb0049)
* **process:** stop cancelled Swift helper builds before removing their files (cf41561)
* **process:** stop cancelled Swift helper builds before removing their files (c717204), closes #1173
* **process:** stop timed-out commands with the caller's stop signal (4b38d18)
* **process:** stop timed-out commands with the caller's stop signal (063de50)
* **process:** treat non-ASCII letters as port continuations (ad813e4)
* **process:** validate terminal byte totals against retained frames (69833fb)
* **process:** validate terminal byte totals against retained frames (39eb058)
* **providers:** preserve observations and primary cleanup failures (0696bde)
* **reference:** represent unreadable symlink targets explicitly (b7b4333)
* restore caching, preserve failures, and verify fixture claims (#1211) (27a9cea)
* **server:** report 2025-era client identity and features in binary_session (e6abaef)
* **server:** report 2025-era client identity and features in binary_session (b8312fa), closes #1167
* **session:** require an open target for session-bound native and artifact tools (d8e314c)
* **session:** require an open target for session-bound native and artifact tools (cf77d07), closes #1166
* **session:** retain failed provider cleanup for lifecycle retries (#1260) (24a3aa0)
* **setup:** keep Codex TOML comments when adding or removing REA (f5539cf)
* **setup:** keep Codex TOML comments when adding or removing REA (e9c48a6), closes #1163
* **setup:** preserve initial backups and Codex comments (#1204) (6051cb2)
* **setup:** stop remaining uninstall removals after a client fails (fd975c7)
* **setup:** stop uninstall before removals when a client config is unsafe (4fb2f3e)
* **setup:** stop uninstall before removals when a client config is unsafe (5cc841d), closes #1164
* **snapshot:** report query workflow and Evidence counts separately (04aef6d)
* **snapshot:** report query workflow and Evidence counts separately (0e77953)
* **website:** clarify Android host and JDK requirements (5691606)
* **website:** identify publication verifier requests (e6905c1)
* **windows:** retain runtime authority after cleanup failure (af7a439)
* **windows:** retain unsettled jobs for cleanup retry (76b214e)


### Performance Improvements

* **mcp:** share repeated output schema definitions. (441813c)

* **hopper:** resolve string search records once per query (#1229) (9426c3f)
* **mcp:** reuse input schemas without losing caller guidance (#1162) (e1afbc1)
* **snapshot:** avoid redundant result copies and serialization (552634d)
* **snapshot:** avoid redundant result copies and serialization (569d2bc)


### Code Refactoring

* **domain:** remove obsolete comparison representations (5510b27)
* enforce canonical evidence and provider boundaries (63bf914)
* remove forwarding exports and redundant aliases (ad59531)
* **schemas:** share portable identifier and base64 patterns (#1227) (954badb)


### Documentation

* add French README translation (84094af)
* add French README translation (9664b2b)
* celebrate 30,000 GitHub stars 🎉 (6987cb0)
* celebrate 30,000 GitHub stars 🎉 (beca997)
* clarify REA has no affiliated cryptocurrency or token (#1214) (c2d8146)
* explain 6.2 contract and saved-data migration (#1304) (c267e99)
* **ghidra:** explain supported heap and CPU controls (#1278) (0c6852b), closes #1255
* keep the 30k milestone in Star History (#1217) (c399670)
* require focused brittleness cleanup and executable examples (d6832c3)
* thank feature request contributors (9db1fd0)
* **website:** continue the Calculator example with reconstruction (4578647)
* **website:** continue the Calculator example with reconstruction (18a1e8c)
* **website:** explain SEO maintenance and indexing follow-up (bb8ff2c)
* **website:** introduce the worked homepage examples (f6f5c16)
* **website:** invite deeper projects and reader feedback (3fb9ffa)


### Tests

* **apple:** verify compiled Mach-O root occurrence facts (#1300) (4bb4c6f)
* **artifacts:** assert asset-catalog target refusal only on macOS (44d5b4b)
* **artifacts:** pin per-occurrence roles for direct Mach-O roots and shared bytes (701d90a)
* **artifacts:** pin per-occurrence roles for direct Mach-O roots and shared bytes (b9e29c5), closes #1234 #1235
* **artifacts:** read /bin/ls slice layout from its FAT table (#1223) (c89b3a0)
* **artifacts:** verify compiled Mach-O roles and permissions (4bb4c6f)
* consolidate redundant assertions into boundary workflows (b71a591)
* **ghidra:** preserve selected verification resource limits (1c3766a)
* **ghidra:** size oversized annotations for canonical delivery (1e34197)
* **ghidra:** use host-native absolute session root fixtures (1e83d27)
* **javascript:** expect the invalid input_path code in the streamed CLI failure test (d186ca7)
* **mcp:** read bundle failures from public error content (69c3b32)
* **mcp:** read typed errors in canonical Evidence regressions (fd46cff)
* **mcp:** validate public error diagnostics in acceptance workflows (09058eb)
* **native:** assert batch identity in production registration (933fcb3)
* **native:** build the .app fixture executable with a complete Mach-O header (facaae8)
* **process:** check malformed capture choices concurrently (6020a0b)
* **process:** check malformed capture choices concurrently (48de11c)
* remove duplicate workflow examples and self assertions (d6d1cd2)


### Continuous Integration

* **website:** allow explicitly requested Pages-only publication (796b65e)
* **website:** allow explicitly requested Pages-only publication (864160d)
* **website:** allow explicitly requested Pages-only publication (#1205) (796b65e)
* **website:** publish Cloudflare and Pages from one artifact (761881c)

## 6.1.0 (2026-10-09)


### ⚠ BREAKING CHANGES

* **hopper:** Hopper regex mode uses ECMAScript Unicode syntax instead of Python re. Matching runs in a cancellable worker with a five-second deadline; literal mode keeps Unicode casefold matching.
* **hopper:** remove set_current_document. Use open_binary to switch targets; document arguments are scoped to the active target.

### Features

* **clients:** register Grok Build and Grok Bot during setup (#1134) (08561e0)
* **ghidra:** make the startup deadline configurable (#974) (d84bc8f)
* **website:** add GitHub link with live star count (2f59287)


### Bug Fixes

* **analysis:** bind overview document identity to the active target (#1094) (81b5104)
* **analysis:** resolve procedure identities and preserve literal queries (d830cb7)
* **android:** report actual provider readiness (c715af8)
* **android:** report startup and selector failure causes (6c13fc8)
* **apple:** account for repeated archive projections (e1df5e8)
* **apple:** budget Interface Builder decoding and projection (dbcf8c3)
* **apple:** classify empty dyld settings by consumer semantics (#1110) (fe297e5)
* **apple:** decode bundle plist bytes before executable lookup (d575a73)
* **apple:** decode Interface Builder XML byte encodings (#1095) (f8e143a)
* **apple:** derive dispatch coverage from located decode facts (488f448)
* **apple:** keep skipped catalog entries from reading as absence (a079af2)
* **apple:** report apps without asset catalogs as empty inventories (e2f0378)
* **apple:** report apps without asset catalogs as empty inventories (79e5a39)
* **apple:** report missing keyed archive hierarchy references (#1104) (3b2ec69)
* **apple:** validate dylib candidates and preserve search uncertainty (#1100) (7914e36)
* **apple:** validate physical slices and dylib platform compatibility (15f92f2)
* **application:** budget bridge candidate projection by bytes (3d450a2)
* **artifacts:** preserve keyed archive integer precision (4034883)
* **artifacts:** report keyed-archive selection mistakes as invalid input (5a55d5b)
* **artifacts:** report keyed-archive selection mistakes as invalid input (25fb6d3)
* **artifacts:** retain failed DMG cleanup state and diagnostics (#1103) (4bb056b)
* **browser:** advertise zero-based units for runtime source coordinates (#1085) (6218d28)
* **browser:** bind correlated replies to their selected session (96d3caf)
* **browser:** bound aggregate source-map decoding before expansion (f983c71)
* **browser:** bound script metadata and preserve omissions (faf209e)
* **browser:** bound source-map fetches and retain predecessor requests (eaf5734)
* **browser:** compose nested source-map column offsets (#1109) (8b08ec0)
* **browser:** keep initiator callsites out of script coordinate guidance (#1096) (3c157b4)
* **browser:** normalize selected script manifest roots on Windows (#1078) (b49beb4)
* **browser:** preserve captures when response bodies are unavailable (96af2fa)
* **browser:** preserve command failures and reject malformed replies (6b92002)
* **browser:** treat module-import initiator positions as script positions (ae0630a)
* **browser:** treat module-import initiator positions as script positions (99d31ee)
* **browser:** validate and bound source-map evidence (0a0174b)
* **build:** exclude the test-only generated catalog from packages (#1116) (d1c904b)
* **build:** make catalogs and packaged skills generated outputs (#1086) (e613405)
* **capture:** retain Electron observations and HAR resource failures (44fd183)
* **ci:** align diagnostic regressions and format merged changes (67756da)
* **ci:** restore generated shard inputs and cleanup assertions (5f93b4b)
* **cli:** accept exact native names through explicit selectors (c313606)
* **cli:** drive mcp doctor help from a single option schema (b7d803d)
* **cli:** preserve blank JSON paths for input validation (#1068) (3dcb732)
* **cli:** preserve web cancellation exit status (1d9b96a)
* **cli:** support MCP doctor help (a69b833)
* **contracts:** preserve local inputs and comparison uncertainty (70e8a8f)
* **docs:** validate translated links to canonical product facts (34f7c4f)
* **domain:** order canonical paths by code point, not UTF-16 unit (#1034) (b5c2954)
* **domain:** preserve prototype-named JSON members through Evidence boundaries (#1049) (40e18b2)
* **domain:** reject excessive JSON depth with actionable diagnostics (#1029) (bfbfc73)
* **electron:** bound hook retention and report dropped coverage (02d0702)
* **evidence:** name the failed constraint when a bundle is rejected (82a1a52)
* **evidence:** name the failed constraint when a bundle is rejected (cf96ceb)
* **evidence:** report missing evidence files instead of permission advice (e8b92a4)
* **evidence:** report missing evidence files instead of permission advice (89252f1)
* **evidence:** require a complete record before the single-record hint (38bbb65)
* **firmware:** reject malformed UTF-8 producer reports (4a45c14)
* **ghidra:** admit Linux arm64 with matching native tools (3e598b2)
* **ghidra:** harden location resolution and provider lifecycle (1f5be75)
* **ghidra:** make qualified function renames idempotent (4458128)
* **ghidra:** parse long procedure selectors without recursion (480b16b)
* **ghidra:** preserve function references and snapshot boundaries (84a17d5)
* **ghidra:** preserve POSIX runtime paths with spaces (80c3d36)
* **ghidra:** preserve source failures and snapshot ownership (704fa76)
* **ghidra:** preserve Unicode boundaries without breaking sessions (bef234d)
* **ghidra:** recover regex stack exhaustion without losing annotations (bc4aa46)
* **ghidra:** reject address truncation before reads and edits (dcae3c6)
* **ghidra:** resolve exact external function entries (549effa)
* **hopper:** bind analysis to the active target and correct boundary contracts (2f71375)
* **hopper:** bind file mappings to verified source bytes (82626c4)
* **hopper:** diagnose MCP provider failures with stage, state, and request context (#1044) (5a67c7f)
* **hopper:** enforce caller-supplied request deadlines (#1119) (e8939ca)
* **hopper:** isolate regex matching from the native API thread (f201b04)
* **hopper:** load verified FAT64 slices with native Mach-O semantics (0a49d5b)
* **hopper:** normalize native block endpoints and retain terminal evidence (2847311)
* **hopper:** preserve launcher evidence on readiness timeout (458771c)
* **hopper:** preserve native navigation and annotation semantics (f2e22e1)
* **hopper:** preserve owned basic-block endpoint instructions (#1118) (329cf20)
* **hopper:** preserve partial native call and string evidence (2461702)
* **hopper:** preserve typed string values and verify real searches (7d7b3f9)
* **hopper:** report launcher failures before bridge timeout (#1105) (cd756b0)
* **hopper:** resolve FAT loaders and original file coordinates (35f1ddd)
* **hopper:** validate annotation destinations and symbol extents (b2d5bc1)
* **hopper:** verify lease cleanup and repair the macOS test lane (#1111) (b743bd2)
* **inspector:** bound retained metadata and preserve cancellation (e714fb0)
* **install:** guard empty prefix_args expansion on macOS Bash 3.2 under set -u (#1061) (68b9fa4)
* **javascript:** bound primitive string growth and repeated evaluation (4a1837d)
* **javascript:** bound semantic expansion and resolve lexical receivers (16f4609)
* **javascript:** classify direct defaults and argv elements (6495171)
* **javascript:** honor cancellation before evidence publication (#1098) (cc0ee2e)
* **javascript:** omit self-referential import edges with disclosure (#1130) (1d7115b)
* **javascript:** parse plain TypeScript artifact dialects (#1102) (3db4681)
* **javascript:** preserve HTML carriage return source ranges (#1092) (23862af)
* **javascript:** preserve lexical open and exact template semantics (d6cc9ca)
* **javascript:** preserve original BOM source coordinates (#1093) (83defc0)
* **javascript:** retain NodeNext artifact source facts (#1087) (c1b370c)
* **javascript:** use Node legacy package entry fields (1706005)
* **managed:** bind inspection evidence to artifact identity (73b09f4)
* **managed:** match exact method bytes without decoded signatures (17809ca)
* **mcp:** flatten root union input schemas (#1062) (6a7650e)
* **mcp:** preserve retained evidence on oversized delivery (0639a54)
* **mcp:** retain complete application results across response limits (a1ed423)
* **mcp:** retain oversized errors before transport delivery (b3f1b4e)
* **metadata:** stop schema changes churning generated skill evidence (#1075) (d52f66d)
* **native:** bind signature observations to registered target versions (#1099) (c789af0)
* **native:** bound retained observations and preserve failure evidence (7c32387)
* **native:** preserve bridge failure types during cleanup (1d0baa3)
* **native:** resample tool identity for each invocation (14b19a0)
* **native:** share command supervision and retain failure output (f2e9c49)
* **native:** supervise LLDB and preserve bounded capture uncertainty (915855e)
* **process:** avoid cold ownership helper deadline exhaustion (#1139) (65a809a)
* **process:** derive executable names from the capture host (#1108) (34cc925)
* **process:** identify unknown live processes in cleanup diagnostics (eb89a16)
* **process:** name the reason two captures cannot be compared (#1080) (eb69763)
* **process:** preserve observations after successful cleanup (2af12a1)
* **process:** retain ownership after incomplete cleanup (e2fc249)
* **process:** stabilize native capture and ownership prerequisites (2b27515)
* **process:** stop failing captures on tokens macOS cannot expose (#1057) (5547c1e)
* **providers:** validate ELF versions and preserve probe cancellation (8b01e0c)
* **release:** always bump minor for releases (be783ef)
* **release:** publish prereleases under the next npm tag (bfb7776)
* **release:** publish reviewed release PR merges (cdddfdd)
* **release:** recognize conventional titles in GitHub merge commits (f5009ed)
* **release:** restore automatic release proposals on main (acb3e0f)
* **release:** validate frozen checkpoint versions and breaking notes (8a31508)
* **release:** validate frozen checkpoint versions and breaking notes (60825fb), closes #1063
* select Node legacy package entry fields for import and require (#1035) (1706005)
* **session:** serialize snapshot lifecycle with admitted requests (e44cb45)
* **setup:** launch Windows npx registrations through cmd.exe (#1072) (ef30343)
* **setup:** treat empty client config files as new documents (#1117) (9fd65ce)
* **snapshot:** retain MCP workflow replay bindings (5e1afe4)
* **target:** preserve app bundle filesystem failure reasons (d4c2c3c)
* **update:** accept npm 12 release metadata (#1138) (567a82f)
* **verify:** close both sides of the browser proxy (f7366a5)
* **verify:** isolate package archives and published canary caches (3eb7dbd)
* **verify:** remove stale mocked bridge package probe (826583d)
* **verify:** report final success only after resource cleanup (ee043e2)
* **workflows:** keep caller-input details in workflow input errors (#1089) (289aef6)
* **workflows:** retain residual unknowns through CLI and MCP (0136ee8)


### Performance Improvements

* **mcp:** advertise each tool JSON Schema once per target (#1059) (5ccb924)
* **build:** avoid duplicate documentation generation (c701376)
* **javascript:** index configuration and module lookups (67252b2)
* **javascript:** reuse validated immutable graphs (#1112) (ec6db0f)


### Code Refactoring

* **artifacts:** centralize stable inventory identities (135d102)
* **browser:** charge source-map records before retention (e762e32)
* **config:** prune unused format wrappers and launcher export (81ae838)
* **input:** share schema issue error construction (65a6288)
* **setup:** validate formats through canonical configuration (4b10665)


### Documentation

* add Persian README translation with full language navigation (7a7460f)
* add ten README translations and expand language navigation (a61491a)
* align translated READMEs and website links with English (d83f098)
* celebrate 20,000 GitHub stars 🎉 (#1079) (9455e7c)
* check surrounding cases when changing boundaries (46d195e)
* clarify contribution scope and cosmetic suggestions (1f79002)
* clarify evidence ownership and verification guidance (a9e00b8)
* move Portuguese toward the end of language navigation (2a4979b)
* move star milestone into history sections across readmes (6e6ff7b)
* require partial native facts at provider boundaries (2b86ea9)
* require surrounding boundary checks for review fixes (9833c94)
* **testing:** prioritize real workflows and distinct regressions (9588482)
* **website:** add a CTF showcase and FAQ (#1077) (a4d77f0)


### Tests

* **acceptance:** add application workflow MCP parity harness and scenarios (5ac3dc9)
* **artifacts:** retire simulated mounts after detach failures (f591e37)
* **artifacts:** verify native directory identity on supported Windows runtimes (#1069) (e94be95)
* **browser:** pin DOM and source-map URL policy classifications (#1120) (c1d0002)
* **browser:** reject unmodeled CDP commands in protocol fixtures (017297c)
* classify application scenarios by their actual boundaries (0e0b386)
* **cli:** verify self-import parity and cleanup (55c9ce2)
* consolidate failure guards and trim unused fixture APIs (ffd9611)
* **hopper:** cover real boundary failures and CLI parity (64717ad)
* **hopper:** verify real boundaries and prune redundant happy paths (7005166)
* **mcp:** serialize real process capture and report unavailable authority (8f9da25)
* **process:** cover argv rewrites in native ownership inspection (09d7b9b)
* **process:** distinguish native startup from producer verification (9a70fb4)
* **process:** expose unavailable capture and unexpected teardown failures (90b06db)
* **process:** report the cause of terminal capture failures (8a4c4b6)
* **process:** retain cancellation checks under unverified host cleanup (9a5b077)
* **process:** retire native caches at worker teardown (a0784c0)
* **process:** serialize real CLI capture boundaries (82560eb)
* prune redundant cases and promote configuration lifecycle coverage (5945915)
* prune resource-recovery wording assertions (ae06dcf)
* remove duplicate result assertions before throwing guards (a1b7d40)
* **session:** preserve live binding after cancelled switches (1136ea8)
* **setup:** scope removal regression to its fixture client (fe48e77)
* **workflows:** verify residual questions in CLI snapshots (770d2f6)


### Continuous Integration

* run signature target binding regressions on native macOS (#1107) (1e63144)

## 6.0.0 (2026-10-08)


### ⚠ BREAKING CHANGES

* **contracts:** MCP filesystem inputs now require absolute host paths, including target/snapshot paths, evidence bundle paths, managed and firmware inputs, browser/Electron launch paths and expected server paths. Calls such as `open_binary({"path":"./app"})` must send an absolute path such as `/home/analyst/app` or `C:\analysis\app`. Optional paths remain optional. CLI operator-relative paths continue to work. See #948 and #1004.

### Features

* **artifacts:** trace Mach-O dylib resolution in bundles (78d594c)
* **browser:** inspect historical web network captures (#992) (2bf3663)
* **evm:** inspect offline bytecode interfaces through EVMole (#1051) (7af7bc8)
* **ghidra:** support native x86 PE applications on Windows (#1030) (c6dad93)
* **native:** inspect offline ELF layout through pwntools (#1037) (4fc6565)
* **native:** inspect recorded crashes through pwntools and pwndbg (#1054) (163ee09)
* **native:** observe function and Objective-C method calls under LLDB (1d13cef)


### Bug Fixes

* **dotnet:** validate managed metadata and CIL boundaries (#938) (bda4ada)

* **build:** clarify generated-file check hint and drop redundant catalog step (#998) (6f0ef16)

* **release:** extend npm propagation window and improve diagnostics (#943) (06b047a)

* **contracts:** require absolute local paths for session filesystem inputs (#948) (5b172b1)

* **ci:** generate source catalog before shard tests (#1002) (eb8f649)

* **contracts:** require absolute local paths for remaining caller-supplied file inputs (#1004) (cbc0dd1)

* **cli:** classify ENOTDIR JSON input failures (#1000) (a6132be)

* **browser:** preserve authorized redirect hops (#986) (ae0f725)

* **mcp:** reject unknown MCP tool inputs (#975) (fe64fd6)

* **release:** publish from explicit source checkpoints (#1003) (64c7188)

* **release:** publish from explicit source checkpoints (#1006) (b4fc0ec)

* **javascript:** bound semantic node projection for resource safety (#966) (96a46ad)

* **ci:** avoid slow Azure archive for the native cross compiler (#1016) (51956c1)
* **ci:** decouple stdio smoke tests from Linux display probes (#1014) (93731e1)
* **cli:** stream large JavaScript JSON results (#1024) (0e25bef)
* **javascript:** complete large-ASAR analysis with file-local projection (#1055) (b9fb438)
* **javascript:** recognize digits in artifact URI schemes (#1045) (03424ae)
* **javascript:** reconstruct HTML script loads accurately (#1042) (1154f2f)
* **javascript:** report application analysis progress on the CLI (#1008) (7b18c58)
* **javascript:** resolve module URLs and reject invalid exports targets (#1031) (8d5c88f)
* **javascript:** resolve root package exports arrays (#1046) (53409ab)
* **mcp:** advertise JSON values without recursive schemas (#995) (7425f70), closes #919
* **mcp:** bound capture comparison input schema depth (#1005) (6b55de0)
* **process:** preserve partial evidence and verify detached cleanup (#1011) (63cf28f)
* **release:** support built-in credentials and refresh release boundary (6a278a6)
* **release:** support default credentials and record 5.0.0 boundary (#1012) (6a278a6)
* **release:** sync 5.0.0 checkpoint back to main (966cca8)
* **snapshot:** replay validated workflow evidence (#984) (1d62e54)
* **windows:** allow Java to read retained target snapshots (#1027) (28d5c39)


### Performance Improvements

* **artifacts:** replace quadratic ZIP overlap checks (#1013) (76e7e51)
* **javascript:** cache canonical export comparison sort keys (#1028) (63ba742)


### Code Refactoring

* **build:** generate MCP tool catalog at build time instead of committing it (#997) (35a4e18)

* **process:** separate capture implementation from analyst workflows (#988) (6aa9afb)

* **artifacts:** move inventory and extraction into provider owners (#1032) (6e4535c)
* remove abandoned test-only analysis scaffolding (c93422a)


### Documentation

* improve Korean wording and particles (#1047) (c5d165b)
* simplify the English README and organize guides (#1043) (28f10cf)


### Tests

* **process:** wait for observable snapshot ctime changes (#999) (161ed91)

* **browser:** consolidate CDP workflows and colocate parser coverage (2682904)
* **ci:** stabilize browser source identity fixture delivery (#1023) (ed725da)
* **cli:** reduce repeated startup and filesystem setup (d88d6c1)
* consolidate service and process fixtures (f8a53a8)
* **javascript:** consolidate source analysis and export regressions (f517a5a)
* **javascript:** cover plain long-line loader identities (#1025) (984fc27)
* **mcp:** consolidate SDK schema checks and scenario ports (9c3479e)
* **providers:** verify framing through client socket boundaries (1fd1989)
* prune redundant conformance checks and document test priorities (aafdf8a)

## 5.0.0 (2026-10-07)


### ⚠ BREAKING CHANGES

* **native:** preserve incomplete native UI captures (#991)
* **android:** Android analysis now requires a full JDK 17 or newer with its compiler module for the packaged Java source bridge.

### Features

* **apple:** project macOS bundle anatomy in application graphs (88c940b)
* **apple:** project macOS bundle anatomy in application graphs (dd3e7ae)
* **application:** wire Android and Apple inventory graph tools (#852) (e0fd820)
* **browser:** attribute native execution and listener sources (#917) (b5afa5f)
* **browser:** capture correlated network content and lifecycle evidence (#797) (f9eaf05)
* **browser:** trace captured website module imports (#879) (01be082)
* **browser:** trace captured website source-map locations (#897) (f430c41)
* **javascript:** recover readable modules with Wakaru (#848) (166dcd2)
* **native:** decode chained fixups, binds, ObjC categories and properties (a657557)
* **native:** decode chained fixups, binds, ObjC categories and properties (3e24a72)
* **native:** open iOS-style and iOS-on-Mac wrapper app bundles (2ed89e6)
* **native:** open iOS-style and iOS-on-Mac wrapper app bundles (aeebba3)
* **web:** export captured scripts for JavaScript application analysis (#801) (472b72a)
* **website:** add a shared back-to-top link (5047373)
* **website:** introduce REA and the DX-Ball reconstruction (#906) (4e3953c)


### Bug Fixes

* address review nits from batch integration follow-ups (#818) (5a0e0ba)
* **android:** align runtime suffix inference (#977) (fb3749a)
* **android:** bound fragmented JADX MCP frame memory (#937) (9e39795)
* **android:** preserve JVM settings and reuse metadata sessions (#908) (eab34a9)
* **apple:** attribute only application-root components in macOS inventories (5524970)
* **apple:** count only real framework version directories (2e81e86)
* **apple:** pair bridge hypotheses within one application root (7acf4e7)
* **apple:** pair bridge hypotheses within one application root (9226ade)
* **apple:** traverse keyed archive hierarchy collections (#976) (71ac83f)
* **artifacts:** accept APFS image disks ejected with their container (d93ebec)
* **artifacts:** accept APFS image disks ejected with their container (b72c079)
* **artifacts:** accept the bundle subject when extracting an app bundle (#891) (37d2eba)
* **artifacts:** decode flat keyed-archive NIBs with data and shared references (b3f013f)
* **artifacts:** decode flat keyed-archive NIBs with data and shared references (2a4667b)
* **artifacts:** harden reader lifecycle boundaries (#951) (2366bda)
* **artifacts:** keep the post-snapshot detach check out of provenance (62634e4)
* **artifacts:** preserve reader failure diagnostics (#987) (fc4a9a0)
* **artifacts:** project compiled AppKit actions from the control to its target (b08228d)
* **artifacts:** project compiled AppKit actions from the control to its target (#905) (900d7c8)
* **artifacts:** project UIKit runtime outlet and event connections (aa8082e)
* **artifacts:** project UIKit runtime outlet and event connections (8b24387)
* **artifacts:** read AppKit connectors from flat keyed-archive NIBs (#900) (27c272b)
* **artifacts:** read keyed archive dictionaries keyed UID as dictionaries (cfd2b0c)
* **artifacts:** read keyed archive dictionaries keyed UID as dictionaries (35c82b9)
* **artifacts:** report which path constraint failed (#847) (3f1a77f)
* **browser:** distinguish computed call keys from identifiers (#808) (02beb74)
* **browser:** distinguish WebMCP registration frame owners (#813) (b3b44d8)
* **browser:** fingerprint cookies at the selected page URL (#763) (78014e3)
* **browser:** identify NodeNext TypeScript original source artifacts (#811) (e84ad86)
* **browser:** preserve evidence through deep AST analysis (#924) (f826aa8)
* **browser:** preserve form destinations and satisfies mutation uncertainty (#825) (6dd719e), closes #820
* **browser:** preserve Link header value delimiters (#805) (dd36405)
* **build:** validate installed dependencies before cache hits (#982) (a45fe86)
* capture IndexedDB object-store record fingerprints (#809) (21a8bd0)
* **cli:** align structured output guard with native flags (#777) (e9fac56)
* **cli:** emit empty structured filter projections (#914) (2db668f)
* **cli:** honor the selected native plist path (#773) (0374865)
* **cli:** preserve output and comparison input validation (#981) (d5c43d6)
* **cli:** preserve unsupported historical-source imports (#795) (911d580)
* **contracts:** align CLI/MCP boundary contracts (#946) (4a60738)
* **deps:** remediate smol-toml advisories (93091ab)
* **deps:** remediate smol-toml advisories (c55ae3b)
* **dotnet:** compare members with undecoded signatures by exact identity (28fd49f)
* **dotnet:** compare members with undecoded signatures by exact identity (d52af3b)
* **dotnet:** inspect native boundaries of non-managed and malformed PEs (d5f28fb)
* **dotnet:** inspect native boundaries of non-managed and malformed PEs (d98dcfa)
* **dotnet:** keep a decoded member unknown beside an undecoded counterpart (76b7020)
* **dotnet:** keep admitted CLI header facts when metadata is unreadable (e5ba693)
* **dotnet:** name the shared key in exact-signature ambiguities (7714e76)
* **dotnet:** treat ambiguous undecoded members as possible counterparts (73370e1)
* **errors:** report union input issues at the union's path (bddeb63)
* **evaluation:** canonicalize Unicode argument keys (#980) (0a4caf4)
* **firmware:** accept the verified Binwalk and Unblob release lines (#844) (bef4321)
* **firmware:** retain multi-file extraction failures (#978) (8aaf9a1)
* **ghidra:** admit the 12.1 line and the install's JDK range (#840) (5cbf06c)
* **ghidra:** select exact packaged bridge scripts (#800) (894c30e)
* **ida:** share concurrent session cleanup (#950) (f14b6a8)
* **installer:** validate exact semantic versions (#954) (248972f)
* integrate 24 reviewed browser/native/semantics corrections (#815) (3af3811)
* **javascript:** advertise the exact empty seed rule and match empty API keys (35e5508)
* **javascript:** analyze source maps with empty source names (58ef8ac)
* **javascript:** analyze sources containing empty string literals (e7cbfe0)
* **javascript:** analyze sources containing empty string literals (11fc3b9)
* **javascript:** filter keyed-collection receivers only for get/delete (00f707b)
* **javascript:** handle deep AST traversal and addition without stack overflow (#915) (62b3711)
* **javascript:** handle deep static member paths (#939) (348c65c)
* **javascript:** keep bare relative URLs for computed-method XHR (e32028d)
* **javascript:** keep computed-method XHR request URLs (602d002)
* **javascript:** keep exact empty env keys and method names (522c2d0)
* **javascript:** keep exact empty env keys and method names (f7954a8), closes #783
* **javascript:** keep exact empty require paths and request fields (ad1f6b5), closes #783
* **javascript:** keep exact empty values in graph identities (f608127)
* **javascript:** keep exact empty values in graph identities (63012ee)
* **javascript:** keep keyed-collection reads out of endpoints (9075ce7)
* **javascript:** keep keyed-collection reads out of endpoints (eb68761)
* **javascript:** keep literal HTTP methods on storage-named receivers (9f48a76)
* **javascript:** keep literal-method and URL-literal requests on aliased receivers (e3e7664)
* **javascript:** keep mutated object initializer values unknown (#752) (6caa38a)
* **javascript:** keep storage open versions out of XHR endpoints (4f51103)
* **javascript:** keep storage open versions out of XHR endpoints (898b0f6)
* **javascript:** keep XHR and client endpoints that receiver spellings hid (05f43ed)
* **javascript:** leave empty application values unlabeled (527b76e)
* **javascript:** match exact empty literal channels and seeds (e20da1f)
* **javascript:** never read window or document open as XHR (ae849a7)
* **javascript:** preserve computed Electron member uncertainty (3a4a63f)
* **javascript:** preserve computed Electron member uncertainty (1260cac)
* **javascript:** project decoded file URL paths (#810) (2572e1e)
* **javascript:** read open() endpoints only from XHR method/URL pairs (63e0822)
* **javascript:** read open() endpoints only from XHR method/URL pairs (1be3705)
* **javascript:** read substitution-free templates as exact strings (c371d6e)
* **javascript:** read substitution-free templates as exact strings (77cf757)
* **javascript:** resolve bare source-map and worker URLs next to the script (#890) (45fcd28)
* **javascript:** retain recovered call argument positions (#929) (e6ba9c3)
* **linux:** improve Hopper reliability and CachyOS support (#963) (98b2b02)
* **mcp:** advertise reserved process environment key (#949) (e0d76ae)
* **mcp:** isolate optional observation adapter failures (#838) (be3cfbf)
* **mcp:** preserve exact guided prompt context (#761) (66c26f2)
* **native-ui:** handle incomplete accessibility child collections (#944) (ac3bae3)
* **native:** inspect plists containing data, dates, and non-finite reals (bc2cd8b)
* **native:** inspect plists containing data, dates, and non-finite reals (5ead2cf)
* **native:** keep echoed codesign paths out of signature fields (#865) (4aa2b60)
* **native:** keep echoed Mach-O paths out of load commands and symbols (ab985c6)
* **native:** keep echoed Mach-O paths out of load commands and symbols (37fe105)
* **native:** keep integral plist reals beyond the JSON range as reals (#860) (3b92a2b)
* **native:** keep plist XML element types for large numbers (f85056d)
* **native:** keep the resolved bundle plist and permission failures (418a556)
* **native:** pass Swift symbols to swift-demangle as operands (dd90965)
* **native:** pass Swift symbols to swift-demangle as operands (6c88094)
* **native:** preserve incomplete native UI captures (#991) (9f496ef)
* **native:** report exact plist integers beyond the JSON number range (c9f49db)
* **native:** report exact plist integers beyond the JSON number range (430c297)
* **native:** report plist permission denials as access failures (5738a0c)
* **native:** report why a selected plist cannot be inspected (14f9b3d)
* **native:** report why a selected plist cannot be inspected (0674fac)
* **plist:** keep character references beyond Unicode literal (5afd8a8)
* **plist:** read XML plists containing a __proto__ key (faaee69)
* **plist:** read XML plists containing a __proto__ key (a08be51)
* **plist:** report omitted __proto__ entries in signatures and Interface Builder (15ab5db)
* **plist:** report omitted __proto__ entries in signatures and Interface Builder (6729ee7)
* preserve native UI failure reasons and dedupe version literals (#854) (2d4a910)
* **process:** clarify Windows capture support and recovery (#798) (50787b2)
* **process:** harden filesystem snapshot identity and cancellation (#956) (93aa9eb)
* **process:** retain provider output until streams close (#928) (b929251)
* **reference:** retain partial imports for unreadable directories (#766) (cffc548)
* **release:** drive checkpoint releases from frozen branches (fc58fa1)
* **release:** publish from explicit source checkpoints (49887f0)
* **semantics:** isolate named function expression bindings (#776) (ae81f64)
* **semantics:** preserve direct promise ownership boundaries (#758) (e1ca412)
* **semantics:** preserve empty string property keys (#764) (630bdaf)
* **semantics:** recognize Node builtin default namespaces (#769) (24a0bf9)
* **semantics:** retain trailing rest argument flows (#756) (4bfd803)
* **setup:** accept the pinned Hopper RPM launcher (#933) (dda8e6a)
* **setup:** read an OpenCode V2 server named type as a table entry (#866) (4e17be5)
* **setup:** register OpenCode V2 configurations in mcp.servers (957069d)
* **setup:** register OpenCode V2 configurations in mcp.servers (69d8afe)
* **target:** decode app Info.plist executables with an XML parser (c57f1b7)
* **target:** decode app Info.plist executables with an XML parser (c182f72)
* **test:** disconnect Hopper fixture IPC on SIGTERM (b912b11)
* **windows:** accept ordinary drive path separators (#791) (b62931f)
* **windows:** remove cancelled snapshot outputs (#957) (d76f7d1)


### Performance Improvements

* **artifacts:** stream ASAR members without full buffering (#962) (abd7a5e)
* **call-path:** prune dead ends and enumerate without recursion (#909) (e52fe97)
* **cli:** defer catalog digests and use canonical cache scope (9a15525)
* **cli:** defer unused catalog work during command startup (#920) (9a15525)
* **comparison:** reuse canonical sort keys (#990) (ebb065e)
* **dotnet:** index declaring-type ranges once per metadata table (#918) (7a9f587)
* **dotnet:** index ordered declaring-type ranges once per table (7a9f587)
* **evidence:** scale imports and dependency graphs (#941) (7dc40d3)
* **inspector:** bound runtime script location authorization (#945) (58381ee)
* **javascript:** analyze member chains without recursive copying (#932) (dcde958)
* **javascript:** index Promise return-site ownership (#971) (2cedde9)
* **javascript:** index semantic fingerprint relations (#942) (c92a344)
* **javascript:** reduce analysis and source-map work (#955) (c7530f9)
* **providers:** assemble fragmented responses once per line (#911) (df7151b)
* **reconstruction:** index coverage evaluation (#983) (f26c8b5)
* **setup:** reuse initial diagnostics during planning (#940) (118d43e)


### Code Refactoring

* add incremental capability migration safeguards (#819) (75f50d8)
* **android:** group layered source and verification (#873) (8e8921d)
* **apple:** group artifact producers and verification (#952) (ef1a0cc)
* **artifacts:** isolate JavaScript file acquisition (#916) (f0a68dc)
* **binary:** group session selection and snapshot ownership (#886) (dd114d3)
* **binary:** move production composition outside application workflows (#965) (33d4761)
* **browser:** align inspector exclusions with canonical vocabulary (#834) (de9593a)
* **cli:** split core analysis command registrar (#858) (8b9940a)
* colocate investigation record implementation (#867) (bb19c94)
* compose investigation record ownership (#845) (ce73c3f)
* declare auxiliary capabilities from source (#853) (4a6c17c)
* **domain:** consolidate property-key extraction behind semanticStaticPropertyKey (#823) (764ff05)
* **domain:** converge comparison mechanics on shared vocabulary (#824) (c13c9d4)
* **domain:** extract artifact path syntax helpers (#830) (ef535b8)
* **domain:** extract source-map envelope walk and disambiguate stringValue (#828) (64ebdf4)
* **domain:** map validation taxonomies and add inventory Result seam (#833) (78f4848)
* **domain:** split Interface Builder keyed-archive parse from graph builder (#859) (da09706)
* **firmware:** group layered source and verification (#878) (507e8b3)
* **ghidra:** extract createClient and load-image attestation (#856) (b7df5b7)
* give Inspector its own capability directory (#869) (021ba69)
* **javascript:** group application workflows and verification (#896) (0804722)
* **javascript:** group domain semantics and contracts (#907) (f6a58f1)
* **managed:** group capability workflows and verification (#926) (28713f9)
* **native:** group analyst semantics workflows and contracts (#973) (ea4db4c)
* **native:** split Apple dispatch metadata decode facets (#855) (676959e)
* **provider:** declare deep capabilities from source (#892) (b808e2d)
* share Android and firmware provider factories (#826) (3ed59b2)


### Documentation

* add concise lawful-use disclaimer (#888) (4037c65)
* add DX-Ball reconstruction showcase (#876) (895079d)
* add prominent website and showcase links to READMEs (2ccc86c)
* add README star history chart (#850) (11f27de)
* add website and showcase links to READMEs (#930) (2ccc86c)
* **apple:** describe directory-based framework plist ambiguity (6d74992)
* audit and improve localized readmes translations and wording (00a6ac3)
* clarify NativeAOT scope and regenerate conformance ledger (c945931)
* fix stale IDA roadmap item, mermaid paths, toolchain wording (d2aed17)
* move quick start up and mark skill install optional (554e9b1)
* note Cloud Agent Node.js toolchain (#837) (6aa6350)
* publish VitePress documentation on GitHub Pages (c78fe69)
* separate ambiguous and unavailable provider recovery (c3f2b8e)
* show task-scoped readiness and provider preference in the quick start (880cca1)
* show task-scoped readiness and provider preference in the quick start (5fd0db3), closes #726
* update release boundary to npm 4.1.0 with Windows native bundle (69be514)
* **website:** add Notion case study and improve onboarding (a6ba772)
* **website:** add TH04 bullet-ring case study (f8d84da)
* **website:** add worked guides and keep Pages publishing manual (#925) (4f25ee3)
* **website:** clarify guides and case studies (5065fcd)


### Tests

* **artifacts:** report compiled connector records when a storyboard route is missing (d421d3f)
* **artifacts:** report observed action routes when a compiled route is missing (c60b737)
* **artifacts:** write the storyboard fixture's action in Cocoa syntax (53bfa7e)
* eliminate fixture races and prune redundant scaffolding (#849) (f72931d)


### Continuous Integration

* consolidate macOS native baseline checks (#935) (810fe53)
* verify native arm64 and Intel macOS workflows (#898) (4801a24)

## 4.1.0 (2026-10-06)


### Features

* **android:** integrate static APK analysis with headless JADX (#738) (904d03e)
* **evidence:** accept exact retained application references (#734) (d0f3480)
* **firmware:** integrate Binwalk and Unblob analysis (5a7c769)
* **ghidra:** add atomic function annotation edits (#709) (9bab553)
* **ghidra:** admit explicit DOS COM analysis (#702) (5bcb664)
* **ghidra:** enable Windows x64 read-only analysis (#699) (26881da)
* **ghidra:** integrate optional NativeAOT metadata recovery (#748) (fb679b6)
* **ghidra:** verify DOS load images and expose memory evidence (#697) (a6a8f67)
* **ida:** add read-only GUI and headless MCP providers (#754) (8238232)
* **setup:** support Command Code MCP registration (#645) (7f1ae42)


### Bug Fixes

* **android:** validate explicit Java runtime (#742) (7390390)
* **artifacts:** make extraction output tree work on Windows (#753) (c8e66c7)
* **browser:** classify CSP host sources by their own origin (#707) (1d15bcb)
* **browser:** keep bare module locations unresolved (#676) (8189081)
* **ci:** upload Vitest blob reports from current path (77799e6)
* **cli:** disable unmanaged skill synchronization (433ebda)
* **cli:** disable unmanaged skill synchronization (2c1bf92)
* **cli:** fail when JSON input files cannot be parsed (18c1829)
* **cli:** fail when JSON input files cannot be parsed (3201f05)
* **cli:** include build step in missing-runtime recovery (6a37346)
* **cli:** include build step in missing-runtime recovery (ae72abd)
* **cli:** report reference-source import failures (00eb03d)
* **cli:** report reference-source import failures (431e8eb)
* **comparison:** break function collection collation ties (c3d013b)
* **comparison:** break function collection collation ties (3aaf7e2)
* **comparison:** break JSON shape collation ties (217e8cf)
* **comparison:** break JSON shape collation ties (805c338)
* **comparison:** retain container-only export shape paths (a55b5bb)
* **comparison:** retain container-only export shape paths (7864d66)
* **dotnet:** preserve leading Unicode content in metadata strings (#667) (ddea063)
* **electron:** respect computed option keys and overrides (af48fe8)
* **electron:** respect computed option keys and overrides (98de338)
* **evidence:** admit current process provider identity (ab5a1c6)
* **evidence:** admit current process provider identity (d311940)
* **firmware:** validate configured executables (#751) (9a4e6da)
* **ghidra:** preserve request and shutdown failure diagnostics (#647) (19f8cdd)
* **ghidra:** refuse ambiguous universal Mach-O imports (b1b687f)
* **ghidra:** refuse ambiguous universal Mach-O imports (6582b24)
* **hopper:** retain shutdown request diagnostics (8d7071d)
* **hopper:** retain shutdown request diagnostics (7254871)
* integrate 14 approved fix PRs (668,671,673,675,678-681,685-690) (#705) (cf06115)
* **javascript:** count all source line terminators (e60aa11)
* **javascript:** count all source line terminators (03bc6d3)
* **javascript:** expose result schema failures (6d1f39b)
* **javascript:** expose result schema failures (99263a7)
* **javascript:** hash graph and evidence JSON incrementally (#646) (9f42495)
* **javascript:** preserve path.resolve reset semantics (863ed47)
* **javascript:** preserve path.resolve reset semantics (4177377)
* **javascript:** preserve primitive addition coercion (#666) (94cc847)
* **javascript:** preserve unknown branches in primitive unions (75a75cb)
* **javascript:** preserve unknown branches in primitive unions (9a2f395)
* **javascript:** read source-map directives only from comments (#672) (7f1fa64)
* **javascript:** scope candidate ambiguity to query traversal (6ad62ce)
* **javascript:** scope candidate ambiguity to query traversal (f94fc79)
* **mcp:** retain shutdown failure diagnostics (09c249d)
* **mcp:** retain shutdown failure diagnostics (fd008cd)
* **native:** inspect mixed-signature Mach-O slices (1dccd0d)
* **native:** inspect mixed-signature Mach-O slices (66f3cfa)
* **native:** retain spaced symbols in dyld inventory (#669) (fa02df9)
* **native:** select concrete arm64e Mach-O slices (f04445c)
* **native:** select concrete arm64e Mach-O slices (fd3282a)
* **process:** honor disabled PID normalization in samples (44b3627)
* **process:** honor disabled PID normalization in samples (a4e5736)
* **process:** scope comparison unknowns to their evidence (#732) (9dd6cef)
* **reconstruction:** accept function comparison source parameters (c3bc38b)
* **reconstruction:** accept function comparison source parameters (7a96391)
* **reference:** bound Dockerfile language detection (132a3a4)
* **reference:** bound Dockerfile language detection (53fa559)
* **reference:** classify test suffixes before extensions (e828acc)
* **reference:** classify test suffixes before extensions (8b228ae)
* **reference:** distinguish computed require member names (ba35b55)
* **reference:** distinguish computed require member names (df6e476)
* **reference:** preserve unresolved absolute module specifiers (#670) (c8aed47)
* **reference:** read linked worktree commit provenance (#677) (d565ecd)
* **reference:** recognize CMake build manifests (#665) (1a24be5)
* **reference:** retain dynamic import relationships (a5d2986)
* **reference:** retain dynamic import relationships (b89de8f)
* **reference:** retain recovered parser diagnostics (11d0ef2)
* **reference:** retain recovered parser diagnostics (ed3a7f0)
* **setup:** accept leading BOM in JSON client configs (a5b970c)
* **setup:** accept leading BOM in JSON client configs (fe843ec)
* **setup:** align Node runtime checks with package engines (5802ef8)
* **setup:** align Node runtime checks with package engines (ea0b733)
* **target:** explain the JavaScript directory analysis route (#733) (8d44b3e)
* **trace:** match typed seeds against member arrays (65c8797)
* **trace:** match typed seeds against member arrays (38ebd54)


### Code Refactoring

* **app:** split Setup and ProcessOwnership modules (#628) (3c84080)
* **cli:** collapse duplicate CLI layer into src/cli (#630) (494d4db)
* **contracts:** split tool contracts by family (#634) (5295d56)
* **domain:** consolidate canonical ordering and digest helpers (#624) (ba3869c)
* **domain:** split error taxonomy into thematic modules (#636) (735c100)
* **native:** extract FAT header format switch in Mach-O slice selection (#632) (38b2933)
* **runtime:** centralize safe JSON parsing and preserve error causes (#629) (e7f54b3)
* **runtime:** name all silent catch causes without changing diagnostics (#637) (5f27e02)


### Documentation

* add the official Trendshift badge to README headers (b6c21b1)
* add the official Trendshift badge to README headers (7d4ed59)
* align MCP discovery and skill guidance with the stable catalog (#664) (39db9fe)
* **browser:** add an interaction example that captures the visible result (#750) (91daaa6)
* clarify onboarding and align provider guidance (#745) (5af1699)
* correct CLI examples and documentation checks (#655) (fc80ea8)
* fix architecture diagram and pretty-print tool catalog (#626) (5e7f35c)
* **ghidra:** explain first-query deadlines and recovery (#736) (e2c23f3)
* **hopper:** document HopperTargetLease realpath fallback (#711) (d3f498c)
* **installation:** pin manual MCP registration to the release version (#658) (8dd1d84)
* update Trendshift repository badge (3f6d6dc)


### Tests

* extract shared fixtures, drop knip carve-outs (#627) (55e5eb0)
* **hopper:** synchronize startup cancellation with launcher readiness (#662) (88a3c3f)

## 4.0.1 (2026-10-05)


### Bug Fixes

* **release:** allow npm propagation time (2ef02ce)

## 4.0.0 (2026-10-05)


### ⚠ BREAKING CHANGES

* Managed comparison metadata adds exact-signature matching and its count, and name_matching now reports exact-signature-fallback.
* **setup:** unscoped setup refreshes only existing REA-owned registrations. Use --all-detected to configure every detected client. Setup JSON contains a compact doctor summary; use rea doctor for full diagnostics. Cancellation and successful dry runs now exit successfully.
* Remove controlled replay, Node characterization, finite replay-machine, managed runtime planning, and redundant string-tracing tools. Retire process replay, shims, reactive scenarios, custom checkpoints, and active browser replay and origin-scope inputs.
* **tools:** Removed permission configuration and policy commands, approval fields, filesystem scope inputs, and fixed confirmation options. Process capture inherits the host environment and accepts command names; callers must refresh tool schemas and migrate removed fields.

### Features

* **ghidra:** add DOS MZ analysis and complete function extents (#556) (4f099a1)
* **native:** add inspection primitives, dispatch traces and approved UI observation (#500) (4fbc501)
* **setup:** expand agent integrations and verify updates (#577) (6256b68)


### Bug Fixes

* **artifacts:** break directory child collation ties (#587) (b37e47c)
* **artifacts:** exclude removed paths from unchanged counts (#569) (52bf709)
* **artifacts:** expand nested ASARs on Windows (#582) (ebb4c45)
* **artifacts:** interrupt ZIP extraction under backpressure (#594) (50f7e81)
* **artifacts:** preserve archive entry types and host paths (#581) (28e0f4e)
* **artifacts:** refresh cached ASAR headers for each inventory (#574) (f5013c5)
* **artifacts:** resolve parents after archive enumeration (#578) (8eac290)
* **artifacts:** respect XML plist byte-order marks (#514) (23c4eba)
* **artifacts:** retain expanded ASAR container parents (#583) (00fa974)
* **artifacts:** retain relative paths in directory identities (#580) (348323d)
* **browser:** capture popup network and report early event gaps (#614) (f557207)
* **browser:** capture selected events in popup pages (#600) (a3bf4a0)
* **browser:** derive source-map imports from syntax nodes (#588) (bae87b4)
* **browser:** distinguish duplicate screenshot frame events (#612) (1bd641d)
* **browser:** ignore duplicate frame navigations and read block-form source map directives (#546) (828395d)
* **browser:** keep subresource redirects out of page navigation scope (#524) (9c28f3c)
* **browser:** preserve RGB PNG transparent samples (#595) (9997152)
* **browser:** release cancelled CDP cleanup without waiting for responses (#517) (488fd5f)
* **browser:** release discarded source-map response bodies (#611) (8642055)
* **browser:** resolve redirected source map paths from final URL (#518) (056c123)
* **cli:** fail commands returning projected analysis errors (#506) (2fd1196)
* **cli:** reject invalid UTF-8 JSON file bytes (#613) (22acb0d)
* **comparison:** account for unpaired records after explicit bundle pairing (#603) (12a2e37)
* **comparison:** match generated names without swallowing symbol prefixes (#596) (5f3ba3e)
* **comparison:** normalize CFG identity by numeric addresses (#593) (d1e5c0e)
* **comparison:** require decoded signatures for structural method matches (#604) (4a98c3e)
* **conformance:** preserve own JSON keys during comparison (#573) (3460eda)
* correct native inventories and bridge error classification (#503) (405732a)
* **docs:** allow README installation wording to vary (92617f9)
* **ghidra:** avoid nested quotes in Windows Java options (a574b74)
* **ghidra:** recover evidenced switch cases and default targets (#579) (b225b0f)
* **inspector:** preserve lossy Node discovery locations (#542) (84e4361), closes #530
* **javascript:** avoid invented computed destructuring properties (#507) (80777d9)
* **javascript:** bind named class expressions in their class scope (#510) (55f0267)
* **javascript:** classify assignment targets and retain compound-assignment reads (#537) (333d118)
* **javascript:** correct lexical and dynamic scope analysis (#538) (6fa6f1f)
* **javascript:** honor computed keys when naming callables, exports, requests and options (#536) (4c8dc39)
* **javascript:** honor package exports condition order (#591) (8289595)
* **javascript:** isolate lexical loop bindings (#511) (c30878f)
* **javascript:** prefer package entrypoints over directory indexes (#575) (bb91abd)
* **javascript:** preserve literal CommonJS path punctuation (#576) (063cd25)
* **javascript:** preserve Node exports fallback stop reasons (#606) (adc07f5)
* **javascript:** respect HTML base URL components (#589) (ffbde92)
* **javascript:** respect lexical shadowing of require (#509) (6a431d8)
* **javascript:** retain property reads during updates (#508) (6b7923c)
* **managed:** classify truncated signatures as malformed (#598) (1b6f054)
* **managed:** distinguish metadata handles from member accesses (#607) (c73742f)
* **managed:** recognize PE Thumb and ARMNT machines (#605) (0ce529a)
* **mcp:** emit valid schemas for empty arrays (#535) (4007b20), closes #528
* **mcp:** return complete inline Evidence records (#585) (ea9c3da), closes #551
* **native:** capture Mach-O header metadata alongside load commands (#525) (a8195ba)
* **native:** decode little-endian fat headers (bede3e3), closes #592
* **native:** decode Mach protection bits in their proper positions (#586) (6aba6ae)
* **native:** inspect Apple dispatch metadata in FAT64 binaries (#590) (f3e6582)
* **native:** inspect the selected universal Mach-O architecture (#601) (2b7bb3b)
* **native:** match compound otool keys exactly and badge unknown thread entrypoints (#534) (d40502a)
* **native:** normalize otool line endings and strip plist JSON BOM (#533) (3e4d4d9)
* **native:** preserve text-valued load command metadata (#520) (bcfb407)
* **native:** reject signal-terminated command captures (#608) (b81d18e)
* **native:** reject trailing text in lipo integers and keep multi-word otool keys (#531) (9e30d93)
* **native:** retain lazy dylibs, normalize version-min builds, limit thread entrypoints (#532) (0f77ada)
* **native:** retain re-exported Mach-O library dependencies (#516) (4a5673e)
* **package:** separate agent and Hopper setup support (#584) (205a977)
* **platform:** accept absolute paths for any host and stop blaming the ceiling for a missing grant (#552) (e793e12)
* **process:** align provider detach with configured platform (3fff74f)
* repair boundary contracts across CLI and MCP (#597) (9c25dc4)
* **replay:** keep __proto__ own properties and reject symbol-keyed results (#540) (05bb630)
* **replay:** link the complete ESM graph before evaluating (#515) (4200a42)
* **replay:** preserve CommonJS object as ESM default export (#519) (2df6b51)
* **replay:** preserve Date call and explicit constructor semantics (#512) (9975bd2)
* **replay:** preserve sparse array positions in result projection (#522) (9d1c363)
* **replay:** share one seeded generator and present builtins with real identity (#539) (5b51fa0)
* **repo:** keep dependency links out of version control (#617) (b3223e3)
* **skill:** remove obsolete grants and audit tool effects (2919def)
* **test:** improve capture reliability and runner cleanup (#609) (d19686a)
* **tools:** simplify direct invocation and harden boundary contracts (#555) (b5e9891)
* **web:** retain uncertainty for incomplete capture inventories (#513) (d8c18f6)
* **win32:** probe .cmd/.bat runtime shims via cmd.exe to avoid spawn EINVAL (#505) (31ed005)
* **workflows:** preserve punctuation in filesystem source paths (#521) (5b28a8b)
* **workflows:** retain container presence in export shape comparisons (#523) (3854458)


### Code Refactoring

* **config:** take the environment as an input at every configuration read (#554) (53fe7d6)
* **domain:** consolidate duplicated semantic member and literal helpers (#550) (09830da)
* **domain:** own digest and prefixed identifier shapes in one module (#547) (ea58834)
* **host:** inject platform and environment instead of reading them ambiently (#549) (5b59b87)
* simplify runtime tools and remove replay engines (#572) (e07b816)


### Documentation

* add boundary contract guidance (42e6a8a)
* add Discord community links to README (79bf26f)
* align roadmap with direct tool use (eba709e)
* align translated READMEs and clarify support guides (5b383b2)
* clarify README wording and analysis tool support (97822f2)
* move README image above Discord community (ad86d39)
* place community invitation below README navigation (69a45e0)
* place Discord community below setup command (778e464)
* place setup command above README image (c6d3bdf)


### Tests

* **setup:** isolate client fixtures across host platforms (f73bb0f)

## 3.2.1 (2026-10-03)


### Bug Fixes

* **release:** tolerate npm registry propagation delay (726b730)


### Tests

* **release:** accept guarded npm publishing (b7bc855)

## 3.2.0 (2026-10-03)


### Features

* **native:** add investigation features (#486) (ed933d1)


### Bug Fixes

* **artifacts:** stabilize extraction approval (7eb1a95)
* **browser:** reject unknown Electron input fields (1860d4f)
* **ci:** retain artifacts for delayed reruns (07888ec)
* **cli:** remove ignored result limits (f3645aa)
* consolidate boundary ownership and cleanup failure paths (#477) (2160d4f)
* **contracts:** align byte read schema with provider (f580d9d)
* **ghidra:** return complete native analysis results (a66e43a)
* **managed:** retain every source location (33b2099)
* **process:** capture complete host probe output (6c68ff5)
* **runtime:** make observed target role optional (593a8e1)
* **runtime:** retain complete reconciled graph content (bedd55a)


### Code Refactoring

* **analysis:** remove caller-selected result caps (a8c58c6)
* **analysis:** remove fixed result quotas (20152a9)
* **artifacts:** consolidate inventory into inspection (0fe96d9)
* **artifact:** simplify extraction and inventory results (07ff8b3)
* **artifacts:** remove duplicate inventory wrapper (aa6eee1)
* **artifacts:** remove selectors and traversal quotas (8c24272)
* **artifacts:** select extraction by logical path (7ba3580)
* **browser:** remove arbitrary capture ceilings (5dd3b46)
* **browser:** return complete observation evidence (0e2738f)
* **browser:** return complete scenario observations (e80fe41)
* **browser:** share authorized main-frame polling (eec75ce)
* **browser:** share canonical identity digest (a6d9e49)
* **contracts:** remove duplicate schema aliases (4593c29)
* **contracts:** simplify workflows and drop readiness tool (7acac61)
* **coverage:** evaluate inline without workspaces (9e76054)
* **domain:** encode comparison and lifecycle states exactly (#473) (d65730c)
* **domain:** share AST property name reader (4f4cc59)
* **electron:** retain complete active observations (e8c56e0)
* **errors:** remove stale workspace failures (f570d40)
* **evidence:** remove obsolete ID resolvers (a3920e2)
* **evidence:** remove session ledger quotas (dca293a)
* **files:** use caller paths for local evidence files (c34efca)
* **ghidra:** remove redundant schema markers (c2a6f4b)
* **javascript:** remove analysis ceilings (9aec690)
* **managed:** derive inspection from PE CLI extents (dfad09e)
* **mcp:** simplify evidence and workflows (6740ed5)
* **mcp:** simplify tool inputs and inline results (f55c2b9)
* **mcp:** simplify workflow and observation scope (34d00fd)
* **observation:** internalize capture budgets (7b3c797)
* **observation:** retain complete tool results (fa2b6c5)
* **observation:** return complete inventories (c523c38)
* **permission:** remove unused authorization helpers (1b0ab75)
* **process:** remove fixed scenario ceilings (abf7c11)
* **process:** remove redundant schema version markers (b3aca52)
* **process:** remove request count ceilings (f2dc749)
* **process:** remove unused paired experiment (e1d755f)
* **prompts:** make tool workflows optional (3fd9650)
* **reference:** share graph index projections (6ee87fb)
* remove cross-version investigation workflow (81996df)
* **replay:** share sandbox probe arguments (9fca6c0)
* **replay:** simplify runtime value checks (60cb68a)
* return complete analysis results inline (a2a3243)
* return complete tool results inline (0d96275)
* **runtime:** retain complete reconciliation outputs (79ea571)
* **schema:** remove data-only version markers (5457f4a)
* **server:** remove registration alias (8097ec4)
* **server:** use canonical elicitation type (bb6a58c)
* **test:** colocate pure-domain tests and reduce test debt (#471) (e91c8c3)
* **test:** keep coverage at behavioral boundaries (#474) (d4dc940)
* **tools:** remove arbitrary workflow ceilings (5f73cb0)
* **tools:** remove artificial analysis ceilings (2f08c7c)
* **tools:** remove redundant limits and acknowledgements (bd0e341)
* **tools:** remove remaining arbitrary workflow caps (ecf3ed8)
* **tools:** return complete analysis results inline (2a6eb41)
* **workflows:** simplify evidence reference inputs (24e1fa9)


### Documentation

* add REA tool design guidance (#485) (36aeec9)
* clarify aggregate context tools (c7e207c)
* clarify MCP tool design guidance (36aeec9)
* correct inline evidence and Hopper behavior (bf9cce1)
* describe complete application analysis outputs (271b162)
* generalize reverse-engineering workflow (#488) (4ecc7a7)
* improve GitHub issue and pull request templates (c490d85)
* prioritize reusable analysis primitives (#493) (9dd72c4)
* refresh managed conformance manifest (23e56c5)
* refresh tool catalog and cleanup audit fixtures (53db3a4)
* regenerate tool and evidence catalogs (2f604a3)
* regenerate tool and evidence catalogs (f2bbd59)
* **tools:** clarify complete inline results (3b64c81)
* **tools:** clarify complete inline workflows (4168174)
* **tools:** describe uncapped tool behavior accurately (4cea84d)
* **tools:** update inline workflow guidance (4ad937c)


### Tests

* **artifacts:** exercise argument-free extraction preflight (a6d5b3e)
* **browser:** assert strict inputs without legacy fields (9ddf22e)
* **browser:** cover complete screenshot output (3f547ea)
* **browser:** remove stale input field assertion (60c110d)
* **cli:** consolidate duplicate setup journey (9bd7e2c)
* **cli:** remove duplicate browser discovery case (dcb0362)
* **conformance:** remove fixture generator test option (ea853ce)
* **contracts:** remove duplicate tool inventories (0ae3c08)
* **hopper:** name regex search assertion accurately (9240bd8)
* **hopper:** remove dossier identity assertion (b5c0b5b)
* **mcp:** align workflow assertions with current guidance (f8bb113)
* **mcp:** consolidate catalog inventory checks (3afcd64)
* **mcp:** validate defaults at tool boundary (21241d2)
* remove duplicate export schema acceptance (b783e7f)
* remove obsolete schema version assertions (fe342fa)
* remove stale limits and handoff expectations (acf33d6)
* remove vacuous and duplicate assertions (56e2bf7)
* remove Vitest config test exports (d6e545c)
* replace brittle workflow and readme checks (b3529aa)
* replace implementation lock-in with behavioural assertions (#498) (7ee3f23)
* **replay:** remove duplicate schema coverage (4ec2343)

## 3.1.0 (2026-08-09)


### Features

* **electron:** add autonomous Electron runtime analysis (#464) (8f229ed)


### Bug Fixes

* **ci:** guard Release Please PR branch parsing (84cc819)
* **ci:** guard release PR branch parsing (6838b6b)
* harden evidence lifecycle and MCP contracts (5155924)
* harden structured configuration comparisons (#467) (6901edc)
* **npm:** preserve explicit setup versions (#465) (1783bf6)


### Code Refactoring

* **mcp:** make analysis states unrepresentable (#468) (b8a9da0)


### Documentation

* clarify agent reverse-engineering promise (ed4a628)
* clarify the agent reverse-engineering promise (#466) (ed4a628)
* **npm:** simplify current setup command (#469) (8b62b1a)

## 3.0.0 (2026-08-01)


### ⚠ BREAKING CHANGES

* export_evidence_bundle now requires a filesystem path and no longer returns an inline bundle.

### Features

* make evidence bundles canonical MCP resources (1712e6d)


### Bug Fixes

* address MCP resource review feedback (f3b3fb0)
* align aggregate tools with session capabilities (ede91ff)
* **ci:** align Vitest project worker budgets (f47ee1a)
* **ci:** allow documented public type aliases (97f6a0f)
* **ci:** make coverage report merging composable (788f405)
* **ci:** stabilize Vitest project routing and shards (f07acde)
* **errors:** preserve actionable analysis diagnostics (0f96bf3)
* **mcp:** clarify routing and advertise input examples (969519c)
* **mcp:** clarify target routing and caller diagnostics (3e1e8cd)
* **test:** bound boundary worker pressure (935721d)
* **test:** honor boundary ownership and public aliases (92a1c33)
* **test:** retain subprocess coverage and cleanup (7f46bb1)
* **test:** retain subprocess coverage and cleanup (dae2b9c)
* **test:** stabilize boundary timing (f0d8cda)
* **verify:** follow dynamic Hopper tool availability (281e41f)


### Code Refactoring

* preserve provider-neutral runtime seams (a8161f0)


### Documentation

* document resource snapshot workflow (2a45d8d)
* refresh generated SDK metadata (c824db1)
* refresh managed completion manifest (59d4659)


### Tests

* **contracts:** cover validation branches (8ccdb33)
* derive MCP SDK identity expectations (ab4193c)
* **eval:** cover navigation and address tool routing (ba098f2)
* overhaul deterministic suite architecture (48053d1)
* overhaul deterministic suite architecture (513d9b1)
* **package:** verify npx upgrade on published releases (7b6f7be)
* **package:** verify npx upgrade on published releases (1f8ad7b)


### Continuous Integration

* document deterministic suite ownership (3c42403)

## 2.7.0 (2026-07-28)


### Features

* **bytecode:** add JVM and Python bytecode providers (1a75f8d)
* **bytecode:** add JVM and Python bytecode providers (4e0127d), closes #367
* **conformance:** add portable conformance export package format (91fb87d)
* **conformance:** add portable conformance export package format (4ee30e4)
* **metadata:** add deeper ObjC/Swift metadata and database save/licensing (4602efd)
* **metadata:** add deeper ObjC/Swift metadata and database save/licensing (d7a0753), closes #353
* **mobile:** add Android APK/AAB/DEX and iOS IPA static investigation providers (18624df)
* **mobile:** add Android APK/AAB/DEX and iOS IPA static investigation providers (fdeeb27), closes #366
* **package:** add MSIX/MSI/AppX package, resource, and signature analysis (0ef1b91)
* **package:** add MSIX/MSI/AppX package, resource, and signature analysis (6c03f83), closes #363
* **pe:** add broader PE/COFF/PDB static inspection (f942558)
* **pe:** add broader PE/COFF/PDB static inspection (94e6600), closes #362
* **process:** replace procfs sampling with event-backed process-tree capture (a5e355a)
* **process:** replace procfs sampling with event-backed process-tree capture (d5d2e56), closes #332
* **protocol:** add custom TCP/UDP/IPC/XPC and auth-flow capture (1fb22b4)
* **protocol:** add custom TCP/UDP/IPC/XPC and auth-flow capture (6fa6f9b), closes #365
* **protocol:** add gRPC/Protobuf and JSON-RPC/MessagePack capture (54153ed)
* **protocol:** add gRPC/Protobuf and JSON-RPC/MessagePack capture (3f336fe), closes #364


### Bug Fixes

* **catalog:** digest provider projections (645668b)
* **catalog:** digest provider projections (c4cd033)

## 2.6.0 (2026-07-26)


### Features

* complete evidence-backed roadmap workflows (1a0931b)
* **hopper:** report bridge progress diagnostics (7a43420)
* **native:** inspect API boundaries with evidence (521139d)


### Bug Fixes

* **setup:** refresh stale local npx bootstrap (6d37efe)
* **setup:** refresh stale local npx bootstrap (90bb161)


### Performance Improvements

* **mcp:** reduce cold-start work (8ec9bb1)
* **mcp:** reduce cold-start work (fecddc0)


### Tests

* add critical provider workflow coverage (4716fa2)
* **hopper:** remove brittle diagnostic source assertion (40bf55b)
* **investigation:** prove multi-version fixture closure (5184816)
* **mcp:** stabilize lazy-loading verification (7157ab0)
* **package:** prove artifact cleanup and identity (9522adf)

## 2.5.1 (2026-07-25)


### Bug Fixes

* **ci:** normalize generated release metadata (d43a461)
* **ci:** normalize release pull request metadata (119954c)


### Performance Improvements

* **browser:** lazy-load Playwright sessions (305e729)
* **dotnet:** reuse authenticated artifact snapshots (c5e8871)
* eliminate repeated work in analysis hot paths (fbe442b)
* **evidence:** validate ledger mutations incrementally (809dfbf)
* **javascript:** reuse parsed source across analyses (adc4852)
* **server:** cache advertised JSON schemas (6743644)

## 2.5.0 (2026-07-24)


### Features

* add runtime reconstruction roadmap workflows (1dbb157)
* **analysis:** add bounded memory and call tracing (8e7709d)
* **artifacts:** add provider-neutral inspection (d997728)
* **browser:** capture controlled Playwright scenarios (1ac3118)
* **browser:** compare scenario and storage evidence (f27dd74)
* **javascript:** compare source with shipped bundles (697be94)
* **javascript:** recover runtime semantic effects (38c883b)
* **process:** support explicit stdin closure (205bf15)
* **reconstruction:** add obligation ledgers (9d48ca7)
* **reconstruction:** evaluate end-to-end readiness (38ff741)
* **runtime:** add passive V8 Inspector observation (8271650)
* **server:** advertise available tools dynamically (035e114)


### Bug Fixes

* **analysis:** report call-edge truncation (6039b92)
* **browser:** close scenario containment gaps (1bd65f6)
* **browser:** contain scenario pages and preserve inputs (24b3dc4)
* **browser:** require storage fingerprint approval (f0069cb)
* **ci:** allow slower real browser startup (095c75d)
* **ci:** propagate readiness verifier failures (9f9f9c3)
* **ci:** repair cross-platform package verification (1c9e508)
* **comparison:** preserve uncertainty and v1 inputs (b9217dc)
* **hopper:** add bounded analysis recovery (e0bc7fd)
* **javascript:** keep digestless bundle matches unknown (5a76aaf)
* **process:** expose launcher identity mismatch (62ac73c)
* **process:** normalize macOS launcher identity (9c3aec8)
* **process:** tolerate exit during ownership revalidation (a0f8b72)
* **reconstruction:** authenticate obligation proof boundaries (7b1e3bd)
* **reconstruction:** bind proof evidence to claims (83b3368)
* **runtime:** preserve deterministic context identity (9bd2ac5)
* **test:** use direct Node launcher on macOS (13f3372)


### Performance Improvements

* **test:** speed up local and CI validation (1546a8d)
* **test:** speed up local and CI validation (42fbbb2)


### Code Refactoring

* **application:** reuse graph evidence resolution (4e8aa98)
* **browser:** centralize scenario metadata budgeting (e79e367)
* **browser:** clarify inspector capture identifiers (ca035a7)
* **browser:** reuse CDP endpoint parsing (00abf45)
* **javascript:** centralize source range comparison (c9500d3)
* **javascript:** share semantic call-site lookup (94a2c60)
* **reconstruction:** isolate ledger coverage (4f62695)
* **server:** reuse availability policy type (eeb4349)


### Documentation

* document roadmap analysis workflows (f29f683)
* refresh generated roadmap metadata (f904668)


### Tests

* **browser:** use neutral scenario fixture identifiers (fd25a7e)
* **package:** stabilize fake Hopper ownership (0b70131)


### Continuous Integration

* verify runtime observation and readiness (9349ff5)

## 2.4.0 (2026-07-23)


### Features

* **artifacts:** support MSIX and AppX packages (6e6cce1)
* expand reactive capture and package analysis (9da1794)
* **process:** add reactive capture scenarios (69761e9)


### Bug Fixes

* **capabilities:** expose typed availability codes (b906def)

## 2.3.0 (2026-07-23)


### Features

* complete REA remediation program (d25e98c)
* **evidence:** generate verifier completion ledgers (c02d33f)
* **evidence:** generate verifier completion ledgers (f5b3e22)
* **javascript:** add bounded semantic relation graph (b3939ea)
* **javascript:** add bounded semantic tracing (56c1a66)
* **javascript:** add local semantic call flow (a26a1c7)
* **javascript:** expose bounded semantic tracing (508a9cc)
* **process:** add bounded reactive scenario domain (42f3b9c)
* **process:** add bounded reactive scenario domain (d34463c)
* **process:** add direct replay machine runner (3df9a07)
* **process:** compare declared concurrent traces (d81745c)
* **process:** coordinate reactive capture effects (b874efd)
* **process:** coordinate reactive capture effects (db9a831)
* **process:** record global capture event order (8bcdb98)
* **process:** record provider and verifier run lineage (02b01d4)
* **process:** record provider and verifier run lineage (513fa29)
* **process:** run finite-state replay during capture (820af60)
* **process:** run finite-state replay during capture (34c583a)


### Bug Fixes

* **browser:** redact transitional target titles (f6095cb)
* **cli:** retain bundled skill and bias setup wizard toward apply (5692b3f)
* **cli:** retain bundled skill and bias setup wizard toward apply (fec5c3c)
* **cli:** route JavaScript applications from analyze (737940c)
* **cli:** route JavaScript applications from analyze (74965d9)
* **javascript:** preserve candidate trace ambiguity (8678b57)
* **knip:** ignore ps binary and in-file schema exports (9960982)
* **mcp:** preserve investigation input policy (5a908a0)
* **mcp:** preserve investigation input policy (f4156d9)
* **process:** bound trace comparison semantics (b4df565)
* **process:** normalize resize frame timestamps (74d1c7b)
* **process:** normalize resize frame timestamps (77696df)
* **process:** preserve nonconforming differences (f1cc485)
* **process:** preserve replay event causality (d895e49)
* **process:** protect unrelated Hopper during cleanup (81539c4)
* **process:** protect unrelated Hopper during cleanup (e4ee4c9)


### Code Refactoring

* **process:** extract capture journal recorder (a32b988)
* **process:** split trace comparison domain logic (75d5a87)
* **process:** split trace comparison helpers (6d8ecd2)


### Documentation

* **cli:** clarify setup consent comment (e869137)
* refresh Node 24 TypeDoc output (846193c)


### Tests

* **browser:** stabilize real shape capture (bb2e243)


### Continuous Integration

* remove redundant typecheck, lint, and format compatibility jobs (eb27f01)
* remove redundant typecheck, lint, and format compatibility jobs (aeb5cb3)
* shard coverage tests and skip docs-only suites (c736317)
* shard coverage tests and skip docs-only suites (fa58082)

## 2.2.0 (2026-07-20)


### Features

* **artifacts:** project mobile application inventories (c6a1a93)
* **artifacts:** project mobile application inventories (d36b385)
* **process:** add bounded replay state machines (fea965b)
* **process:** add bounded replay state machines (dc0c2e5)
* **process:** compare repeatable paired experiments (e9899c0)
* **process:** compare repeatable paired experiments (9ab7aa3)
* streamline agent integration and MCP routing (02cb20b)
* streamline agent integration and MCP routing (3e3d458)


### Bug Fixes

* align session filters and Hopper verification (d7d6bdf)
* **artifacts:** align projection provider targets (560dbda)
* **artifacts:** bound mobile projection candidates (0cc9d46)
* **ci:** keep tool kind type internal (b9bead2)
* **ci:** retry published package verification (0810486)
* **ci:** retry published package verification (c379455)


### Documentation

* refresh generated API links (a2089a4)
* update application projection API (b0cb28a)
* update paired process experiment API (a222327)
* update replay machine API (d74f897)


### Tests

* budget CLI output variant subprocesses (8d3587b)
* cap workers across all hosts (bc80359)
* inherit root options in Vitest projects (168100e)
* isolate slow filesystem and CLI suites (c2e134b)
* stabilize subprocess-heavy integration suites (a556e94)

## 2.1.0 (2026-07-18)


### Features

* add managed characterization and coverage closure (1943496)
* add managed characterization and reconstruction coverage (02c913b)
* **cli:** add explicit package-runner setup wizard (891a11f)
* **cli:** improve setup onboarding (4851449)
* **cli:** improve setup onboarding (16002ff)
* **cli:** support package-name setup wizard (1b90e7f)
* **doctor:** admit the Windows x64 Ghidra boundary (32dda0c)
* **dotnet:** add BYO ILSpy oracle diagnostics (aa200ce)
* **ghidra:** add authenticated Windows loopback transport (629ffc3)
* **ghidra:** bind imports to admitted target bytes (be19c3f)
* **ghidra:** define the Windows P0 admission boundary (6b1fd16)
* **ghidra:** inspect Windows headless installations (86e44be)
* **ghidra:** launch bounded Windows headless sessions (bc0fb45)
* harden authority and runtime conformance boundaries (b537ebf)
* **javascript:** add binding and constant-value semantic IR (3ea8523)
* **javascript:** add binding and constant-value semantic IR (3d71bb5)
* **javascript:** add webpack and rspack runtime adapters (7bccb7c)
* **javascript:** add webpack and rspack runtime adapters (44c7017)
* **javascript:** recover commonjs and esm module relationships (9766fc0)
* **javascript:** recover commonjs and esm module relationships (6c41791)
* **permissions:** add scoped process capture elicitation (e6cfce3)
* **skill:** rename skill to reverse-engineer-anything (9356634)
* **target:** classify Windows PE admission metadata (24274fe)
* **windows:** define native authority boundary (a1a6b42)


### Bug Fixes

* **build:** preserve native generated-file line endings (00a3078)
* **ci:** remove retired native rebuild steps (2d22731)
* **ci:** validate packaged Windows CLI commands exactly (43418ee)
* **cli:** require explicit setup selections (992ec50)
* **contracts:** make agent-facing schemas self-describing (0df11dd)
* **dotnet:** admit real CLI GUID and fat CIL bodies (735973b)
* **dotnet:** correct CLI pointer and byref signatures (1387be0)
* **dotnet:** correct CLI pointer and byref signatures (fb9ff56)
* **dotnet:** downgrade truncated CIL identity and coverage (736a4e1)
* **dotnet:** downgrade truncated CIL identity and coverage (dae6807)
* **electron:** keep missing unpacked ASAR entries unavailable (fb6964a)
* **electron:** resolve package and dirname entrypoints by context (4847fc4)
* **electron:** resolve package and dirname entrypoints by context (1ac9a09)
* **ghidra:** preserve native endpoint diagnostics (5970a71)
* **ghidra:** preserve Windows batch invocation semantics (0ac418d)
* **ghidra:** validate Windows control characters explicitly (4dccbec)
* **managed:** emit valid x64 conformance PE (dcd94f1)
* **managed:** emit valid x64 conformance PE (c52a822)
* **managed:** preserve page incompleteness in graph and comparison (a6f02a0)
* **managed:** preserve page incompleteness in graph and comparison (8ee0f04)
* **mcp:** clarify advertised schema fields (1581e40)
* **npm:** use latest entry points without install scripts (34252f5)
* **npm:** use latest entry points, remove install scripts, and rename skill (bf85ee6)
* preserve optional unknown filters (db1efef)
* remove unused boundary exports (49f1ec1)
* satisfy dead-code and generated-doc checks (b15a9ec)
* **setup:** preserve onboarding after refactor (da48033)
* **skill:** disclose retired skill cleanup (4c69e61)


### Code Refactoring

* **adapters:** split oversized provider workflows (1a99a60)
* **app:** split session and CLI workflows (c6ee004)
* **domain:** split analysis boundaries (e2c868c)
* finish lint cleanup (2bea405)
* **managed:** split metadata analysis (20c88dd)
* **setup:** keep planner helpers private (2d1f961)
* simplify authorization boundaries (2e5b443)
* simplify doctor and error projections (37f4ac6)
* **skill:** keep only the canonical skill identity (a7c1e87)
* **skill:** remove legacy skill compatibility (8cf0dd2)
* split oversized analysis workflows (af2399e)
* split oversized analysis workflows (3e61a63)
* **windows:** keep capability outcomes module-private (585f523)


### Documentation

* **cli:** describe every command input (d4be3e7)
* **ghidra:** define the experimental Windows P0 (8b5ae41)
* **managed:** align normalized CIL claims with shipped v1 semantics (9a92a79)
* **managed:** align normalized CIL claims with shipped v1 semantics (3f788e9)
* normalize inherited source paths (d33213a)
* preserve generated source links (2ea375f)
* prioritize agent usability in tool design (ad17fe7)
* refresh Electron path resolution API (734a4ef)
* refresh generated API reference (f5f653b)
* regenerate managed coverage API with Node 24 (e47c00e)


### Tests

* add limit monotonicity and partial-evidence regressions (2cce98c)
* add limit monotonicity and partial-evidence regressions (4afd970)
* **ci:** guard Windows Ghidra workflow isolation (81ed68f)
* **ci:** guard Windows Ghidra workflow isolation (98540c8)
* **cli:** cover package-name binary alias (40e2f94)
* **hopper:** add semantic runtime conformance (da1da3b)
* **package:** align setup preflight contract (b33ebb1)


### Continuous Integration

* **ghidra:** add Windows P0 acceptance and real-engine lanes (0b35510)

## 2.0.0 (2026-07-16)


### ⚠ BREAKING CHANGES

* **mcp:** require Evidence for managed reconstruction
* **mcp:** comparison tools now require session-owned Evidence IDs or approved bundle paths, and structured Evidence results use compact references.

### Features

* **application:** add cross-layer graph workflows (778b995)
* **application:** add isolated JavaScript replay (d86231a)
* **dotnet:** add managed artifact triage (c251c38)
* **dotnet:** add managed member comparison (55794d6)
* **dotnet:** add managed member inspection (98cad37)
* **dotnet:** add managed native boundary inspection (466b1bb)
* **dotnet:** add managed runtime correlation planning (5f66cfd)
* **dotnet:** import managed reconstructions (c506664)
* **dotnet:** verify managed native boundaries (8cbc125)
* **electron:** map static process and IPC boundaries (3fa2304)
* **electron:** reconcile static artifacts with passive runtime (8c67dbd)
* **managed:** project static evidence into application graph (6194c1a)
* **managed:** project static evidence into application graph (77178bb)
* **mcp:** harden contracts and evidence references (ee1cd40)
* **mcp:** require Evidence for managed reconstruction (d36af5d)
* **setup:** verify installed skill catalog identity (b2d1f2a)


### Bug Fixes

* **deps:** run freshness check from escaped paths (8a1c128)
* **mcp:** align runtime unknown argument validation (d1e7220)
* **mcp:** hide managed workflows without a session (412bbaf)
* **mcp:** integrate managed contracts after rebase (9c4a93d)
* **mcp:** normalize inferred field descriptions (a807471)
* **mcp:** parse adapter inputs exactly once (37c0f39)
* **mcp:** remove arbitrary schema byte gate (fd08025)
* **mcp:** remove schema byte compaction (f728295)
* **package:** accept expected doctor diagnostics (0f2d013)
* **test:** make host fixtures portable (f23f529)


### Code Refactoring

* **mcp:** remove obsolete managed evidence parser (f7aa191)


### Documentation

* **analysis:** define managed-code evidence boundary (80faff3)
* **api:** refresh managed reconstruction contracts (2b06433)
* **dotnet:** refresh managed reconstruction api (cc1e47c)
* refresh application workflow API links (4a30820)
* refresh managed native verification api (849c052)
* refresh managed runtime api docs (798631a)
* refresh runtime reconciliation API (87b2348)
* **security:** define controlled replay authority (461990d)
* stabilize replay API source links (a8c1057)


### Tests

* **dotnet:** add managed conformance verifier (2b75fcf)
* **dotnet:** verify managed app graph manifests (5be4051)
* **dotnet:** verify managed app graph manifests (a5e5c68)
* **dotnet:** verify managed app manifests (793a948)
* **hopper:** avoid scheduler-sensitive exit timing (6e6827c)
* **mcp:** cover strict compact wire contracts (8de25d0)
* **mcp:** derive sessionless managed inventory (cab7c4a)
* **replay:** use portable seam executables (3183f47)

## 1.7.0 (2026-07-15)


### Features

* **artifact:** reconstruct JavaScript application structure (aa46abf)
* **domain:** add versioned JavaScript Application Graph (2ca5672)
* **ghidra:** add function analysis and conformance (d8321de)
* **ghidra:** add private headless provider session (f0e625d)
* **ghidra:** implement read-only inventory operations (b1c07dd)
* **session:** add explicit provider registry and target binding (941d710)


### Bug Fixes

* address setup, upgrade, and process test regressions (960d759)
* address setup, upgrade, and process test regressions (02f12b9)
* **cli:** make clean source checkouts start reliably (ed17e76)
* **cli:** make clean source checkouts start reliably (6ba9765)
* **setup:** replace managed Hopper on reinstall (0ca93f9)


### Code Refactoring

* **domain:** remove provider-specific target and snapshot state (21da71e)
* **process:** extract reusable provider lifecycle primitives (70e1a0f)


### Documentation

* **api:** refresh profile source anchors (bd3cf96)
* **api:** refresh provider source anchors (a7621c2)
* **architecture:** define provider selection and analysis profiles (75f8696)
* **architecture:** define provider selection and analysis profiles (f9f2fbe)
* reconcile product documentation with shipped behavior (addc208)
* reconcile product documentation with shipped behavior (54056a9)
* refresh Ghidra inventory API links (a45de27)
* regenerate JavaScript graph API with Node 24 (da4817a)


### Tests

* keep package setup verification read-only (acaf030)

## 1.6.0 (2026-07-14)


### Features

* add web and Electron reverse-engineering workflows (be76f80)


### Bug Fixes

* **application:** add explicit investigation replay (7112e1e)
* **application:** add explicit investigation replay (a6b5ca4)
* **browser:** keep page endpoint type internal (3743962)
* **browser:** observe direct target disconnects (9be24f8)
* **browser:** preserve operation-aware cancellation errors (0aac8aa)
* **browser:** support page-scoped CDP transports (c4930f4)
* **browser:** support page-scoped CDP transports (bf96192)
* **browser:** support relative source map URLs (5231e95)
* **cli:** confirm project grant revocation (6397e54)
* **cli:** confirm project grant revocation (7a4cfb4)
* **cli:** restrict production MCP dispatch (8bd0e5f)
* **cli:** restrict production MCP dispatch (190e5d3)
* **doctor:** honor explicit Hopper launcher (c69fe2c)
* **doctor:** honor explicit Hopper launcher (9208592)
* **evidence:** enforce the combined record limit (c791802)
* **evidence:** enforce the combined record limit (834c70c)
* **hopper:** cancel startup before closing (f471a63)
* **hopper:** cancel startup before closing (6cc2fdf)
* **hopper:** select verified Linux demo mode explicitly (46e4052)
* **hopper:** select verified Linux demo mode explicitly (04c5fd6)
* **native:** harden command capture edge cases (c2e64a4)
* **native:** harden command capture edge cases (d39f98d)
* preserve setup diagnostics and clean Knip config (2d1e021)
* preserve setup diagnostics and clean Knip config (5a7ccef)
* **process:** gate sampling on initialized PTY root (57938a8)
* **process:** gate sampling on initialized PTY roots (e831a41)
* **process:** keep validation detail internal (614a119)
* **process:** restrict cleanup to captured group leaders (40c6f60)
* **process:** settle exited zombie groups (072ce5a)
* **process:** settle exited zombie groups (4828326)
* **process:** stabilize and speed up the test suite (a3b7de9)
* **reference:** preserve distinct parse failures (e02cb2f)
* **reference:** preserve distinct parse failures (543510f)
* rollup batch of fixes (b348b2c)
* **runtime:** apply permission reloads atomically (49e843e)
* **runtime:** apply permission reloads atomically (3ae7109)
* **runtime:** serialize permission reloads (7e53dd6)
* **runtime:** unregister shutdown handlers (71072d8)
* **runtime:** unregister shutdown handlers (f9e3c23)
* **session:** isolate availability observers (43766fd)
* **session:** isolate availability observers (e5a80d4)
* **session:** reopen replaced targets (e98413c)
* **session:** reopen replaced targets (5c55999)
* **setup:** configure every detected client (69744a4)
* **setup:** configure every detected client (24f9a1f)
* **setup:** omit aligned client configurations from plan (a86da4f)
* **setup:** omit aligned skill from plan (d81687f)
* **setup:** omit aligned skill from plan (2984fa7)
* **setup:** preserve client config symlinks (85285f1)
* **setup:** preserve client config symlinks (df87544)
* **test:** adapt mainReload shutdown seam to registerShutdown signature (0a430c1)
* **tooling:** isolate concurrent repository checks (fb17156)
* **tooling:** isolate concurrent repository checks (ab8c5c1)
* **upgrade:** prevent version downgrades (a204840)
* **upgrade:** prevent version downgrades (1d1d234)
* **verify:** reconcile PR-212/215/228 package E2E expectations (cfa110c)


### Performance Improvements

* **application:** scan version artifacts in parallel (528c05e)
* **application:** scan version artifacts in parallel (c00739b)


### Tests

* **application:** verify packaged MCP replay (6601e0c)
* **browser:** harden Chrome startup on CI (74c5121)
* **browser:** route discovery sockets through proxy (e363f0e)
* **browser:** verify page-scoped Chrome transport (c252536)
* **cli:** verify packaged policy revocation (3d71737)
* **hopper:** cover verified Linux rejection (db202c2)
* **hopper:** retry after cancelled startup (6de726f)
* **hopper:** verify alternate Linux launcher path (d93257b)
* **package:** cover aligned setup plan (a597639)
* **package:** cover config symlink lifecycle (d1ef7a5)
* **package:** preserve unrelated symlink config (c50e51e)
* reduce test suite runtime (2223da1)
* **reference:** cover failure normalization (3d5041f)
* **runtime:** cover idempotent handler cleanup (1bdb59e)
* serialize subprocess-heavy integrations (f46fc7f)
* **session:** reopen replaced target through MCP (1c32880)
* **setup:** cover later clients after failure (8f73112)

## 1.5.0 (2026-07-14)


### Features

* add passive website reverse engineering (9986971)
* add passive website reverse engineering (2c1ceab)


### Bug Fixes

* **browser:** drop disallowed redirect evidence (8481be9)
* **browser:** scope CDP events and fail closed (5279d77)
* **browser:** scope workers and binary frame sizes (dfc06cf)
* harden PTY events and configured roots (ae8b1c5)
* harden PTY events and configured roots (31b40f3)
* **permission:** defer cache write grants (6a3fd5b)
* **permission:** defer cache write grants (f840e70)
* resolve triaged correctness issues (2575b30)
* resolve triaged correctness issues (e8ed307)
* resolve validation and artifact edge cases (2468682)
* resolve validation and artifact edge cases (ef7f2f9)


### Documentation

* add Hopper screenshot to README (a699fdd)
* add Hopper screenshot to README (08981a3)


### Tests

* **cli:** allow cold-start integration timing (7d5621d)

## 1.4.0 (2026-07-14)


### Features

* **core:** add typed policy and integrity contracts (190efca)
* **identity:** derive MCP surface metadata (2722722)
* **mcp:** expose progress resources and availability (da59299)
* **mcp:** land policy, resources, and typed contracts (8f79ee7)


### Bug Fixes

* **ci:** keep generated error docs with their owner (3e60e38)
* **ci:** preserve stacked integration changes (cf8e5cf)
* **cli:** return nonzero status for operation failures (#121) (00c187e)
* **cli:** return nonzero status for operation failures (#122) (964620a)
* **hopper:** complete owned Linux shutdown (#116) (fb51874)
* **mcp:** preserve migrated revisions and valid links (4149472)
* preserve actionable artifact diagnostics (#119) (7385220)
* **workspace:** migrate legacy integrity identities (d092d4c)


### Tests

* **identity:** defer live MCP integration proof (74db3fc)

## 1.3.0 (2026-07-13)


### Features

* add guided MCP workflow prompts (08d5b91)
* add guided MCP workflow prompts (24c3adb)
* add persistent cross-version investigation workspaces (c52eb46)
* add persistent cross-version investigation workspaces (41366ed)
* **analysis:** add provider-neutral persistent snapshots (c439b9e)
* **analysis:** persist snapshots and close Hopper reliably (c6407ef)
* **errors:** add caller-safe typed error projections (3be439c)
* **mcp:** return structured typed tool results (eb38e4c)


### Bug Fixes

* **bridge:** bound regex search work (733a382)
* **bridge:** bound regex search work (65682ee)
* **ci:** remove unused setup type export (c5728af)
* **cli:** render actionable analysis errors (af8c4ef)
* **copy:** use agent terminology (12060f6)
* **errors:** improve recovery guidance (77454dc)
* **errors:** return actionable caller-safe failures (fb0da03)
* **hopper:** cancel analysis and close documents reliably (179870e)
* **hopper:** return addresses for procedure relationships (2c707ab)
* **linux:** start Hopper demo sessions headlessly (32c5080)
* **linux:** start Hopper demo sessions headlessly (75818d1)
* **security:** restrict investigation artifact inputs (a2076b4)


### Tests

* **linux:** verify setup through CLI and MCP (67504d2)
* **package:** preserve unsupported host verification (977119f)
* strengthen MCP prompt acceptance coverage (05fb9b1)

## 1.2.0 (2026-07-13)


### Features

* **artifacts:** add approved native DMG traversal (24d000a)
* **process:** add deterministic capture v3 (d0e21f9)
* **process:** add deterministic capture v3 (5a361a6)
* **process:** introduce evidence-safe capture v4 (ee4d284)


### Bug Fixes

* **artifacts:** diagnose unpacked ASAR integrity failures (a504342)
* **ci:** remove redundant process exports (19bb231)
* **process:** harden capture validation and cleanup (ac78de0)


### Code Refactoring

* **artifacts:** simplify inventory traversal (c8d762e)
* **setup:** split setup and CLI registration (07e1b5a)


### Documentation

* document capture v4 and native mounts (aca518b)
* document process capture v3 (50f4a29)
* **process:** preserve capture invariants (841990b)
* **skill:** document capture v4 and DMG mounts (f0a9a3c)


### Tests

* **process:** use deterministic hang fixture (ba15d16)

## 1.1.0 (2026-07-13)


### Features

* **setup:** make installation explicit and safe (29d92ca)
* **setup:** make installation explicit and safe (3793889)


### Bug Fixes

* preserve requested evidence paths on macOS (0c0e2b8)
* preserve requested evidence paths on macOS (3d0ad79)


### Documentation

* **api:** regenerate TypeDoc reference (0a66cae)
* define REA contributor priorities (5df4ef6)
* explain the installation workflow (1c83263)

## 1.0.0 (2026-07-13)


### ⚠ BREAKING CHANGES

* **contracts:** batch_decompile, get_call_graph, and find_xrefs_to_name now return structured discriminated output shapes.

### Features

* **cli:** add self-upgrade command (c004220)
* **cli:** add self-upgrade command (0d77a9f)


### Bug Fixes

* **contracts:** keep error schema internal (ac8cc66)
* **contracts:** return structured workflow failures (4c54ff6)
* **native:** classify pre-aborted analysis first (dfd598f)


### Documentation

* list upgrade in CLI reference (8a24088)

## 0.5.0 (2026-07-13)


### Features

* **analysis:** harden agent workflows and evidence boundaries (883db91)
* **cli:** align terminal workflows with MCP (b1912b1)


### Bug Fixes

* **analysis:** accept valid final dossier pages (7c36f36)
* **bridge:** harden bounded Hopper boundaries (f8e8ea3)
* **cli:** preserve function provider provenance (c630f41)
* **lifecycle:** validate owned Hopper process identity (898d6b0)
* **process:** default capture networking to loopback (bce3398)
* **process:** keep network approval fail-closed (9526389)


### Code Refactoring

* **cli:** share direct analysis tool types (329fdf6)


### Documentation

* correct pull request tool inventory (d806480)
* document CLI safety and provider evaluation (efc9bd2)


### Tests

* **docs:** keep localized claims and tool counts aligned (a7b84a9)
* **verification:** strengthen conformance and real-Hopper checks (0d36976)

## 0.4.0 (2026-07-12)


### Features

* add cross-platform installation lifecycle (cc6a955)
* add cross-platform installation lifecycle (e651cb6)


### Documentation

* document installation and Linux support (034563a)
* simplify REA onboarding (e1dfe86)
* simplify REA onboarding (d85b661)


### Tests

* add package installation end-to-end coverage (993356b)
* stabilize artifact pagination coverage (f56bdde)


### Continuous Integration

* enforce conventional pull request titles (07a0b98)
* enforce conventional pull request titles (3a21f16)
* verify installed package with Linux Hopper (4f97f69)

## 0.3.0 (2026-07-12)


### Features

* add evidence-backed process investigations (cc8681a)
* **cli:** add guided local onboarding (8ca3db8)
* evolve REA analysis platform (4f18e26)
* **identity:** rename package and CLI to REA (3d70812)
* **mcp:** add typed bounded analysis tools (893d2e2)
* **session:** add dynamic binary lifecycle (f32e718)


### Bug Fixes

* **boundaries:** reject unsafe local inputs (15e8cf3)
* **doctor:** require an executable Hopper launcher (aee9cb8)
* **hopper:** launch analysis without stealing focus (ff321dc)
* **hopper:** make loader selection non-interactive (2b7ef86)
* keep execution options internal (167a824)
* **setup:** persist detected Hopper launcher (b2866e4)
* **setup:** preserve consent and startup target kind (a67054f)
* **setup:** preserve invalid MCP configuration (88f5edc)
* **targets:** cancel startup and probe PE offsets (66b8d6e)
* **verify:** tolerate exited Hopper helpers (b167bd7)


### Code Refactoring

* **cli:** share runtime between CLI and MCP (97541d8)


### Documentation

* document frictionless binary workflow (ee6d539)
* document the 43-tool workflow (1f235cb)
* record runtime and release constraints (62ede51)
* redesign and localize README (051b6db)
* redesign and localize README (910eda6)


### Tests

* add source-built Hopper conformance fixtures (d648bcd)

## 0.2.1 (2026-07-12)


### Documentation

* redesign and localize README (051b6db)
* redesign and localize README (910eda6)

## 0.2.0 (2026-07-12)


### Features

* **cli:** add guided local onboarding (8ca3db8)
* **identity:** rename package and CLI to REA (3d70812)
* **session:** add dynamic binary lifecycle (f32e718)


### Bug Fixes

* **boundaries:** reject unsafe local inputs (15e8cf3)
* **doctor:** require an executable Hopper launcher (aee9cb8)
* **hopper:** launch analysis without stealing focus (ff321dc)
* **hopper:** make loader selection non-interactive (2b7ef86)
* **setup:** persist detected Hopper launcher (b2866e4)
* **setup:** preserve consent and startup target kind (a67054f)
* **setup:** preserve invalid MCP configuration (88f5edc)
* **targets:** cancel startup and probe PE offsets (66b8d6e)
* **verify:** tolerate exited Hopper helpers (b167bd7)


### Code Refactoring

* **cli:** share runtime between CLI and MCP (97541d8)


### Documentation

* document frictionless binary workflow (ee6d539)
* record runtime and release constraints (62ede51)
