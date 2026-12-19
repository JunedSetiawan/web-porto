<script lang="ts">
	import { fade } from 'svelte/transition';
	import Icon from './Icon.svelte';
	import SectionHeading from './SectionHeading.svelte';
	import { projects, socials, type Project } from '#lib/data.ts';

	let dialog = $state<HTMLDialogElement>();
	let active = $state<Project | null>(null);
	let shot = $state(0);

	const gallery = $derived(
		active
			? active.screenshots?.length
				? active.screenshots
				: [{ image: active.image, title: active.title }]
			: []
	);

	function open(project: Project) {
		active = project;
		shot = 0;
		dialog?.showModal();
	}

	function close() {
		dialog?.close();
	}

	function go(step: number) {
		shot = (shot + step + gallery.length) % gallery.length;
	}

	function onKeydown(e: KeyboardEvent) {
		if (gallery.length < 2) return;
		if (e.key === 'ArrowRight') go(1);
		else if (e.key === 'ArrowLeft') go(-1);
	}
</script>

<section id="portfolio" class="section">
	<div class="container-x">
		<SectionHeading
			title="Projects I've"
			highlight="built."
			description="A showcase of my recent projects demonstrating expertise in full-stack development, modern web technologies, and user-centered design principles."
		/>

		<div class="grid gap-7 md:grid-cols-2">
			{#each projects as project, i (project.title)}
				{@const featured = i === 0}
				<div class={featured ? 'md:col-span-2' : ''} data-reveal style="--d: {(i % 2) * 120}ms">
					<button
						type="button"
						class="clay clay-press flex h-full w-full flex-col p-4 text-left {featured
							? 'lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-center'
							: ''}"
						onclick={() => open(project)}
					>
						<img
							src={project.image}
							alt=""
							class="aspect-16/10 w-full rounded-[22px] bg-well object-cover object-left-top"
							loading="lazy"
						/>
						<div class="flex grow flex-col p-3 pt-6 {featured ? 'lg:p-8' : ''}">
							<p class="flex items-center gap-3 text-sm font-bold text-subtle">
								{project.category}
								{#if project.status === 'Live'}
									<span class="inline-flex items-center gap-1.5 text-live">
										<span class="size-2 rounded-full bg-live"></span>
										Live
									</span>
								{/if}
							</p>
							<h3 class="mt-2 font-semibold {featured ? 'text-3xl lg:text-4xl' : 'text-2xl'}">
								{project.title}
							</h3>
							<p class="mt-3 text-muted {featured ? 'line-clamp-4' : 'line-clamp-2'}">
								{project.description}
							</p>
							<div class="mt-5 flex flex-wrap gap-2">
								{#each project.tech as tech (tech)}
									<span class="chip">{tech}</span>
								{/each}
							</div>
							<span
								class="mt-auto inline-flex items-center gap-1.5 pt-6 font-extrabold text-accent"
							>
								View project <Icon name="arrow-up-right" class="size-4" strokeWidth={2.5} />
							</span>
						</div>
					</button>
				</div>
			{/each}
		</div>

		<div class="mt-14 flex justify-center" data-reveal>
			<a
				href={socials[0].href}
				target="_blank"
				rel="noopener noreferrer"
				class="btn btn-soft clay-press"
			>
				<Icon name="github" class="size-4" />
				More on GitHub
			</a>
		</div>
	</div>
</section>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={dialog}
	class="project-dialog"
	aria-labelledby="project-dialog-title"
	onclick={(e) => e.target === dialog && close()}
	onkeydown={onKeydown}
>
	{#if active}
		<div class="flex max-h-[92dvh] flex-col">
			<header class="flex items-start justify-between gap-4 p-6 md:px-8">
				<div>
					<p class="text-sm font-bold text-accent">{active.category}</p>
					<h3 id="project-dialog-title" class="mt-1 text-2xl font-semibold md:text-3xl">
						{active.title}
					</h3>
					<p class="text-muted">{active.subtitle}</p>
				</div>
				<button
					type="button"
					class="icon-btn clay-press shrink-0"
					onclick={close}
					aria-label="Close"
				>
					<Icon name="x" class="size-[18px]" />
				</button>
			</header>

			<div class="overflow-y-auto overscroll-contain">
				<div class="px-6 md:px-8">
					<div class="relative aspect-video overflow-hidden rounded-3xl bg-well">
						{#key `${active.title}-${shot}`}
							<img
								src={gallery[shot].image}
								alt={gallery[shot].title}
								class="absolute inset-0 size-full object-contain"
								in:fade={{ duration: 350 }}
							/>
						{/key}
						{#if gallery.length > 1}
							<button
								type="button"
								class="icon-btn absolute top-1/2 left-3 -translate-y-1/2"
								onclick={() => go(-1)}
								aria-label="Previous screenshot"
							>
								<Icon name="chevron-left" class="size-5" />
							</button>
							<button
								type="button"
								class="icon-btn absolute top-1/2 right-3 -translate-y-1/2"
								onclick={() => go(1)}
								aria-label="Next screenshot"
							>
								<Icon name="chevron-right" class="size-5" />
							</button>
							<span
								class="absolute right-3 bottom-3 rounded-full bg-surface px-3 py-1 text-xs font-bold text-muted"
							>
								{shot + 1} / {gallery.length}
							</span>
						{/if}
					</div>
					<p class="mt-3 text-center text-sm text-muted">{gallery[shot].title}</p>

					{#if gallery.length > 1}
						<div class="mt-4 flex gap-2 overflow-x-auto pb-2">
							{#each gallery as item, i (item.image)}
								<button
									type="button"
									class="shrink-0 overflow-hidden rounded-2xl border-3 transition-all duration-300 {i ===
									shot
										? 'border-accent'
										: 'border-transparent opacity-50 hover:opacity-100'}"
									onclick={() => (shot = i)}
									aria-label="Show {item.title}"
								>
									<img
										src={item.image}
										alt=""
										class="h-14 w-24 object-cover object-left-top"
										loading="lazy"
									/>
								</button>
							{/each}
						</div>
					{/if}
				</div>

				<div class="grid gap-8 p-6 md:grid-cols-[1fr_14rem] md:px-8">
					<div>
						<h4 class="text-lg font-semibold">Overview</h4>
						<p class="mt-3 leading-relaxed text-muted">{active.description}</p>
					</div>
					<div class="space-y-6">
						<div>
							<h4 class="text-lg font-semibold">Stack</h4>
							<div class="mt-3 flex flex-wrap gap-2">
								{#each active.tech as tech (tech)}
									<span class="chip">{tech}</span>
								{/each}
							</div>
						</div>
						<div>
							<h4 class="text-lg font-semibold">Status</h4>
							<p class="mt-2 inline-flex items-center gap-2 text-sm">
								<span
									class="size-2 rounded-full {active.status === 'Live' ? 'bg-live' : 'bg-accent'}"
								></span>
								{active.status}
							</p>
						</div>
					</div>
				</div>
			</div>

			<footer class="flex flex-wrap gap-4 p-6 pt-3 md:px-8">
				{#if active.links.demo}
					<a
						href={active.links.demo}
						target="_blank"
						rel="noopener noreferrer"
						class="btn btn-primary clay-press"
					>
						<Icon name="external" class="size-4" />
						Live site
					</a>
				{/if}
				{#if active.links.github}
					<a
						href={active.links.github}
						target="_blank"
						rel="noopener noreferrer"
						class="btn clay-press {active.links.demo ? 'btn-soft' : 'btn-primary'}"
					>
						<Icon name="github" class="size-4" />
						Source code
					</a>
				{/if}
			</footer>
		</div>
	{/if}
</dialog>
