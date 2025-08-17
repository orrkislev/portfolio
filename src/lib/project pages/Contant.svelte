<script>
	import { Crosshair, Workflow } from '@lucide/svelte';
	import StuffIUse from './components/StuffIUse.svelte';
	import LargeImagesLink from './components/LargeImagesLink.svelte';
	import ProjectTitle from './components/ProjectTitle.svelte';
</script>

<div class="flex flex-col gap-16 px-4">
	<ProjectTitle title="Contant" />

	<div class="flex justify-between gap-4">
		<div class="flex flex-1 flex-col gap-8">
			<div class="text-2xl">
				I’d love to hear from you — whether it’s about collaboration, commissions, or just trading strange ideas.
			</div>

			<div class="flex items-center gap-2">
				<Crosshair class="h-6 w-6" /> The best projects often start with a conversation.
			</div>

			<div class="flex items-center gap-2">
				<Workflow class="h-6 w-6" /> InteractionDrop me a line and let’s see what unexpected thing we might create together.
			</div>
		</div>
	</div>
</div>
