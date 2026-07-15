# البنية التقنية (Architecture)

## الستاك المستخدم في هذا الـ scaffold

| الطبقة | التقنية | ملاحظات |
|---|---|---|
| Frontend | Next.js 14 (App Router) + TypeScript + Tailwind | جاهز، شغال |
| Backend | غير مبني بعد | مقترح: NestJS منفصل، أو Next.js API Routes/Server Actions لو الفريق صغير (أبسط للبداية) |
| Database | غير مبني بعد | PostgreSQL — راجع DATABASE_SCHEMA.md |
| Auth | غير مبني بعد | Clerk (أسرع للـ MVP) أو Auth.js (مجاني بالكامل) |
| Storage | غير مبني بعد | Supabase Storage أو Cloudinary لملفات الفيديو والصور |
| Payments | غير مبني بعد | ابدأ يدوي (تحويل بنكي/Instapay) قبل Stripe/PayPal |
| Hosting | غير مبني بعد | Vercel للـ frontend (مجاني في البداية) |

## توصية مهمة لفريق صغير/مؤسس واحد

بدل NestJS منفصل (backend مستقل)، استخدم **Next.js API Routes أو Server Actions** في نفس
المشروع. ده بيقلل التعقيد ومشروع واحد بس تديره، وكافي جدًا لحجم مشاريع 10-50 في الشهر. تفكر في
فصل backend مستقل لما يبقى فيه فريق باك اند مخصص وحجم طلبات أكبر بكتير.

## متغيرات البيئة المتوقعة (`.env.local`)

```
DATABASE_URL=
NEXT_PUBLIC_APP_URL=
AUTH_SECRET=
# لاحقًا:
STRIPE_SECRET_KEY=
CLOUDINARY_URL=
```
