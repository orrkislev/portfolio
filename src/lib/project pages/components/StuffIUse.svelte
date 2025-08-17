<script>
	import Icon from '@iconify/svelte';
	import StuffIUseIcon from './StuffIUseIcon.svelte';
	const { stuff } = $props();
</script>

<div class="flex items-center gap-2">
	<div class="">Used:</div>
	{#each stuff as item}
		<StuffIUseIcon {item} />
	{/each}
</div>
