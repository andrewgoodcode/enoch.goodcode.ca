# Creating the first real Enoch anchor

Status: NOT DONE. No real Hedera anchor exists yet. The receipts on the home
and simplify pages are labelled illustrative, and the fictional topic number
from the old example has been removed. Do not claim a real anchor exists until every
step below is complete and the receipt links to a live HashScan record.

## Steps

1. Create a Hedera mainnet account with enough HBAR for HCS fees (a fraction
   of a cent per message at current network rates). Keep the account ID and
   keys with the company, not in this repo.
2. Create a Hedera Consensus Service (HCS) topic for Enoch anchoring. Record
   the real topic ID (format 0.0.NNNNNNN). Do not reuse the removed example
   number.
3. Build the canonical record envelope for the first real record, using the
   same fields as the site example: record_id, event, file, captured_at.
   Canonicalization must be byte-exact and repeatable. The canonicalization
   specification document does not exist yet; write it first, and link it
   from the verify page.
4. Compute the SHA-256 digest of the envelope. Confirm it with the shell
   command on the /verify/ page, and with the browser verifier.
5. Submit the digest as an HCS message to the real topic. Record the message
   sequence number and the consensus timestamp returned by the network.
6. Choose the mirror node that will retain the message, and record its
   address. The mirror node must retain the message indefinitely, or
   verification will stop working when the message expires from the node.
7. Check the message on the mirror node API and on HashScan. The HashScan
   URL must resolve to a real record page, not a 404.
8. Update the receipts on the home and simplify pages: replace the
   illustrative notice with the real topic, sequence, and consensus
   timestamp, and link the receipt to the live HashScan record.
9. Update /verify/: fill in the topic, sequence, consensus timestamp, and
   mirror node in the evidence export sample, and remove the "no live anchor
   exists yet" notice.
10. Update the privacy policy draft and the site FAQ if they describe the
    receipt as an example, so they match the live receipt.

## What not to do

- Do not invent a topic ID, sequence number, timestamp, or mirror node.
- Do not put Hedera account keys, or any secret, in this repo.
- Do not link to HashScan until the record resolves there.
