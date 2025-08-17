<script>
	import { selectedSection } from '$lib/SectionData.svelte';

	let { section } = $props();
	const border = Math.random() < 0.5 ? 'flex-col' : 'flex-col-reverse';

	const pxClasses = [
		'', // i = 0
		'group-hover:px-4', // i = 1
		'group-hover:px-8', // i = 2
		'group-hover:px-12', // i = 3
		'group-hover:px-16' // i = 4
	];

    const onclick = () => {
        selectedSection.section = section;
        history.pushState(null, '', `#${section.id}`);
    }
</script>

<div class="mt-0 group-hover:-mt-4 transition-all duration-400 delay-400 flex w-full">
    <div class="flex min-w-px text-3xl font-bold transition-all duration-400 group-hover:min-w-full {border} px-2">
        <div class="flex cursor-pointer flex-col px-0 transition-all duration-400 group-hover:px-8 sectionTitle"
            onclick={onclick} >
            {#each section.title.split(' ') as word, i}
                <div class="{i > 0 ? '-mt-2 ' + pxClasses[i] : ''} transition-all duration-400">{word}</div>
            {/each}
        </div>
        <div>
            <div class="mt-0 h-[2px] w-full bg-neutral-900 transition-all delay-400 duration-300 group-hover:-mt-[2px] group-hover:h-[4px]"></div>
            <div class="h-0 overflow-hidden text-sm font-normal transition-all delay-400 duration-400 group-hover:h-4">
                <div class="">{section.tag}</div>
            </div>
        </div>
    </div>
</div>