<script>
	import { Crosshair, Workflow, X } from '@lucide/svelte';
	import StuffIUse from './components/StuffIUse.svelte';
	import LargeImagesLink from './components/LargeImagesLink.svelte';
	import ProjectTitle from './components/ProjectTitle.svelte';
	import ImageWithHover from './components/ImageWithHover.svelte';
	const stuff = [
		{
			icon: 'simple-icons:githubcopilot',
			name: 'GitHub Copilot',
			text: ['superpowered coding']
		},
		{
			icon: 'simple-icons:javascript',
			name: 'JavaScript',
			text: ['created own tools', 'canvas and webgl', 'interactivity']
		},
		{
			icon: 'simple-icons:p5dotjs',
			name: 'p5.js',
			text: ['extensive knowledge of the library', 'interactivity', 'vectors', '2d canvas & webgl']
		},
		{
			icon: 'simple-icons:threedotjs',
			name: 'Three.js',
			text: ['3d graphics', 'shaders', 'physics', 'particles', 'textures']
		},
		{
			icon: 'simple-icons:svg',
			name: 'SVG',
			text: ['vector graphics', 'animations', 'interactivity']
		},
		{
			icon: 'simple-line-icons:vector',
			name: 'Paper.js',
			text: ['vector graphics', 'animations', 'interactivity']
		},
		{
			icon: 'simple-icons:webgl',
			name: 'WebGL',
			text: ['shaders', 'raytracing', 'particles', 'textures']
		},
		{
			icon: 'simple-icons:webgpu',
			name: 'WebGPU',
			text: ['GPU-accelerated graphics', 'shaders', 'particles', 'textures']
		}
	];

</script>

<div class="flex flex-col gap-16 px-4">
	<ProjectTitle title="Generative Art and NFTs" />

	<div class="text-2xl">
		Artworks that emerge from algorithms, randomness, and rules — a balance between control and chaos. Each piece is a system that produces infinite variations, a reminder that code can be alive and surprising.
	</div>

	<div class="flex items-center gap-2">
		<Workflow class="h-6 w-6" /> My work blends design, mathematics, and chance, drawing inspiration from natural systems, geometry, and improvisation.
	</div>
	
	<div class="flex flex-col gap-4">
		<StuffIUse {stuff} />
		<div class="flex gap-4 flex-wrap">
			<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4 justify-between">
				<div class="text-2xl font-bold">Pobbles</div>
				<ImageWithHover url="https://www.fxhash.xyz/project/pobbles" label="View on FXHash" image="/generative/pobbles.png" />
			</div>
			<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4 justify-between">
				<div class="text-2xl font-bold">Jenim</div>
				<ImageWithHover url="https://www.artblocks.io/collection/jenim-by-orr-kislev-and-alona-rodeh" label="View on ArtBlocks" image="/generative/jenim.png" />
			</div>
			<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4 justify-between">
				<div class="text-2xl font-bold">Morphlings</div>
				<ImageWithHover url="https://www.alba.art/projects/morphling" label="View on Alba" image="/generative/morphling.png" />
			</div>
			<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4 justify-between">
				<div class="text-2xl font-bold">Practical Instruments</div>
				<ImageWithHover url="https://www.fxhash.xyz/project/practical-instruments" label="View on FXHash" image="/generative/instruments.png" />
			</div>

			<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4 justify-between">
				<div class="text-2xl font-bold">All fxhash projects</div>
				<ImageWithHover url="https://www.fxhash.xyz/u/Orr%20Kislev" label="View on FXHash" image="/generative/fxhash.png" />
			</div>
			<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4 justify-between">
				<div class="text-2xl font-bold">Loosh (alter ego)</div>
				<ImageWithHover url="https://www.fxhash.xyz/u/Loosh" label="View on FXHash" image="/generative/loosh.png" />
			</div>

			<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4 justify-between">
				<div class="text-2xl font-bold">Petrography Case</div>
				<ImageWithHover url="https://www.artblocks.io/collection/petrography-case-by-orr-kislev" label="View on ArtBlocks" image="/generative/petrography.png" />
			</div>
		</div>
	</div>
</div>
