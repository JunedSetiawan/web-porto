<script lang="ts">
	import { expertise, skillRows } from '#lib/data.ts';
</script>

<section id="skills" class="section">
	<div class="container-x">
		<h2 class="heading" data-reveal><span class="text-primary">Tools</span> I work with</h2>
	</div>

	<div class="mt-6 overflow-x-clip md:mt-8" data-reveal>
		{#each skillRows as row, r (r)}
			<div class="row flex w-max py-3" class:reverse={r === 1}>
				<!-- Two halves of two copies each: wide enough for any screen, loops at -50% -->
				{#each [0, 1, 2, 3] as copy (copy)}
					<ul class="flex shrink-0" aria-hidden={copy > 0}>
						{#each row as skill (skill.name)}
							<li
								class="clay-sm group mr-5 flex items-center gap-3.5 rounded-3xl px-6 py-4 text-base font-bold whitespace-nowrap md:mr-7 md:px-7 md:py-5"
							>
								<img
									src={skill.icon}
									alt=""
									width="32"
									height="32"
									class="size-7 object-contain grayscale transition duration-300 group-hover:grayscale-0 md:size-8 {skill.invertDark
										? 'dark:invert'
										: 'dark:brightness-250 dark:group-hover:brightness-100'}"
								/>
								{skill.name}
							</li>
						{/each}
					</ul>
				{/each}
			</div>
		{/each}
	</div>

	<div class="container-x mt-12 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-16">
		{#each expertise as group, i (group.title)}
			<div data-reveal style="--d: {i * 80}ms">
				<h3 class="text-xl font-bold {i % 2 === 0 ? 'text-secondary' : 'text-primary'}">
					{group.title}
				</h3>
				<p class="mt-2 text-pretty text-muted">{group.text}</p>
			</div>
		{/each}
	</div>
</section>

<style>
	.row {
		animation: marquee 90s linear infinite;
	}

	.row.reverse {
		animation-direction: reverse;
	}

	.row:hover {
		animation-play-state: paused;
	}
</style>
