<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from './Icon.svelte';
	import ProjectDialog from './ProjectDialog.svelte';
	import { projects, socials } from '#lib/data.ts';

	let dialog = $state<ProjectDialog>();
	let scroller = $state<HTMLElement>();
	let progress = $state(0);

	const last = projects.length - 1;
	const current = $derived(Math.round(progress * last));

	// The slider is a native snap scroller, so swipe, trackpad and keyboard all work;
	// the track and the dimmed neighbours just follow its scroll position.
	function sync() {
		if (!scroller) return;
		const max = scroller.scrollWidth - scroller.clientWidth;
		progress = max > 0 ? Math.min(1, Math.max(0, scroller.scrollLeft / max)) : 0;
	}

	onMount(() => {
		sync();
		addEventListener('resize', sync);
		return () => removeEventListener('resize', sync);
	});

	function goTo(i: number) {
		if (!scroller) return;
		const max = scroller.scrollWidth - scroller.clientWidth;
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		scroller.scrollTo({
			left: (Math.min(last, Math.max(0, i)) / last) * max,
			behavior: reduce ? 'auto' : 'smooth'
		});
	}
</script>

<section id="work" class="section">
	<div class="container-x flex flex-wrap items-end justify-between gap-x-6 gap-y-3" data-reveal>
		<h2 class="heading">Selected <span class="text-primary">work</span></h2>
		<a
			href={socials[0].href}
			target="_blank"
			rel="noopener noreferrer"
			class="link pb-2 text-base font-bold text-secondary">More on GitHub</a
		>
	</div>

	<ul
		class="slider mt-4 flex overflow-x-auto py-8 lg:mt-0 lg:pt-6"
		bind:this={scroller}
		onscroll={sync}
		data-reveal
	>
		{#each projects as project, i (project.title)}
			<li
				class="slide shrink-0 snap-start transition-opacity duration-500 lg:grid lg:grid-cols-[540px_1fr] lg:items-center lg:gap-12 {i ===
				current
					? ''
					: 'opacity-45'}"
			>
				<button
					type="button"
					class="clay block w-full rounded-[28px] p-2.5 md:rounded-[36px] md:p-3"
					onclick={() => (i === current ? dialog?.open(project) : goTo(i))}
					aria-label={i === current ? `View ${project.title}` : `Go to ${project.title}`}
					tabindex={i === current ? 0 : -1}
				>
					<img
						src={project.image}
						alt=""
						class="aspect-16/10 w-full rounded-[20px] bg-well object-cover object-left-top md:aspect-video md:rounded-[26px]"
						loading="lazy"
						draggable="false"
					/>
				</button>
				<div class="mt-7 gap-12 md:flex md:items-center md:justify-between lg:mt-0 lg:block">
					<div>
						<h3 class="subheading">{project.title}</h3>
						<p class="mt-2.5 max-w-[60ch] text-pretty text-muted">{project.summary}</p>
						<p class="mt-2.5 text-[15px] font-bold text-secondary">{project.tech.join(', ')}</p>
					</div>
					<button
						type="button"
						class="btn press mt-5 shrink-0 fill-primary md:mt-0 lg:mt-6"
						onclick={() => dialog?.open(project)}
						onfocus={() => goTo(i)}
						aria-label="View project: {project.title}">View project</button
					>
				</div>
			</li>
		{/each}
	</ul>

	<div class="container-x">
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div
			onmousedown={(e) => e.detail > 1 && e.preventDefault()}
			class="slide-width flex items-center justify-between gap-8 select-none"
		>
			<div class="relative h-2 w-full max-w-[560px]" aria-hidden="true">
				<div class="well absolute inset-0 rounded-full"></div>
				<div class="absolute inset-y-0 right-18 left-0">
					<span
						class="absolute top-1/2 h-6 w-18 -translate-y-1/2 rounded-full fill-primary"
						style="left: {progress * 100}%"
					></span>
				</div>
			</div>
			<div class="flex gap-4">
				<button
					type="button"
					class="round clay-sm press disabled:pointer-events-none disabled:opacity-50"
					onclick={() => goTo(current - 1)}
					disabled={current === 0}
					aria-label="Previous project"><Icon name="chevron-left" strokeWidth={2.25} /></button
				>
				<button
					type="button"
					class="round press fill-primary disabled:pointer-events-none disabled:opacity-50"
					onclick={() => goTo(current + 1)}
					disabled={current === last}
					aria-label="Next project"><Icon name="chevron-right" strokeWidth={2.25} /></button
				>
			</div>
		</div>
		<p class="sr-only" aria-live="polite">
			Project {current + 1} of {projects.length}: {projects[current].title}
		</p>
	</div>
</section>

<ProjectDialog bind:this={dialog} />

<style>
	section {
		/* cqw instead of %, so padding and children resolve against the same width. */
		container-type: inline-size;
		--edge: max(24px, calc((100cqw - 1120px) / 2));
		--slide: min(100cqw - 72px, 920px);
	}

	.slider {
		gap: 24px;
		padding-left: var(--edge);
		scroll-padding-left: var(--edge);
		scroll-snap-type: x mandatory;
		scrollbar-width: none;
	}

	.slider::-webkit-scrollbar {
		display: none;
	}

	/* Room after the last slide so it can also snap to the left edge. */
	.slider::after {
		content: '';
		flex: none;
		width: calc(100cqw - var(--edge) - var(--slide) - 24px);
	}

	.slide {
		width: var(--slide);
	}

	.slide-width {
		max-width: 920px;
	}

	@media (width >= 48rem) {
		.slider {
			gap: 60px;
		}

		.slider::after {
			width: calc(100cqw - var(--edge) - var(--slide) - 60px);
		}
	}
</style>
