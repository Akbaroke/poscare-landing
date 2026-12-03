<script lang="ts">
  import { ICONS, type IconName } from '$lib/icons';

  let {
    name,
    size = 20,
    class: cls = '',
  }: { name: IconName; size?: number; class?: string } = $props();
</script>

<svg
  class="ic {cls}"
  viewBox="0 0 256 256"
  width={size}
  height={size}
  fill="currentColor"
  aria-hidden="true">{@html ICONS[name]}</svg
>

<style>
  .ic {
    flex: none;
  }
</style>
