<script lang="ts">
	import { crossfade } from 'svelte/transition';
	import { expoOut } from 'svelte/easing';
	import Icon from './Icon.svelte';
	import SectionHeading from './SectionHeading.svelte';
	import type { IconName } from '#lib/icons.ts';
	import {
		achievementHighlights,
		achievements,
		certificates,
		education,
		experience,
		type TimelineItem
	} from '#lib/data.ts';

	type Tab = 'Education' | 'Experience' | 'Achievement' | 'Certificate';
	const tabs: { id: Tab; icon: IconName }[] = [
		{ id: 'Experience', icon: 'briefcase' },
		{ id: 'Education', icon: 'graduation' },
		{ id: 'Achievement', icon: 'trophy' },
		{ id: 'Certificate', icon: 'award' }
	];
	const timelines: Partial<Record<Tab, TimelineItem[]>> = {
		Education: education,
		Experience: experience,
		Achievement: achievements
	};

	const tones = ['tone-butter', 'tone-sky', 'tone-mint'];

	let activeTab = $state<Tab>('Experience');
	const [send, receive] = crossfade({ duration: 500, easing: expoOut });
</script>

<section id="education" class="section">
	<div class="container-x">
		<SectionHeading
			title="Education &"
			highlight="experience."
			description="My educational background and achievements that shaped my expertise in web development and technology."
		/>

		<div data-reveal>
			<div
				class="well inline-grid w-full grid-cols-2 gap-1 rounded-[32px] p-2 sm:w-auto sm:grid-cols-4 sm:rounded-full"
				role="tablist"
				aria-label="Journey categories"
			>
				{#each tabs as tab (tab.id)}
					<button
						type="button"
						role="tab"
						aria-selected={activeTab === tab.id}
						class="relative isolate flex items-center justify-center gap-2 rounded-full px-3 py-3 text-sm font-extrabold transition-colors duration-300 sm:px-5 {activeTab ===
						tab.id
							? 'text-fg'
							: 'text-muted hover:text-fg'}"
						onclick={() => (activeTab = tab.id)}
					>
						{#if activeTab === tab.id}
							<span
								class="clay-sm absolute inset-0 -z-10 rounded-full!"
								in:receive={{ key: 'tab' }}
								out:send={{ key: 'tab' }}
							></span>
						{/if}
						<Icon name={tab.icon} class="size-4 shrink-0" />
						{tab.id}
					</button>
				{/each}
			</div>
		</div>

		<div class="mt-12 min-h-96" role="tabpanel" aria-label={activeTab}>
			{#key activeTab}
				{@const items = timelines[activeTab]}
				{#if items}
					<ol
						class="relative space-y-8 before:absolute before:top-8 before:bottom-8 before:left-[10px] before:w-3 before:rounded-full before:bg-well before:shadow-[inset_2px_2px_5px_var(--well-lo)]"
					>
						{#each items as item, i (item.title)}
							<li class="relative pl-12 md:pl-16" data-reveal style="--d: {i * 120}ms">
								<span
									class="clay-sm absolute top-8 left-0 size-8 rounded-full! {item.current
										? 'bg-(--primary)! [--hi:rgb(255_255_255/0.35)]'
										: ''}"
									aria-hidden="true"
								></span>

								<article class="clay p-6 md:p-9">
									<div class="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
										<div>
											<h3 class="text-2xl font-semibold">{item.title}</h3>
											<p class="mt-1 text-muted">{item.org}</p>
										</div>
										<span
											class="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-well px-4 py-1.5 text-sm font-bold text-muted"
										>
											{#if item.current}<span class="size-2 rounded-full bg-live"></span>{/if}
											{item.period}
										</span>
									</div>

									<p class="mt-5 leading-relaxed text-muted">{item.description}</p>

									{#if item.bullets}
										<p class="mt-6 font-extrabold">{item.bulletsTitle}</p>
										<ul class="mt-3 grid gap-x-8 gap-y-3 text-muted md:grid-cols-2">
											{#each item.bullets as bullet (bullet)}
												<li class="flex gap-2.5">
													<Icon
														name="check"
														class="mt-1 size-4 shrink-0 text-accent-2"
														strokeWidth={3}
													/>
													{bullet}
												</li>
											{/each}
										</ul>
									{/if}

									<div class="mt-6 flex flex-wrap gap-2">
										{#each item.tags as tag (tag)}
											<span class="chip">{tag}</span>
										{/each}
									</div>
								</article>
							</li>
						{/each}
					</ol>

					{#if activeTab === 'Achievement'}
						<div class="mt-10 grid gap-6 md:grid-cols-3">
							{#each achievementHighlights as h, i (h.title)}
								<div data-reveal style="--d: {200 + i * 100}ms">
									<div class="clay h-full p-6">
										<div class="clay-sm grid size-12 place-items-center rounded-2xl! {tones[i]}">
											<Icon name={h.icon} class="size-[18px]" />
										</div>
										<h4 class="mt-5 text-lg font-semibold">{h.title}</h4>
										<p class="mt-1.5 text-muted">{h.text}</p>
									</div>
								</div>
							{/each}
						</div>
					{/if}
				{:else}
					<div class="grid gap-6 md:grid-cols-2">
						{#each certificates as cert, i (cert.title)}
							<div data-reveal style="--d: {i * 120}ms">
								<a
									href={cert.href}
									target="_blank"
									rel="noopener noreferrer"
									class="clay clay-press flex h-full flex-col p-7"
								>
									<div class="flex items-start justify-between">
										<div class="clay-sm grid size-14 place-items-center {tones[i]}">
											<Icon name="award" />
										</div>
										<Icon name="arrow-up-right" class="size-5 text-subtle" />
									</div>
									<h3 class="mt-6 text-xl font-semibold">{cert.title}</h3>
									<p class="mt-2 grow text-muted">{cert.text}</p>
									<span class="mt-6 font-extrabold text-accent">View certificate</span>
								</a>
							</div>
						{/each}
					</div>
				{/if}
			{/key}
		</div>
	</div>
</section>
