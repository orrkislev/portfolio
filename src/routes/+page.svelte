<script>
	import Section from '$lib/Home/Section.svelte';
	import { sections, selectedSection } from '$lib/SectionData.svelte';
	import ProjectPageTop from '$lib/Home/ProjectPageTop.svelte';
	import Overlay from '$lib/components/Overlay.svelte';
	
	$effect(() => {
		window.addEventListener('hashchange', () => {
			selectedSection.section = sections.find((section) => section.id === window.location.hash.slice(1));
		});
	});
</script>

<div class="h-screen overflow-y-hidden relative bg-neutral-100">
	<div class="fixed top-0 left-0 text-5xl font-bold flex flex-col z-1 pointer-events-none">
		<p>Hi, I am Orr Kislev.</p>
		<p class="text-5xl font-light">I can design and code.</p>
	</div>
	<div class="flex gap-4 h-screen transition-all duration-400 w-full overflow-x-auto z-0">
		<div class="min-w-96 flex-1"></div>
		{#each sections as section, index}
			<Section {section} number={index + 1} />
		{/each}
	</div>

	<ProjectPageTop />
	<Overlay />
</div>