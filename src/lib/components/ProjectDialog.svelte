<script lang="ts">
	import { fade } from 'svelte/transition';
	import Icon from './Icon.svelte';
	import type { Project } from '#lib/data.ts';

	let dialog = $state<HTMLDialogElement>();
	let project = $state<Project | null>(null);
	let shot = $state(0);
	let thumbs = $state<HTMLElement>();

	const gallery = $derived(
		project ? (project.screenshots ?? [{ image: project.image, title: project.title }]) : []
	);

	export function open(next: Project) {
		project = next;
		shot = 0;
		dialog?.showModal();
		thumbs?.scrollTo({ left: 0 });
	}

	function show(i: number) {
		shot = (i + gallery.length) % gallery.length;
		const thumb = thumbs?.children[shot] as HTMLElement | undefined;
		if (thumb && thumbs) {
			thumbs.scrollTo({
				left: thumb.offsetLeft - (thumbs.clientWidth - thumb.clientWidth) / 2,
				behavior: 'smooth'
			});
		}
	}

	// A fast second click counts as a double-click, which makes browsers select the nearby text.
	function keepSelection(e: MouseEvent) {
		if (e.detail > 1) e.preventDefault();
	}

	function onkeydown(e: KeyboardEvent) {
		if (gallery.length < 2) return;
		if (e.key === 'ArrowRight') show(shot + 1);
		else if (e.key === 'ArrowLeft') show(shot - 1);
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={dialog}
	class="project-dialog"
	aria-labelledby="project-title"
	onclick={(e) => e.target === dialog && dialog?.close()}
	{onkeydown}
>
	{#if project}
		<button
			type="button"
			class="round clay-sm press absolute! top-5 right-5 z-10 md:top-10 md:right-10"
			onclick={() => dialog?.close()}
			aria-label="Close"><Icon name="x" strokeWidth={2.25} /></button
		>

		<div
			class="grid max-h-[92dvh] gap-x-14 gap-y-5 overflow-y-auto overscroll-contain p-6 pb-8 md:p-12 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr]"
		>
			<div class="pr-16 lg:col-start-2">
				<p class="text-[15px] font-bold text-secondary">{project.category}</p>
				<h3 id="project-title" class="subheading mt-1.5">{project.title}</h3>
			</div>

			<!-- svelte-ignore a11y_no_static_element_interactions -->
			<div
				onmousedown={keepSelection}
				class="min-w-0 select-none lg:col-start-1 lg:row-span-2 lg:row-start-1"
			>
				<div
					class="well relative aspect-16/10 overflow-hidden rounded-[22px] md:aspect-video md:rounded-[30px]"
				>
					{#key gallery[shot].image}
						<img
							src={gallery[shot].image}
							alt={gallery[shot].title}
							class="absolute inset-0 size-full object-contain"
							transition:fade={{ duration: 300 }}
						/>
					{/key}
				</div>

				{#if gallery.length > 1}
					<div
						bind:this={thumbs}
						class="relative -mx-1 mt-4 hidden [scrollbar-width:none] gap-4 overflow-x-auto p-1 md:flex"
					>
						{#each gallery as item, i (item.image)}
							<button
								type="button"
								class="w-[calc((100%-4rem)/5)] shrink-0 overflow-hidden rounded-2xl ring-primary transition duration-300 {i ===
								shot
									? 'ring-3'
									: 'opacity-55 hover:opacity-100'}"
								onclick={() => show(i)}
								aria-label="Show {item.title}"
								aria-current={i === shot ? 'true' : undefined}
							>
								<img
									src={item.image}
									alt=""
									loading="lazy"
									decoding="async"
									class="aspect-16/9 w-full object-cover object-left-top"
								/>
							</button>
						{/each}
					</div>

					<div class="mt-5 flex items-center justify-between gap-4 pb-2">
						<p class="text-[15px] leading-snug" aria-live="polite">
							<span class="block font-bold">{gallery[shot].title}</span>
							<span class="text-muted">{shot + 1} of {gallery.length}</span>
						</p>
						<div class="flex gap-4">
							<button
								type="button"
								class="round clay-sm press"
								onclick={() => show(shot - 1)}
								aria-label="Previous screenshot"
								><Icon name="chevron-left" strokeWidth={2.25} /></button
							>
							<button
								type="button"
								class="round press fill-primary"
								onclick={() => show(shot + 1)}
								aria-label="Next screenshot"
								><Icon name="chevron-right" strokeWidth={2.25} /></button
							>
						</div>
					</div>
				{/if}
			</div>

			<div class="lg:col-start-2">
				<p class="text-base leading-[1.7] text-pretty text-muted">{project.description}</p>
				<dl class="mt-6 space-y-4 text-[15px] leading-relaxed">
					<div>
						<dt class="text-muted">Stack</dt>
						<dd class="font-bold">{project.tech.join(', ')}</dd>
					</div>
					<div>
						<dt class="text-muted">Status</dt>
						<dd class="font-bold">{project.status}</dd>
					</div>
				</dl>
				<div class="mt-7 flex flex-wrap gap-4 pb-4">
					{#if project.links.demo}
						<a
							href={project.links.demo}
							target="_blank"
							rel="noopener noreferrer"
							class="btn press fill-primary">Visit live site</a
						>
					{/if}
					{#if project.links.github}
						<a
							href={project.links.github}
							target="_blank"
							rel="noopener noreferrer"
							class="btn press fill-primary">Source code</a
						>
					{/if}
				</div>
			</div>
		</div>
	{/if}
</dialog>
