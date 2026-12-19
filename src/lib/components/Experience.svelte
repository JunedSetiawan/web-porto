<script lang="ts">
	import Icon from './Icon.svelte';
	import { credentials, experience } from '#lib/data.ts';
</script>

<section id="experience" class="section">
	<div class="container-x">
		<h2 class="heading" data-reveal>Experience</h2>

		<!-- Timeline: a pressed clay tube with a knob per job -->
		<ol class="relative mt-10 space-y-14 pl-12 md:mt-14 md:space-y-18 md:pl-18">
			<li class="well absolute inset-y-1 left-3 w-2 rounded-full" aria-hidden="true"></li>
			{#each experience as job (job.title)}
				<li class="relative grid gap-x-8 md:grid-cols-[188px_1fr]" data-reveal>
					<span
						class="absolute top-0 -left-12 size-8 rounded-full md:top-1 md:-left-18 {job.current
							? 'fill-primary'
							: 'fill-secondary'}"
						aria-hidden="true"
					></span>
					<p
						class="pb-1 text-[15px] leading-8 font-medium md:pt-1 {job.current
							? 'font-bold text-primary'
							: 'text-muted'}"
					>
						{job.period}
					</p>
					<div>
						<h3 class="subheading">{job.title}</h3>
						<p class="mt-2 text-base font-bold text-secondary">{job.role}</p>
						<p class="mt-2 max-w-[65ch] text-pretty text-muted">{job.description}</p>
						{#if job.bullets}
							<ul class="mt-5 space-y-2.5">
								{#each job.bullets as bullet (bullet)}
									<li class="flex gap-3.5 leading-[1.65]">
										<Icon
											name="check"
											class="mt-[5px] size-[18px] shrink-0 text-secondary"
											strokeWidth={2.5}
										/>
										{bullet}
									</li>
								{/each}
							</ul>
						{/if}
					</div>
				</li>
			{/each}
		</ol>

		<h3 class="subheading mt-18 md:mt-24" data-reveal>
			Education and <span class="text-secondary">certificates</span>
		</h3>
		<ul class="mt-6 space-y-6 md:space-y-5">
			{#each credentials as item (item.title)}
				<li class="grid gap-x-8 md:grid-cols-[260px_1fr_auto] md:items-baseline" data-reveal>
					<span class="text-[15px] font-medium text-muted">{item.period}</span>
					<span class="text-base font-bold">
						{#if item.href}
							<a
								href={item.href}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1.5 transition-colors hover:text-secondary"
							>
								{item.title}
								<Icon name="arrow-up-right" class="size-4 text-secondary" strokeWidth={2.25} />
							</a>
						{:else}
							{item.title}
						{/if}
					</span>
					<span class="text-[15px] font-medium text-muted">{item.detail}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>
