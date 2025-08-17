<script>
	import { selectedSection } from '$lib/SectionData.svelte';
    const onclick = () => {
        selectedSection.section = null;
        history.pushState(null, '', '/');
    }
</script>

<div class="h-screen flex flex-col {selectedSection.section ? '-translate-y-full' : ''} transition-all duration-400 z-100">
    <div class="w-full h-24 dots cursor-pointer hover:h-32 transition-all duration-400" onclick={onclick}></div>
    <div class="w-full h-full bg-neutral-900 text-neutral-100 overflow-y-auto pb-16">
        {#if selectedSection.section}
            <svelte:component this={selectedSection.section.component} />
        {/if}
    </div>
</div>