# Security Specification — Atlas & Medina

## 1. Data Invariants
1. **Default Deny**: All Firestore collections not explicitly matched (`users/{userId}`, `bookings/{bookingId}`) are denied read and write access.
2. **PII Isolation**: User profiles (`/users/{userId}`) and bookings (`/bookings/{bookingId}`) contain PII (`email`, `travelerEmail`, `travelerPhone`) and are strictly readable only by the owning verified user (`request.auth.uid == userId` / `resource.data.userId == request.auth.uid`). Listing `/users` is strictly forbidden.
3. **Verified Identity & Anti-Spoofing**: All reads and writes require `request.auth != null && request.auth.token.email_verified == true`. Incoming `uid` / `userId` must match `request.auth.uid` on create and remain immutable on update.
4. **Terminal State Locking**: Once a booking reaches `status == 'cancelled'`, no further updates are permitted.
5. **Action-Based Updates & Strict Keys**: Creates must match exact required and allowed field sets; updates must specify exact `affectedKeys().hasOnly(...)` per action (`CancelBooking` vs `UpdateNotes`).
6. **Temporal Integrity & Path Hardening**: All document IDs are validated with `isValidId()`, and `createdAt` / `updatedAt` must match `request.time`.

## 2. The Dirty Dozen Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Unauthenticated Booking Create**: `request.auth == null` creating `/bookings/bk_1`.
2. **Unverified Email Create**: `request.auth.token.email_verified == false` creating `/bookings/bk_2`.
3. **Identity Spoofing on Create**: User `alice` creating a booking with `userId: "bob"`.
4. **Shadow Field Injection**: Booking create including an extra ghost field `isPaid: true` or `role: "admin"`.
5. **Initial Status Bypass**: Creating a booking directly with `status: "cancelled"` instead of `"confirmed"`.
6. **Client Timestamp Forgery**: Creating a booking with a backdated `createdAt` not equal to `request.time`.
7. **ID Poisoning**: Creating `/bookings/../../bad$id` or a 500-character document ID.
8. **Cross-User Booking Read / List**: User `alice` attempting `get` on Bob's booking or `list` on `/bookings` without `where('userId', '==', 'alice')`.
9. **Unauthorized Price Manipulation on Update**: Owner updating `totalPriceUsd` or `tourId` after creation.
10. **Terminal State Resurrection**: Owner updating a booking whose existing `status` is `'cancelled'` back to `'confirmed'`.
11. **Array Poisoning in Addons**: Passing an arbitrary unknown string `'free_hotel'` or >4 items in `addons`.
12. **Blanket User Enumeration**: Attempting `list` on `/users` or `get` on `/users/bob` as `alice`.
13. **WhatsApp Inquiry Snooping**: Any non-admin visitor or signed-in customer attempting `get` or `list` on `/whatsapp_inquiries`.
14. **Inquiry Commission Spoofing**: Creating an inquiry with `status: 'confirmed'` or `commissionEur: 200` on create, or updating `estimatedEur` / `inquiryRef` as admin.

