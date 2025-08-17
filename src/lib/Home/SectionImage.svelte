<script>
    let { number, section, isHovered } = $props();
    const justify = Math.random() < 0.5 ? 'justify-end' : 'justify-start';
    const items = Math.random() < 0.5 ? 'items-end' : 'items-start';
    const margin = justify === 'justify-start' ? '-mt-[22px]' : '-mb-[15px]';

</script>

<style>
    .bg-image {
        background-image: url('https://i.pinimg.com/736x/54/ab/19/54ab19582ea4351624b75a2d3eb52a84.jpg');
        background-size:cover;
        background-position: center;
    }
</style>


<div class="flex flex-col gap-4 w-full h-full {justify} {items} relative overflow-hidden">
    <div class="rotate-10 scale-130 absolute inset-0 bg-image grayscale-100 group-hover:grayscale-0 contrast-30 group-hover:contrast-100 transition-all duration-400"
        style="{section.image && `background-image: url(${section.image})`}"
    ></div>
    <div class="text-9xl font-neutral-900 z-1 {margin}">
        {number}
    </div>
</div>
