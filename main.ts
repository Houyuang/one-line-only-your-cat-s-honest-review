// Prints the stored entry, byte for byte, and nothing else.
//
// The review lives in a plain text file beside this module, so the
// code stays tiny: figure out where we are, load that file, and push
// its contents straight to standard output.

/**
 * Build the location of entry.txt from this module's own URL.
 *
 * Converting the module URL to a directory path lets the program
 * work no matter which folder the caller happens to run it from.
 */
function locateEntryFile(): string {
  const moduleUrl = new URL(import.meta.url);
  const folder = new URL(".", moduleUrl);
  return new URL("entry.txt", folder).pathname;
}

/**
 * Load the entry as raw bytes.
 *
 * Bytes are used instead of decoded text so the output matches
 * the file on disk exactly, with no newline or encoding changes.
 */
async function fetchEntryBytes(): Promise<Uint8Array> {
  const target = locateEntryFile();
  try {
    return await Deno.readFile(target);
  } catch (cause) {
    const detail = cause instanceof Error ? cause.message : `${cause}`;
    console.error(
      `Could not read the entry file at ${target} — check that entry.txt sits beside main.ts. (${detail})`,
    );
    Deno.exit(1);
  }
}

const payload = await fetchEntryBytes();
await Deno.stdout.write(payload);
