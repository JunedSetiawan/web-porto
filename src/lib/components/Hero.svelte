<script lang="ts">
	import Badge from './Badge.svelte';
	import Typing from './Typing.svelte';
	import { roles } from '#lib/data.ts';
</script>

<section id="hero" class="overflow-x-clip pt-32 md:pt-40 lg:pt-44">
	<div class="container-x grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
		<div>
			<h1
				class="text-[clamp(2rem,10.6vw,2.625rem)] leading-[1.12] font-extrabold tracking-[-0.035em] sm:text-6xl lg:text-[72px] lg:leading-[78px]"
				data-reveal
				style="--d: 80ms"
			>
				<span class="block">Juned</span>
				<span class="block">Setiawan Suyadi</span>
			</h1>

			<div class="mt-6" data-reveal style="--d: 160ms">
				<p class="text-lg leading-relaxed text-muted md:text-[21px] md:leading-[34px]">
					Laravel web development enthusiast &
					<span class="sm:block">full-stack developer building</span>
				</p>
				<p
					class="mt-1.5 min-h-[2lh] text-[22px] leading-[30px] font-bold tracking-[-0.015em] sm:min-h-[1lh] md:text-[27px] md:leading-9"
				>
					<Typing words={roles} />
				</p>
			</div>

			<div class="mt-6 flex flex-wrap gap-3 md:gap-4" data-reveal style="--d: 240ms">
				<a href="#work" class="btn press fill-primary">View my work</a>
				<a href="#contact" class="btn clay-sm press">Get in touch</a>
			</div>
		</div>

		<div class="mx-auto lg:mr-8" data-reveal style="--d: 200ms">
			<Badge />
		</div>
	</div>
</section>
