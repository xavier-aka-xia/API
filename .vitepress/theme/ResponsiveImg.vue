<script setup>
import { computed } from "vue";
import { withBase } from "vitepress";

const props = defineProps({
  src: String,
  srcset: String,
  sizes: String,
  alt: String,
  title: String,
});

const resolvedSrcset = computed(() => {
  if (!props.srcset) return "";
  return props.srcset
    .split(",")
    .map((item) => {
      const [url, ...rest] = item.trim().split(/\s+/);
      return [withBase(url), ...rest].join(" ");
    })
    .join(", ");
});
</script>

<template>
  <img
    :src="withBase(src)"
    :srcset="resolvedSrcset"
    :sizes="sizes"
    :alt="alt"
    :title="title"
    loading="lazy"
    decoding="async"
  />
</template>