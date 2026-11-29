# Enoch canonicalization specification, version 1.1

APPROVED Nov 26, 2026, word for word, by Andrew St. Bernard, with three cross-reference fixes: "section 8" changed to "section 9" in section 3.3 (open questions 1 and 2) and section 6 (open question 3). A lawyer or a Hedera-savvy reviewer should check it before the first real anchor is submitted. This document defines how a record is turned into the exact bytes that are hashed and anchored. It does not claim anything about what Enoch proves beyond what this spec itself defines.

Approval record, Nov 26, 2026: first anchor is the live anchor EN-2026-0001 from section 8. Mirror node: mainnet-public.mirrornode.hedera.com. record_id assignment: The Good Code Company assigns sequence numbers in order per year, starting with EN-2026-0001. Known limit, accepted for the live anchor: the spec proves the envelope has not changed, not that the file contents have not changed, because the file field carries a name only, no content hash. That must be revisited before the first pilot anchor with real client data.

Version 1.1, approved Nov 26, 2026: the HCS message gains a fourth item, `domain`, carrying `enoch.goodcode.ca`, so the ledger record names the product it belongs to. The domain sits outside the hashed envelope, so the envelope bytes and the digest are unchanged and the sample digest still verifies exactly. The exact message approved for the first anchor is in section 8. No personal information appears in the message: no name, no email, no account ID, no key material.

Status: approved. First real anchor created Nov 27, 2026: topic 0.0.10969062, message sequence 1, consensus timestamp 1795762310.008500013. The live values in this spec are filled in from that anchor. Do not invent one.

Related work: the ten steps in `enoch-real-anchor-steps.md` in the repo root. This spec is step 3 of that list, pulled forward by Andrew's decision on Nov 26, 2026. It is also the document named as "to be created" in the definitions section on the home page and in the evidence export sample on `/verify/`.

## 1. Purpose

A SHA-256 digest is only useful if anyone can recompute it and get the same result. That requires byte-exact rules for building the string that is hashed. Two different strings that mean the same thing to a person (different field order, an extra space, a different date format) produce two different digests, and verification fails. This spec fixes one canonical form, so the digest is repeatable by any third party with the record and this document.

What this spec does not do: it does not define what a record means, it does not prove that a record is true, and it does not prove that a record is complete. It proves only that the canonical bytes, as defined here, produce the digest that was anchored. Whether the record itself is true, complete, or fit for a regulated use is outside this spec.

## 2. Scope

This spec covers one record type: a document capture event, as in the live anchor in section 7. The pilot terms allow one record type per pilot, with 4 to 8 weeks setup and 3 to 12 months pilot. No other record type is defined here. Do not use this spec for a different record type until that type is added as a new version under section 6.

## 3. The canonical record envelope

### 3.1 Fields and order

The envelope has exactly four fields, in exactly this order:

1. `record_id`
2. `event`
3. `file`
4. `captured_at`

No field may be omitted. No extra field may be added. A record with a missing field, an extra field, or the fields in a different order is not a valid envelope and must be rejected.

### 3.2 Serialization

The envelope is serialized as key=value pairs joined by a semicolon, with no spaces anywhere:

```
record_id=EN-2026-0001;event=document.captured;file=engagement-letter.pdf;captured_at=2026-10-15T21:42:18Z
```

Rules:

- Each pair is `field_name=value`, with a single `=` between name and value.
- Pairs are joined by a single `;`. There is no space before or after a semicolon.
- There is no trailing semicolon after the last pair.
- There is no leading or trailing whitespace in the envelope.
- There is no trailing newline at the end of the envelope.
- Field names are exactly as listed in section 3.1, all lowercase, with an underscore in `record_id` and `captured_at`.

### 3.3 Field formats

**record_id.** Format: `EN-YYYY-NNNN`, where `YYYY` is the four digit calendar year the record was captured, and `NNNN` is a four digit, zero padded sequence number. Example: `EN-2026-0001`. Only ASCII uppercase letters, digits, and hyphens are allowed. Any other character makes the envelope invalid.

**event.** Format: lowercase letters and a single dot, in the form `object.action`. The only event name defined in this version is `document.captured`, meaning a document was captured into the record set. No other event name is defined. An event name not listed in this spec makes the envelope invalid under this version. See open question 1 in section 9.

**file.** Format: the base file name only, with no path, no directory separator, and no drive letter. Example: `engagement-letter.pdf`. The file name is recorded as stored, exactly as given, including its extension and its case. A file name containing a `/`, a `\`, or a `:` makes the envelope invalid. This field carries the file name only. It does not carry a hash of the file contents. See open question 2 in section 9.

**captured_at.** Format: UTC date and time in ISO 8601, as `YYYY-MM-DDTHH:MM:SSZ`. Example: `2026-10-15T21:42:18Z`. Rules: the date and time are always in UTC, the separator between date and time is a literal `T`, the time has hours, minutes, and seconds, there are no fractional seconds, and the string ends with a literal `Z`. Any other form, including a numeric timezone offset such as `+00:00`, a missing `Z`, or fractional seconds, makes the envelope invalid.

### 3.4 Encoding

The canonical bytes are the envelope string encoded as UTF-8, with no byte order mark (BOM). Field values are expected to be ASCII in practice, because the formats in section 3.3 allow only ASCII characters, but if a future version allows a non-ASCII value, it is encoded as UTF-8, not as any other encoding, and the exact bytes are the UTF-8 encoding of the value.

### 3.5 Invalid input

If any field does not fit the format in section 3.3, the envelope is rejected. Do not guess, do not correct, do not normalize, and do not silently drop a character. Normalization that is not in this spec, such as lowercasing a file name, trimming whitespace, or converting a timezone, changes the bytes and therefore changes the digest, and it makes verification impossible for a third party who follows this spec. The system that builds the envelope must return an error that names the field and the rule it broke.

## 4. Hashing

The digest is SHA-256 over the exact canonical bytes defined in section 3. No prefix, no suffix, and no extra data is included in the hash input. The output is written as 64 lowercase hexadecimal characters.

```
digest = SHA-256(UTF-8 bytes of the canonical envelope)
```

The digest is lowercase hex only. Uppercase hex is the same value as a number, but it is not the same string, so a digest written in uppercase does not match this spec. A verifier compares strings exactly.

## 5. Verification procedure

A third party with the record and this spec follows these steps:

1. Build the canonical envelope from the record, using the field order and formats in section 3.
2. Compute SHA-256 over the exact canonical bytes.
3. Compare the result, as 64 lowercase hex characters, with the digest in the anchored message.
4. If they match exactly, the envelope is the one that was anchored. If they differ by even one character, the envelope is not the one that was anchored, or it was built with different rules.

Shell, using the live anchor from section 7:

```
printf 'record_id=EN-2026-0001;event=document.captured;file=engagement-letter.pdf;captured_at=2026-10-15T21:42:18Z' | sha256sum
```

Note: `printf` with the string in single quotes, piped to `sha256sum`, adds no trailing newline. Do not use `echo`, which adds a newline on most systems and produces a different digest.

Browser: encode the envelope string as UTF-8 with `TextEncoder`, hash it with `crypto.subtle.digest('SHA-256', bytes)`, and convert the result to lowercase hex. This is the same procedure as the verifier on `/verify/`, which uses Web Crypto in the browser and does not send the input to a server.

## 6. The HCS message format

When a digest is anchored on Hedera Consensus Service, the HCS message contains four items:

1. `spec`: the spec version, as defined in section 7 of this document (for this version, `1.1`).
2. `digest`: the SHA-256 digest from section 4, as 64 lowercase hex characters.
3. `envelope`: the full canonical envelope string from section 3.
4. `domain`: the product the record belongs to, `enoch.goodcode.ca`.

Reason for including the envelope: a verifier who has only the digest cannot recompute it without the envelope, and a digest alone does not say what was anchored. Putting the envelope in the message makes verification self-contained: anyone who reads the message can rebuild the bytes, hash them, and check the result, using only the message and this spec. The digest binds the envelope, so an envelope that was changed after anchoring will not match the digest.

Reason for including the domain: the ledger record names the product the record belongs to. The domain is not part of the hashed envelope, so it does not change the digest, and a verifier ignores it when recomputing the hash.

Note on privacy: the envelope is published on a public ledger as part of the message, so the file name and the capture time in it become public. The live anchor's file name is not sensitive, but a pilot file name could be. Whether file names may appear on a public ledger must be settled in the pilot agreement before the first pilot anchor with real client data, and is listed as open question 3 in section 9. If a pilot cannot publish file names, the message format must change before that pilot anchors anything, and that change requires a new spec version.

What is NOT in the message: no Hedera account ID, no key, no secret, and no record content. Only the digest and the envelope are anchored. The record content itself stays with the record holder.

Live values, from the first anchor created Nov 27, 2026:

- Hedera topic ID: 0.0.10969062
- Message sequence number: 1
- Consensus timestamp: 1795762310.008500013
- Mirror node address: mainnet-public.mirrornode.hedera.com
- HashScan record URL: https://hashscan.io/mainnet/topic/0.0.10969062

## 7. Versioning

This document is version 1.1. The version is recorded in the HCS message as the `spec` field, not inside the hashed envelope. That is deliberate: putting the version inside the envelope would change the digest whenever the spec version changes, even if the record did not change, and it would make old digests unverifiable under the new text. Recording the version alongside the digest keeps old anchors verifiable under the version that was current when they were created.

Version history: 1.0, drafted Nov 26, 2026 and approved the same day. 1.1, approved Nov 26, 2026, adds the `domain` item to the HCS message in section 6. The envelope, the serialization, the encoding, and the hash function are unchanged from 1.0, so digests computed under 1.0 still verify exactly under 1.1.

Rules:

- Any change to the envelope format, the field list, the field order, the serialization, the encoding, or the hash function is a major version change (for example, 1.0 to 2.0). Anchors made under the old version stay verifiable under that version, and a verifier must use the version recorded in the message, not the latest version.
- A clarification that does not change any byte produced by the spec is a minor version change (for example, 1.0 to 1.1). Minor changes do not affect verification.
- A new record type, a new event name, or a new field is a major version change, and must be listed as an addition to this spec, not as a silent extension.
- The version number in the message must match a published version of this spec. A message that names a version with no published spec is not verifiable.

## 8. Worked example, verified

Canonical envelope:

```
record_id=EN-2026-0001;event=document.captured;file=engagement-letter.pdf;captured_at=2026-10-15T21:42:18Z
```

SHA-256 digest:

```
01ae732d5bf4476f8159d2a02e23c58a6f33044d0dae2d0bd8a605c057187284
```

This digest was recomputed from the envelope above with `sha256sum` while writing this spec, and it matches the digest shown on the Enoch home page, the simplify page, and the `/verify/` page exactly. The recomputation used the shell command in section 5, with no trailing newline.

The exact HCS message approved Nov 26, 2026 for the first anchor, with the domain item from section 6:

```
{"spec":"1.1","digest":"01ae732d5bf4476f8159d2a02e23c58a6f33044d0dae2d0bd8a605c057187284","envelope":"record_id=EN-2026-0001;event=document.captured;file=engagement-letter.pdf;captured_at=2026-10-15T21:42:18Z","domain":"enoch.goodcode.ca"}
```

This example is the live anchor. It was submitted Nov 27, 2026 to topic 0.0.10969062, message sequence 1, consensus timestamp 1795762310.008500013, transaction 0.0.8077235-1795762296-025153509, and is readable on the Hedera mirror node mainnet-public.mirrornode.hedera.com and at https://hashscan.io/mainnet/topic/0.0.10969062.

## 9. Open questions

These are decisions this spec cannot make from the live anchor alone. Each one must be answered before the first pilot anchor with real client data, or before the pilot it affects starts, and the answer must be recorded as a new version of this spec or in the pilot agreement, not assumed.

Note: the first anchor, created Nov 27, 2026, is the operator's own sample envelope, not pilot data with real client records. Questions 3 and 5 are not blocking for that sample anchor and remain open for the first pilot anchor with real client data.

1. **Event names beyond document.captured.** Only `document.captured` is defined here. Which other events exist, for example a verification event, a contestation event, or an update event, and what are their exact names and meanings? The site mentions verification events and a contestation marker, but no event names for them are defined anywhere.
2. **File content hash.** The `file` field carries a name only. Should it also carry a hash of the file contents, so that a changed file is detectable even if its name and capture time are unchanged? As written, this spec proves the envelope has not changed, not that the file contents have not changed. If a content hash is added, its format and its place in the envelope must be defined before the first anchor.
3. **File names on a public ledger.** The envelope, including the file name, is published in the HCS message. Is that acceptable for pilot data, and for the record types a regulated pilot would anchor? If not, the message format in section 6 must change before that pilot anchors anything.
4. **record_id assignment.** Who assigns the sequence number, and is it unique per year, per pilot, or per record set? What happens if two records claim the same record_id? This spec defines the format only, not the assignment rule.
5. **Mirror node retention.** Which mirror node will retain the message, and for how long? Verification stops working if the message expires from the node that serves it. This is step 6 in `enoch-real-anchor-steps.md`, and it is still open.
6. **Contestation.** The site mentions a contestation marker. How is a contested record represented in this spec, as a new event, as a new envelope, or as a separate message, and does a contestation change the digest of the original anchor? No answer is given here, because no contestation format exists yet.

## 10. What this spec does not claim

This spec does not claim that Enoch is certified, audited, accepted by a court, or endorsed by a regulator. It does not claim that a digest proves a record is true or complete. It claims only what section 1 states: that the canonical bytes defined here produce the digest that was anchored, and that anyone with the record and this spec can check that.
