<script lang="ts">
	import { profile } from '#lib/data.ts';

	// Layers drift by different amounts as the pointer moves, which gives the scene depth.
	let x = $state(0);
	let y = $state(0);

	function onpointermove(e: PointerEvent) {
		if (e.pointerType !== 'mouse') return;
		x = (e.clientX / innerWidth) * 2 - 1;
		y = (e.clientY / innerHeight) * 2 - 1;
	}

	const tiles = [
		{ icon: 'laravel', left: 0, top: 17, tilt: -10, depth: 16, delay: 0 },
		{
			icon: 'mysql',
			onDark: 'dark:brightness-160',
			left: 83,
			top: 40,
			tilt: 9,
			depth: 22,
			delay: -2
		},
		{ icon: 'tailwind-css', left: 5, top: 69, tilt: 7, depth: 12, delay: -4 }
	];
</script>

<svelte:window {onpointermove} />

<div class="stage" style="--x: {x}; --y: {y}">
	<div class="layer blob" style="--depth: -8"></div>
	<div class="layer disc" style="--depth: 4"></div>
	<div class="layer ball" style="--depth: 28" aria-hidden="true"></div>

	<!-- Clipped by the disc at the bottom only, so the head rises out of it -->
	<div class="layer cutout" style="--depth: 4">
		<img src={profile.photo} alt={profile.fullName} width="760" height="760" fetchpriority="high" />
	</div>

	{#each tiles as tile (tile.icon)}
		<div
			class="layer tile"
			style="--depth: {tile.depth}; left: calc({tile.left} * var(--u)); top: calc({tile.top} *
			var(--u))"
			aria-hidden="true"
		>
			<span class="clay-sm" style="--tilt: {tile.tilt}deg; animation-delay: {tile.delay}s">
				<img src="/media/logos/{tile.icon}.svg" alt="" class={tile.onDark} />
			</span>
		</div>
	{/each}
</div>

<style>
	/* Everything is sized in --u, one hundredth of the stage. */
	.stage {
		--u: min(0.82vw, 3.3px);
		position: relative;
		width: calc(100 * var(--u));
		height: calc(96 * var(--u));
	}

	@media (width >= 64rem) {
		.stage {
			--u: 4px;
		}
	}

	.layer {
		position: absolute;
		translate: calc(var(--x) * var(--depth) * 1px) calc(var(--y) * var(--depth) * 1px);
		transition: translate 0.9s var(--ease-out-expo);
	}

	.blob {
		inset: calc(4 * var(--u)) calc(6 * var(--u));
		background: var(--clay);
		box-shadow: var(--shadow-slab);
		border-radius: 58% 42% 46% 54% / 52% 56% 44% 48%;
		animation: morph 16s ease-in-out infinite;
	}

	.disc {
		left: calc(18 * var(--u));
		top: calc(22 * var(--u));
		width: calc(64 * var(--u));
		height: calc(64 * var(--u));
		border-radius: 50%;
		background: var(--primary-fill);
		box-shadow:
			0 16px 30px rgb(var(--shade) / 0.26),
			inset -14px -20px 32px rgb(60 0 24 / 0.42),
			inset 12px 14px 26px rgb(255 255 255 / 0.32);
	}

	.cutout {
		left: calc(18 * var(--u));
		top: 0;
		width: calc(64 * var(--u));
		height: calc(86 * var(--u));
		overflow: hidden;
		border-radius: 0 0 calc(32 * var(--u)) calc(32 * var(--u));
	}

	.cutout img {
		position: absolute;
		bottom: 0;
		left: 50%;
		width: calc(78 * var(--u));
		max-width: none;
		transform: translateX(-50%);
	}

	.ball {
		left: calc(78 * var(--u));
		top: calc(10 * var(--u));
		width: calc(10 * var(--u));
		height: calc(10 * var(--u));
		border-radius: 50%;
		background: var(--secondary-fill);
		box-shadow: var(--shadow-coloured);
	}

	.tile span {
		display: grid;
		place-items: center;
		width: calc(17 * var(--u));
		height: calc(17 * var(--u));
		border-radius: calc(5 * var(--u));
		rotate: var(--tilt);
		animation: bob 6s ease-in-out infinite;
	}

	.tile img {
		width: 54%;
		height: 54%;
		object-fit: contain;
	}

	@keyframes bob {
		50% {
			transform: translateY(-10px);
		}
	}

	@keyframes morph {
		33% {
			border-radius: 44% 56% 58% 42% / 56% 44% 56% 44%;
		}
		66% {
			border-radius: 54% 46% 42% 58% / 44% 54% 46% 56%;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.layer {
			translate: none;
		}
	}
</style>
