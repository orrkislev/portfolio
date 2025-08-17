<script>
    import Icon from "@iconify/svelte";
    const { item } = $props();
    let top = $state(null);
    let left = $state(null);

    const onmouseenter = (e) => {
        top = e.clientY;
        left = e.clientX;
    }

    const onmouseleave = () => {
        top = null;
        left = null;
    }

    const onmousemove = (e) => {
        top = e.clientY;
        left = e.clientX ;
    }
</script>

<div class="p-1 bg-neutral-100 text-neutral-900 hover:text-neutral-100 hover:bg-neutral-900" {onmouseenter} {onmouseleave} {onmousemove} role="tooltip">
    <Icon icon={item.icon} class="w-6 h-6" />
    {#if top && left}
        <div class="fixed flex flex-col gap-2 bg-neutral-100 text-neutral-900 p-1 pointer-events-none font-mono" style="top:{top}px; left:{left}px;">
            <div class="text-sm underline">{item.name}</div>
            {#each item.text as text}
                <div class="text-sm">- {text}</div>
            {/each}
        </div>
    {/if}
</div>