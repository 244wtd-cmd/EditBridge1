# هيكل قاعدة البيانات المقترح (PostgreSQL)

هيكل مبسّط يكفي MVP فقط. جداول التقييمات/الإشعارات/الاشتراكات تُضاف في مرحلة لاحقة.

```
users
- id
- role            (client | editor | admin)
- name
- email
- phone
- language        (ar | en)
- created_at

editor_profiles
- id
- user_id (FK -> users)
- specialties      (array: youtube, motion_graphics, color, subtitles, medical, podcast...)
- price_per_project
- portfolio_url
- delivery_speed_avg
- rating_avg
- status           (pending_review | approved | suspended)

projects
- id
- client_id (FK -> users)
- editor_id (FK -> users, nullable حتى تتم المطابقة)
- service_type
- description
- budget
- deadline
- status           (requested | matched | in_progress | in_review | delivered | completed | disputed)
- created_at

project_files
- id
- project_id (FK -> projects)
- uploaded_by (FK -> users)
- file_url
- type             (source | draft | final)
- created_at

payments
- id
- project_id (FK -> projects)
- amount
- commission_percent
- editor_payout
- status           (pending | paid | released)

reviews
- id
- project_id (FK -> projects)
- rating           (1-5)
- comment
- created_at
```

## ملاحظة عن نظام المطابقة (Matching)

في MVP: المطابقة **يدوية بالكامل** من الأدمن (المؤسس) بناءً على `specialties` و
`delivery_speed_avg` و `rating_avg`. الخوارزمية الآلية (AI matching) تُبنى فقط بعد ما يبقى فيه
بيانات كافية من مشاريع حقيقية سابقة تتدرب عليها — قبل كده أي "ذكاء اصطناعي" هيكون بلا فايدة حقيقية.
