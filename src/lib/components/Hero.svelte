<script lang="ts">
	import Icon from './Icon.svelte';
	import Typing from './Typing.svelte';
	import { profile, roles } from '#lib/data.ts';
</script>

<section id="hero" class="overflow-x-clip pt-32 md:pt-40 lg:pt-44">
	<div class="container-x grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16 lg:pr-14">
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

		<div class="mx-auto p-7 lg:p-0" data-reveal style="--d: 200ms">
			<div
				class="relative size-[min(15rem,62vw)] animate-[float_7s_ease-in-out_infinite] rounded-full bg-clay sm:size-72 lg:size-90"
				style="box-shadow: var(--shadow-slab)"
			>
				<!-- Orbit: a pressed track around the portrait with clay beads travelling along it -->
				<div class="track absolute -inset-7 rounded-full lg:-inset-10" aria-hidden="true"></div>
				<div class="orbit absolute -inset-7 lg:-inset-10" aria-hidden="true">
					<span class="bead" style="--a: 215deg">
						<span class="grid size-11 place-items-center rounded-full fill-primary lg:size-14">
							<Icon name="code" class="size-5 lg:size-6" strokeWidth={2.25} />
						</span>
					</span>
					<span class="bead" style="--a: 20deg">
						<span class="grid size-11 place-items-center rounded-full fill-secondary lg:size-14">
							<Icon name="database" class="size-5 lg:size-6" strokeWidth={2} />
						</span>
					</span>
					<span class="bead" style="--a: 300deg">
						<span class="clay-sm block size-6 rounded-full lg:size-7"></span>
					</span>
				</div>

				<div class="absolute inset-0 overflow-hidden rounded-full">
					<!-- Relief rings behind the head -->
					<div class="relief absolute inset-[8%] rounded-full"></div>
					<div class="relief absolute inset-[19%] rounded-full"></div>
					<img
						src={profile.photo}
						alt={profile.fullName}
						width="760"
						height="760"
						class="absolute bottom-0 left-1/2 w-[86%] max-w-none -translate-x-1/2"
						fetchpriority="high"
					/>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.orbit {
		animation: spin 48s linear infinite;
	}

	.track {
		border: 5px solid color-mix(in oklab, var(--well) 88%, rgb(var(--shade)));
		box-shadow:
			inset 1px 2px 3px rgb(var(--shade) / 0.22),
			0 1px 1px rgb(255 255 255 / 0.12);
	}

	.relief {
		box-shadow:
			inset 5px 7px 14px rgb(var(--shade) / 0.16),
			inset -5px -6px 12px rgb(255 255 255 / 0.5);
	}

	:global(.dark) .relief {
		box-shadow:
			inset 5px 7px 14px rgb(var(--shade) / 0.5),
			inset -4px -5px 10px rgb(169 196 245 / 0.1);
	}

	/* Each bead sits on the track at angle --a; its child spins back to stay upright. */
	.bead {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center end;
		rotate: var(--a);
	}

	.bead > span {
		--turn: calc(var(--a) * -1);
		margin-right: 2.5px;
		translate: 50%;
		rotate: var(--turn);
		animation: upright 48s linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}

	@keyframes upright {
		to {
			transform: rotate(-360deg);
		}
	}
</style>
