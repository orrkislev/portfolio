<script>
	import { Crosshair, Workflow } from '@lucide/svelte';
	import StuffIUse from './components/StuffIUse.svelte';
	import LargeImagesLink from './components/LargeImagesLink.svelte';
	import ProjectTitle from './components/ProjectTitle.svelte';
	
	const stuff = [
        {
			icon: 'simple-icons:mongodb',
			name: 'MongoDB Atlas',
			text: ['Database', 'Authentication',]
		},{
            icon: 'simple-icons:graphql',
            name: 'GraphQL',
            text: ['API', 'Query language']
        },{
			icon: 'simple-icons:amazon',
			name: 'AWS',
			text: ['Deployed to AWS', 'S3', 'CloudFront', 'Route 53']
		},{
			icon: 'simple-icons:firebase',
			name: 'Firebase',
			text: ['Authentication', 'Database', 'Hosting']
		},{
			icon: 'simple-icons:webflow',
			name: 'Webflow',
			text: ['Design', 'Interaction design', 'User Testing']
		},{
			icon: 'simple-icons:github',
			name: 'GitHub',
			text: ['Version control', 'CI/CD']
		},
	];
</script>

<div class="flex flex-col gap-16 px-4 ">
	<ProjectTitle title="The Embodiment Conference Portal" />

	<div class="flex justify-between gap-4">
		<div class="flex flex-1 flex-col gap-8">
			<div class="text-2xl">
				For this massive online conference, I designed an interactive portal that helped thousands of people navigate talks, workshops, and connections. It was part festival map, part knowledge garden, part community heartbeat.
			</div>

			<div class="flex items-center gap-2">
				<Crosshair class="h-6 w-6" /> To make a global digital event feel tangible and human.
			</div>
			<div class="flex items-center gap-2">
				<Workflow class="h-6 w-6" /> I wanted to capture the feeling of walking into a festival — wandering between spaces, stumbling into encounters, and feeling connected.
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

		<LargeImagesLink url="https://theembodimentconference.org/" directory="embodiment" numImages={4}/>
	</div>
</div>
