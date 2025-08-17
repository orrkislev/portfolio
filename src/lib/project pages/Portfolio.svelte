<script>
	import { Crosshair, Workflow } from '@lucide/svelte';
	import StuffIUse from './components/StuffIUse.svelte';
	import LargeImagesLink from './components/LargeImagesLink.svelte';
	import ProjectTitle from './components/ProjectTitle.svelte';

	const stuff = [
		{
			icon: 'simple-icons:svelte',
			name: 'Svelte',
			text: ['Framework', 'Components', 'Routing']
		},
		{
			icon: 'simple-icons:tailwindcss',
			name: 'Tailwind CSS',
			text: ['Making stuff look good', 'Responsive design', 'Animations']
		},
		{
			icon: 'simple-icons:vercel',
			name: 'Vercel',
			text: ['Deployed to Vercel', 'AI SDK']
		},
		{
			icon: 'simple-icons:iconify',
			name: 'Iconify',
			text: ['Icons']
		}
	];
</script>

<div class="flex flex-col gap-16 px-4">
	<ProjectTitle title="Portfolio" />

	<div class="flex justify-between gap-4">
		<div class="flex flex-1 flex-col gap-8">
			<div class="text-2xl">
				I designed this site the way I design projects: with experimentation at the core. It draws
				from brutalist web aesthetics, bold typography, and playful motion. Under the hood, it’s
				hand-built with modern web tools — both a showcase of my work and a reflection of how I like
				to build: simple, expressive, and alive.
			</div>

			<div class="flex items-center gap-2">
				<Crosshair class="h-6 w-6" /> Something I could send to a potential employer.
			</div>

			<div class="flex items-center gap-2">
				<Workflow class="h-6 w-6" /> I wanted the portfolio itself to feel like one of my projects —
				not just a container, but an experiment in design and interaction.
			</div>

			<StuffIUse {stuff} />

			<div class="flex gap-4">
				<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4">
					<div class="text-2xl font-bold">Concept</div>
					<div class="text-sm">The portfolio is part project, part exhibition.</div>
				</div>
				<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4">
					<div class="text-2xl font-bold">Design & Development</div>
					<div class="text-sm">
						Large type, horizontal scrolling, brutalist layouts, and animated details set the tone.
					</div>
				</div>
				<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4">
					<div class="text-2xl font-bold">Interaction</div>
					<div class="text-sm">
						Visitors navigate through bold sections, each unfolding into projects with their own
						stories.
					</div>
				</div>
				<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4">
					<div class="text-2xl font-bold">Reflection</div>
					<div class="text-sm">
						A portfolio isn't static — this one is designed to grow and shift as I do.
					</div>
				</div>
			</div>
		</div>

		<LargeImagesLink url="/" directory="serendipity" numImages={8} />
	</div>
</div>
