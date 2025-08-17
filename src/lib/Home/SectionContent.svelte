<script>
    let { section, position } = $props();
    const justify = position === 'top' ? 'end' : 'start';
</script>

<div class="flex gap-2 w-[70%] flex flex-col justify-{justify}">
    <div class="opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:delay-400 text-xs transition-discrete text-justify">
        {section.content}
    </div>
</div>
<div class="flex flex-col justify-{justify}">
    <div class="w-px h-0 group-hover:h-full transition-all duration-300 group-hover:duration-3000 group-hover:delay-400 bg-neutral-400"></div>
</div>