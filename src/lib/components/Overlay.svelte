<svg>
    <filter id="noise">
        <feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="3" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
        <feBlend mode="multiply" in="SourceGraphic"/>
    </filter>
</svg>
<div class="fixed inset-0 z-[1000] pointer-events-none opacity-100" 
style="filter: url(#noise) brightness(1.7) contrast(100); mix-blend-mode: multiply;"></div>
