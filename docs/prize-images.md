# 本地奖品示例图

2026-12-10 使用内置 image_gen 工具分别生成 5 张无品牌商品摄影图，压缩为 800×800 WebP，存放 public/prizes/。

- image1.webp：一等奖，银色笔记本电脑。
- image2.webp：二等奖，米白色无线耳机。
- image3.webp：三等奖，香槟金色无线音箱。
- image4.webp：超级大奖，石墨色智能手机。
- image5.webp：特别奖，红色金色缎带礼盒；同时用于图片加载失败时回退。

提示词：

笔记本：Create a square premium product photograph for an annual company raffle prize: elegant unbranded silver laptop, screen with abstract amber gradient, open three-quarter view, on a warm ivory studio backdrop with a subtle champagne gold podium, soft realistic shadow, centered object occupying 75% of frame, refined photorealistic commercial lighting. No lettering, no logo, no watermark. Single laptop only.

其余图片采用以下完整模板，分别替换 subject：
Create a square premium photorealistic product photograph for a company annual raffle prize: {subject}. Warm ivory studio backdrop, subtle champagne gold podium, soft realistic shadow, centered object occupying 75% of frame, refined commercial lighting, tasteful and celebratory. No lettering, no logo, no watermark. One product composition only.

- 耳机 subject: premium unbranded ivory wireless over-ear headphones
- 音箱 subject: premium compact unbranded champagne-colored cylindrical wireless speaker
- 手机 subject: premium unbranded graphite smartphone, front and back shown together as a single product presentation, abstract amber wallpaper
- 礼盒 subject: an elegant red gift box with a rich gold satin ribbon and bow

默认图片 URL 使用 Vite BASE_URL，旧版 to2026.xyz 默认图片链接会在显示时映射到本地文件。自定义图片链接保持原值；上传图片缺失或加载失败时显示礼盒图，不修改用户的奖项和中奖记录。

上传的文件存于当前浏览器 IndexedDB，名单和奖项存于当前来源的本地存储。更换浏览器、协议、域名或端口不会自动迁移这些数据；丢失的自定义奖项需要原浏览器导出或重新配置。
