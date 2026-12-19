<script lang="ts">
	import { countUp } from '#lib/actions.ts';
	import { about, stats } from '#lib/data.ts';
</script>

<section id="about" class="section">
	<div class="container-x">
		<h2 class="heading" data-reveal>
			I turn ideas into <span class="text-primary">reliable web products</span>.
		</h2>

		<div class="mt-8 grid gap-6 text-muted md:mt-10 lg:grid-cols-2 lg:gap-18">
			{#each about as paragraph, i (i)}
				<p class="text-pretty" data-reveal style="--d: {i * 100}ms">{paragraph}</p>
			{/each}
		</div>

		<dl class="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 md:mt-14 md:flex md:gap-18">
			{#each stats as stat, i (stat.label)}
				<div class="flex flex-col-reverse" data-reveal style="--d: {i * 80}ms">
					<dt class="text-[15px] font-medium text-muted">{stat.label}</dt>
					<dd
						class="text-5xl leading-tight font-extrabold tracking-[-0.03em] tabular-nums md:text-[56px] {i %
							2 ===
						0
							? 'text-primary'
							: 'text-secondary'}"
					>
						<span use:countUp={stat.value}>{stat.value}</span>{stat.suffix}
					</dd>
				</div>
			{/each}
		</dl>
	</div>
</section>
