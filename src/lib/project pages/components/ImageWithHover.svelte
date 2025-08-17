<script>
    const { url, label, platform, image } = $props();
    let pos = $state(null);

    const onmousemove = (e) => {
        pos = {
            x: e.offsetX + e.target.offsetLeft,
            y: e.offsetY + e.target.offsetTop
        }
    }
    const onmouseleave = () => {
        pos = null;
    }
</script>

<a href={url} target="_blank" class="bg-cover bg-center aspect-square" style="background-image: url({image})" {onmousemove} {onmouseleave}>
    {#if pos}
        <div class="absolute p-2 bg-white text-black"
            style="left: {pos.x + 10}px; top: {pos.y + 10}px;">
            {label}
        </div>
    {/if}
</a>