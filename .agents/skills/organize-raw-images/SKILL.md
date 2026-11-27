---
name: organize-raw-images
description: Organize the project's raw image collection by cataloging image details, proposing clear filenames, and finding duplicate files. Use when cleaning or documenting `raw-images/` or another user-specified image directory.
---

# Organize raw images

Use this skill to make a raw image collection easier to browse while preserving originals and keeping project references valid. The project default is `raw-images/`; use a different directory only when the user specifies one.

## Workflow

1. Inspect the target directory and inventory supported image files. Include nested folders when they are part of the requested collection. Do not modify files outside the target directory unless needed to update a confirmed project reference.
2. Build an inventory before making changes. Record each image's current relative path, format, pixel dimensions, file size, and available capture date or camera details from metadata. Treat missing or ambiguous metadata as unknown; do not invent dates or subjects.
3. View each image before writing its visual description or proposing a subject-based filename. Describe only visible content, composition, and useful distinguishing details. Mark uncertain interpretations as uncertain. Do not infer a person's identity, location, or event without reliable context.
4. Find byte-for-byte duplicates using a cryptographic content hash. Report duplicate groups and choose one keeper based on existing references, the clearest established filename, and metadata completeness. Similar-looking images, alternate edits, resized copies, and enhanced versions are not exact duplicates; list them as review candidates and retain them.
5. Propose concise, descriptive, filesystem-safe filenames. Preserve the original extension and avoid adding dates unless the date is reliable. Before renaming, search the repository for references to each source path/name. Update any confirmed local references in the same change and verify they still resolve. If a safe rename or reference update is unclear, keep the existing name and record a suggested name in the catalog.
6. Write or update `IMAGE_CATALOG.md` in the target directory. Include a short summary and a table with current filename, dimensions, file size, available capture metadata, visual description, and proposed filename when it differs. Add a duplicate section that identifies exact duplicate groups, the keeper, and the disposition of each extra copy. Use relative links or paths that remain valid after any completed renames.
7. When the user has asked to clean or organize the files, permanently delete confirmed exact duplicate extras after choosing a keeper and checking that no project references depend on the extra paths. Record each deleted file's original path, hash, and keeper in the catalog. Do not delete visually similar images, alternate edits, resized copies, or enhanced versions. Do not overwrite files; resolve filename collisions with a clear suffix.
8. Summarize changes and unresolved review candidates. If the work is interrupted before file changes are complete, leave a clear status in the catalog rather than implying cleanup finished.

## Catalog quality

- Keep descriptions concise but specific enough to distinguish similar images.
- Separate observed visual details from embedded metadata and user-provided context.
- Include every supported image in the catalog, even when a description or metadata field is unavailable.
- Preserve useful existing filenames when they are already clear or referenced by the site.
