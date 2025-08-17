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
			icon: 'simple-icons:github',
			name: 'GitHub',
			text: ['Version control', 'Collaboration']
		},
		{
			icon: 'simple-icons:firebase',
			name: 'Firebase',
			text: ['Database', 'Authentication', 'Storage']
		},{
			icon:'devicon-plain:zustand',
			name: 'Zustand',
			text: ['State management']
		}
	];
</script>

<div class="flex flex-col gap-16 px-4">
	<ProjectTitle title="Greenhouse" />

	<div class="flex justify-between gap-4">
		<div class="flex flex-1 flex-col gap-8">
			<div class="text-2xl">
				Built for a high school where students design their own paths, this app helps track projects, research, and schedules. It’s both a practical tool and a reflection of a bigger question: how can technology support independent learners?			</div>

			<div class="flex items-center gap-2">
				<Crosshair class="h-6 w-6" /> To provide structure without limiting freedom — supporting students in self-organized learning.
			</div>

			<div class="flex items-center gap-2">
				<Workflow class="h-6 w-6" /> The app combines elements of a project journal, handbook, and schedule, with features shaped by direct feedback from students and mentors.
			</div>

			<StuffIUse {stuff} />

			<div class="flex gap-4">
				<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4">
					<div class="text-2xl font-bold">Concept</div>
					<div class="text-sm">
						Education often leans on rigid systems. Greenhouse flips this — it’s a tool that grows with the student.
					</div>
				</div>
				<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4">
					<div class="text-2xl font-bold">Design & Development</div>
					<div class="text-sm">
						Features include project proposals, research collections, daily check-ins, and mentor tracking — all designed to feel purposeful, not like chores.
					</div>
				</div>
				<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4">
					<div class="text-2xl font-bold">Interaction</div>
					<div class="text-sm">
						Students and mentors use the app to anchor their projects, manage progress, and stay connected.
					</div>
				</div>
				<div class="flex flex-1 flex-col gap-2 border border-neutral-100 p-4">
					<div class="text-2xl font-bold">Reflection</div>
					<div class="text-sm">
						The app is still evolving — but it’s already become a cultural anchor for the school, showing how technology can support autonomy.
					</div>
				</div>
			</div>
		</div>

		<LargeImagesLink url="https://greenhouse-blond.vercel.app" directory="serendipity" numImages={8}/>
	</div>
</div>
