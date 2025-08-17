<script>
	import { Crosshair } from '@lucide/svelte';
	import StuffIUse from './components/StuffIUse.svelte';
	import LargeImagesLink from './components/LargeImagesLink.svelte';
	import ProjectTitle from './components/ProjectTitle.svelte';
	
	const stuff = [
        {
            icon: 'simple-icons:figma',
            name: 'Figma',
            text: ['Designing stuff']
        },{
			icon: 'simple-icons:nextdotjs',
			name: 'Next.js',
			text: ['App router', 'Server components', 'SSR, SSG and ISR', 'API routes']
		},{
            icon: 'simple-icons:tailwindcss',
            name: 'Tailwind CSS',
            text: ['Making stuff look good']
        },{
			icon: 'simple-icons:vercel',
			name: 'Vercel',
			text: ['Deployed to Vercel', 'AI SDK']
		},
		{
			icon: 'simple-icons:googlegemini',
			name: 'Google Gemini',
			text: ['Gemini API']
		},
		{
			icon: 'simple-icons:githubcopilot',
			name: 'GitHub Copilot',
			text: ['superpowered coding']
		},
	];
</script>

<div class="flex flex-col gap-16 px-4">
	<ProjectTitle title="The Serendipity Engine" />

	<div class="flex justify-between gap-4">
		<div class="flex flex-1 flex-col gap-8">
			<div class="text-2xl">
				A collection of small experimental apps designed to nudge people into unexpected ideas. The engine takes your inputs — feelings, topics, vibes — and turns them into playful pathways, surprising connections, and sparks for self-directed learning.
			</div>

			<div class="flex items-center gap-2">
				<Crosshair class="h-6 w-6" /> Give learners surprising, delightful starting points for exploration
				and self-driven study.
			</div>

			<StuffIUse {stuff} />

			<div class="flex gap-4">
				<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4">
					<div class="text-2xl font-bold">Interdisciplinary</div>
					<div class="text-sm">
						Fuse any two subjects into a brand-new field of study, complete with a name,
						description, fun fact, and beginner projects.
					</div>
				</div>
				<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4">
					<div class="text-2xl font-bold">Vibe</div>
					<div class="text-sm">
						Pick how you want to feel — “calm,” “energized,” “inspired” — and get three AI-crafted
						learning paths that blend study, activities, and real-world experiences.
					</div>
				</div>
				<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4">
					<div class="text-2xl font-bold">Explain</div>
					<div class="text-sm">
						A playful collection of AI-powered tools that help self-directed learners explore ideas,
						spark projects, and make unexpected connections.
					</div>
				</div>
				<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4">
					<div class="text-2xl font-bold">Deck</div>
					<div class="text-sm">
						A playful collection of AI-powered tools that help self-directed learners explore ideas,
						spark projects, and make unexpected connections.
					</div>
				</div>
			</div>
		</div>

		<LargeImagesLink url="https://serendipity-engine.vercel.app" directory="serendipity" numImages={8}/>
	</div>
</div>
