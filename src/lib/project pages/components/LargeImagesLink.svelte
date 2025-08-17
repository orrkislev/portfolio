<script>
	import { SquareArrowOutUpRight } from '@lucide/svelte';

	let { url, directory, numImages } = $props();

    let currentImage = $state(1);
    let hoveredImage = $state(null);

    $effect(() => {
        setTimeout(()=>{
            currentImage = Math.floor(Math.random() * numImages) + 1;
        }, 4000);
    });


</script>


<a href={url} target="_blank"
    class="flex-1 flex cursor-pointer border-2 border-neutral-100 group relative shadow-[0_0_30px_rgba(255,255,255,0.5)]"
    style="background-image: url('./{directory}/{hoveredImage || currentImage}.png'); background-size: cover; background-position: center;"
>
    {#each Array(numImages) as _, i}
        <div class="h-full" 
            style="width: {100 / numImages}%;"
            onmouseenter={() => hoveredImage = i}
            role="tooltip"
        ></div>
    {/each}

    <div class="absolute top-0 right-0 left-0 bottom-0 flex items-center justify-center z-10 pointer-events-none">
        <div class="opacity-0 group-hover:opacity-100 transition-all duration-300 p-2 bg-black flex gap-2 items-center">
            GO THERE NOW <SquareArrowOutUpRight class="h-8 w-8" />
        </div>
    </div>
</a>