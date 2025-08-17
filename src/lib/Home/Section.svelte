<script>
	import SectionContent from './SectionContent.svelte';
	import SectionImage from './SectionImage.svelte';
	import SectionTitle from './SectionTitle.svelte';

	let { section, number } = $props();
    let isHovered = $state(false);

	let titleHeight = Math.random() * 60 + 20;
	if (number == 1) titleHeight = Math.random() * 29 + 20;

	const onmouseenter = (e) => {
        isHovered = true;

        const bounds = e.target.getBoundingClientRect();
        const right = bounds.right;
        const left = bounds.left;
        const windowLeft = window.innerWidth * .1;
        const windowRight = window.innerWidth * .9;
        if (right < windowRight && left > windowLeft) return;

        const ammountToScroll = right > windowRight ? right - windowRight : left - windowLeft;
		const parent = e.target.parentElement;
        parent.scrollBy({
            left: ammountToScroll,
            behavior: 'smooth'
        });
    };

    const onmouseleave = (e) => isHovered = false;
</script>

<div class="relative z-0 group flex w-full min-w-96 flex-1 flex-col gap-2 hover:bg-neutral-200 transition-all duration-200" {onmouseenter} {onmouseleave} role="button" tabindex={number}>
	<div style="height: {titleHeight}%;" class="flex gap-2 p-2">
		{#if titleHeight < 50}
			<SectionContent {section} position="top" />
		{:else}
			<SectionImage {number} {section} {isHovered} />
		{/if}
	</div>

	<div class="flex w-full">
		<SectionTitle {section} />
	</div>

	<div class="flex flex-1 gap-2 p-2">
		{#if titleHeight < 50}
			<SectionImage {number} {section} {isHovered} />
		{:else}
			<SectionContent {section} position="bottom" />
		{/if}
	</div>
</div>

<style>
	.bg-image {
		background-image: url('https://i.pinimg.com/736x/54/ab/19/54ab19582ea4351624b75a2d3eb52a84.jpg');
		background-size: cover;
		background-position: center;
		filter: grayscale(100%) contrast(0.3) brightness(1.5);
	}
</style>
