<template>
  <div class="demo-watermark" aria-hidden="true">
    <div>演示专用 · 未经授权禁止商用</div>
    <div>八戒软件 · 15165038280</div>
  </div>
</template>

<style scoped>
.demo-watermark {
  position: fixed;
  right: max(24px, env(safe-area-inset-right));
  bottom: max(24px, env(safe-area-inset-bottom));
  z-index: 2147483647;
  pointer-events: none;
  user-select: none;
  color: rgb(255 255 255 / 65%);
  text-shadow: 0 1px 4px rgb(0 0 0 / 65%);
  text-align: right;
  font-family: "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: clamp(16px, 1.6vw, 22px);
  line-height: 1.8;
  font-weight: 600;
}
</style>
