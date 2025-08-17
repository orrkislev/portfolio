<script>
	import { Crosshair, Workflow } from '@lucide/svelte';
	import StuffIUse from './components/StuffIUse.svelte';
	import LargeImagesLink from './components/LargeImagesLink.svelte';
	import ProjectTitle from './components/ProjectTitle.svelte';

	const stuff = [
		{
			icon: 'simple-icons:figma',
			name: 'Figma',
			text: ['Designing stuff']
		},
		{
			icon: 'simple-icons:nextdotjs',
			name: 'Next.js',
			text: ['App router', 'Server components', 'SSR, SSG and ISR', 'API routes']
		},
		{
			icon: 'simple-icons:tailwindcss',
			name: 'Tailwind CSS',
			text: ['Making stuff look good']
		},
		{
			icon: 'simple-icons:vercel',
			name: 'Vercel',
			text: ['Deployed to Vercel', 'AI SDK']
		},
		{
			icon: 'simple-icons:githubcopilot',
			name: 'GitHub Copilot',
			text: ['superpowered coding']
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
			icon: 'simple-icons:framer',
			name: 'Framer Motion',
			text: ['delightful animations', 'fancy transitions']
		}
	];
</script>

<div class="flex flex-col gap-16 px-4">
	<ProjectTitle title="Creative Coding Platform" />

	<div class="flex justify-between gap-4">
		<div class="flex flex-1 flex-col gap-8">
			<div class="text-2xl">
				An interactive website where users can explore algorithms hands-on — adjusting parameters,
				watching outcomes shift, and studying the code behind it. I built it to make creative coding
				approachable and fun.
			</div>

			<div class="flex items-center gap-2">
				<Crosshair class="h-6 w-6" /> To turn abstract algorithms into playful, explorable experiences.
			</div>
			<div class="flex items-center gap-2">
				<Workflow class="h-6 w-6" /> I built modular showcases for each algorithm, mixing tutorials, interactive demos, and experiments. Inspired by coding sketchbooks and playgrounds, I wanted it to feel both educational and playful.
			</div>

			<StuffIUse {stuff} />

			<div class="flex gap-4">
				<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4">
					<div class="text-2xl font-bold">Concept</div>
					<div class="text-sm">
						The project started as an attempt to build a sustainable platform for creative coding — a place where learners could not just read about algorithms but actually play with them.					</div>
				</div>
				<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4">
					<div class="text-2xl font-bold">Design & Development</div>
					<div class="text-sm">
						Each experiment is presented with sliders, inputs, and visual variations, encouraging tinkering. The interface was designed to be lightweight and fun, removing the “intimidation” of code.
					</div>
				</div>
				<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4">
					<div class="text-2xl font-bold">Interaction</div>
					<div class="text-sm">Users can adjust parameters, remix code, and see live outcomes. It’s equal parts playground and study tool.</div>
				</div>
				<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4">
					<div class="text-2xl font-bold">Reflection</div>
					<div class="text-sm">Although the monetization didn’t work out, the platform has become a free resource for learners and creators — and a personal archive of experiments I still revisit.</div>
				</div>
			</div>
		</div>

		<LargeImagesLink url="https://orrkislev.work" directory="creative" numImages={6} />
	</div>
</div>
