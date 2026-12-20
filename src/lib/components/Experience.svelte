<script lang="ts">
	import Icon from './Icon.svelte';
	import { certificates, education, experience } from '#lib/data.ts';
</script>

<section id="experience" class="section">
	<div class="container-x">
		<h2 class="heading" data-reveal>Experience</h2>

		<!-- Timeline: a pressed clay tube with a knob per job -->
		<ol class="relative mt-10 space-y-14 pl-12 md:mt-14 md:space-y-18 md:pl-18">
			<li class="well absolute inset-y-1 left-3 mb-0! w-2 rounded-full" aria-hidden="true"></li>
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
							<!-- The current job has long points; earlier ones are short enough for two columns -->
							<ul class="mt-5 grid gap-x-8 gap-y-2.5 {job.current ? '' : 'lg:grid-cols-2'}">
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

		<div class="mt-18 grid gap-14 md:mt-24 lg:grid-cols-2 lg:gap-18">
			<div data-reveal>
				<h3 class="subheading">Education</h3>
				<!-- Same clay tube as the timeline above, with a medallion per school -->
				<ol class="relative mt-8 space-y-10">
					{#each education as school, i (school.title)}
						<li class="relative flex gap-5 md:gap-6">
							{#if i < education.length - 1}
								<span
									class="well absolute top-14 -bottom-12 left-7 w-2 rounded-full"
									aria-hidden="true"
								></span>
							{/if}
							<span
								class="relative grid size-16 shrink-0 place-items-center rounded-full {i === 0
									? 'fill-primary'
									: 'fill-secondary'}"
							>
								<Icon name="graduation" class="size-7" />
							</span>
							<div>
								<p class="text-[15px] font-medium text-muted">{school.period}</p>
								<h4 class="text-lg leading-snug font-bold md:text-xl">{school.title}</h4>
								<p class="mt-1 text-base text-muted">
									{school.detail}{#if school.note}, <strong
											class="font-bold whitespace-nowrap text-primary">{school.note}</strong
										>{/if}
								</p>
							</div>
						</li>
					{/each}
				</ol>
			</div>

			<div data-reveal style="--d: 100ms">
				<h3 class="subheading text-secondary">Certificates</h3>
				<ul class="mt-8 space-y-5">
					{#each certificates as item (item.title)}
						<li>
							<a
								href={item.href}
								target="_blank"
								rel="noopener noreferrer"
								class="clay press group flex items-center gap-4 rounded-[32px] p-4 pr-5 md:gap-5"
							>
								<span
									class="well grid size-14 shrink-0 place-items-center rounded-full text-secondary"
								>
									<Icon name="award" class="size-6" />
								</span>
								<span class="min-w-0 grow">
									<span class="block text-[15px] leading-normal font-medium text-muted"
										>{item.year}</span
									>
									<span class="block text-base leading-snug font-bold md:text-lg">{item.title}</span
									>
									<span class="block text-[15px] leading-normal text-muted">{item.detail}</span>
								</span>
								<Icon
									name="arrow-up-right"
									class="size-5 shrink-0 text-secondary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
									strokeWidth={2.25}
								/>
							</a>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</section>
