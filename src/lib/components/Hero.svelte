<script lang="ts">
	import Typing from './Typing.svelte';
	import { profile, roles } from '#lib/data.ts';
</script>

<section id="hero" class="pt-32 md:pt-40 lg:pt-44">
	<div class="container-x grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16 lg:pr-12">
		<div>
			<p class="flex items-center gap-3 text-[15px] font-medium text-muted" data-reveal>
				<span class="size-3 shrink-0 rounded-full fill-primary shadow-none!"></span>
				Open to work and freelance
			</p>

			<h1
				class="mt-6 text-[clamp(2rem,10.6vw,2.625rem)] leading-[1.12] font-extrabold tracking-[-0.035em] sm:text-6xl lg:text-[72px] lg:leading-[78px]"
				data-reveal
				style="--d: 80ms"
			>
				<span class="block">Juned</span>
				<span class="block text-primary">Setiawan Suyadi</span>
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

		<div class="mx-auto" data-reveal style="--d: 200ms">
			<div
				class="relative size-60 animate-[float_7s_ease-in-out_infinite] rounded-full bg-clay sm:size-72 lg:size-90"
				style="box-shadow: var(--shadow-slab)"
			>
				<div class="absolute inset-0 overflow-hidden rounded-full">
					<img
						src={profile.photo}
						alt={profile.fullName}
						width="760"
						height="760"
						class="absolute bottom-0 left-1/2 w-[82%] max-w-none -translate-x-[53%]"
						fetchpriority="high"
					/>
				</div>
			</div>
		</div>
	</div>
</section>
