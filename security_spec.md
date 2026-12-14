# Security Specification & Hardening Audit

## 1. Data Invariants
1. **Owner Sovereignty on Portfolio Content (`/projects/{projectId}`)**: Only Musa Mdaka (`musamdpu@gmail.com` with `email_verified == true`) can create, update, or delete portfolio project records. Unauthenticated visitors can only read (`get` / `list`) documents where `published == true`.
2. **PII Isolation & Sender Ownership (`/inquiries/{inquiryId}`)**: Inquiries contain PII (`senderEmail`, `senderName`, `message`). Only the verified sender (`senderUid == request.auth.uid`) or the verified portfolio owner (`isAdmin()`) may `get` or `list` inquiry records.
3. **Immutable Ownership & Temporal Integrity**: `senderUid` and `createdAt` are immutable after creation; `createdAt` on create and `updatedAt` on create/update must equal `request.time`.
4. **Anti-Shadow-Field & Size Bounds**: Every collection enforces exact `keys().hasAll(...) && keys().hasOnly(...)` on create, `affectedKeys().hasOnly(...)` on update, string `.size()` limits, bounded arrays (`stack.size() <= 8`), and `isValidId()` on document IDs.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unverified Admin Email Spoof**: Auth email `musamdpu@gmail.com` with `email_verified: false` attempts to create `/projects/hack`. Expected: `PERMISSION_DENIED`.
2. **Shadow Field Injection on Inquiry**: Signed-in user submits inquiry with extra key `isAdminApproved: true`. Expected: `PERMISSION_DENIED`.
3. **Identity Spoofing on Inquiry**: User A (`uidA`) creates `/inquiries/inq1` with `senderUid: "uidB"`. Expected: `PERMISSION_DENIED`.
4. **Pre-Approved Status Shortcut**: Sender creates `/inquiries/inq1` with `status: "replied"` instead of `"new"`. Expected: `PERMISSION_DENIED`.
5. **Non-Owner PII Read**: User B attempts `get` or `list` on User A's inquiry. Expected: `PERMISSION_DENIED`.
6. **Blanket Query Scraping**: User B queries `/inquiries` without `where('senderUid', '==', uidB)`. Expected: `PERMISSION_DENIED`.
7. **Timestamp Forgery**: Sender submits `createdAt` set to a past client timestamp instead of `serverTimestamp()`. Expected: `PERMISSION_DENIED`.
8. **ID Poisoning**: Attacker attempts create with `projectId` containing 1,500 chars or invalid slashes/symbols. Expected: `PERMISSION_DENIED`.
9. **Array Resource Exhaustion**: Attacker creates project with `stack` containing 50 items or non-string element. Expected: `PERMISSION_DENIED`.
10. **Non-Admin Project Tampering**: Signed-in regular user updates `/projects/smart-municipality`. Expected: `PERMISSION_DENIED`.
11. **Sender Admin Note Injection**: Sender creates inquiry with non-empty `adminNote`. Expected: `PERMISSION_DENIED`.
12. **Draft Project Leak**: Public visitor queries `/projects` for `published == false` documents. Expected: `PERMISSION_DENIED`.
