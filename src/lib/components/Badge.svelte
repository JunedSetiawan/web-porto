<script lang="ts">
	import { tick } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import Icon from './Icon.svelte';
	import { profile, socials } from '#lib/data.ts';
	import { whatsappQr } from '#lib/qr.ts';

	// A floating ID badge on a spring: drag it away and it bounces back home, leaning against the
	// direction it travels. Distances are in px from home.
	const STEP = 1 / 240;
	const REACH = 260;

	let x = $state(0);
	let y = $state(0);
	let angle = $state(0); // radians
	let held = $state(false);

	let vx = 0;
	let vy = 0;
	let spin = 0;
	let clock = 0; // simulated seconds, so a paused tab resumes exactly where it stopped
	let target = { x: 0, y: 0 };
	let press: { x: number; y: number } | null = null;
	let from = { x: 0, y: 0 };
	let stage: HTMLElement;

	let flipped = $state(false);
	let showBack: HTMLButtonElement;
	let showFront: HTMLButtonElement;

	async function flip() {
		flipped = !flipped;
		await tick(); // the side that was hidden is inert until now
		(flipped ? showFront : showBack).focus({ preventScroll: true });
	}

	const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v));

	function step() {
		clock += STEP;
		if (held) {
			vx = (target.x - x) * 22;
			vy = (target.y - y) * 22;
		} else {
			const bob = 4 * Math.min(clock / 3, 1) * Math.sin(clock * 1.1);
			vx += (-110 * x - 9 * vx) * STEP;
			vy += (110 * (bob - y) - 9 * vy) * STEP;
		}
		x += vx * STEP;
		y += vy * STEP;

		// About one degree of idle sway, plus the lean from moving.
		const sway = 0.017 * Math.min(clock / 3, 1) * Math.sin(clock * 0.8);
		const lean = clamp(vx * 0.00022, 0.35);
		spin += (90 * (sway + lean - angle) - 9 * spin) * STEP;
		angle += spin * STEP;
	}

	$effect(() => {
		if (prefersReducedMotion.current) return;
		let frame = 0;
		let last = 0;
		let debt = 0;

		function loop(now: number) {
			frame = requestAnimationFrame(loop);
			debt += last ? Math.min((now - last) / 1000, 0.05) : 0;
			last = now;
			for (; debt >= STEP; debt -= STEP) step();
		}

		const io = new IntersectionObserver(([entry]) => {
			cancelAnimationFrame(frame);
			last = 0;
			if (entry.isIntersecting) frame = requestAnimationFrame(loop);
		});
		io.observe(stage);
		return () => {
			io.disconnect();
			cancelAnimationFrame(frame);
		};
	});

	function onpointerdown(e: PointerEvent) {
		if (e.button !== 0 || prefersReducedMotion.current) return;
		press = { x: e.clientX, y: e.clientY };
	}

	function onpointermove(e: PointerEvent) {
		if (!press) return;
		if (!held) {
			// Only a real drag grabs the badge, so its button and links stay clickable.
			if (!e.buttons) press = null;
			if (!press || Math.hypot(e.clientX - press.x, e.clientY - press.y) < 6) return;
			from = { x, y };
			held = true;
			(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
		}
		// The further it is pulled, the less it gives.
		const dx = from.x + e.clientX - press.x;
		const dy = from.y + e.clientY - press.y;
		const distance = Math.hypot(dx, dy) || 1;
		const give = (REACH * (1 - Math.exp(-distance / REACH))) / distance;
		target = { x: dx * give, y: dy * give };
	}

	function release() {
		press = null;
		held = false;
	}
</script>

<div class="stage" bind:this={stage}>
	<!-- svelte-ignore a11y_no_static_element_interactions (dragging is only for fun) -->
	<div
		class="badge"
		class:held
		style="transform: translate(-50%, 0) translate({x}px, {y}px) rotate({angle}rad)"
		{onpointerdown}
		{onpointermove}
		onpointerup={release}
		onpointercancel={release}
		onlostpointercapture={(e) => e.target === e.currentTarget && release()}
	>
		<div class="flipper" class:flipped>
			<div class="card" inert={flipped}>
				<p class="status">
					<span class="dot"></span>
					Open to work and freelance
				</p>
				<div class="photo">
					<img
						src={profile.photo}
						alt={profile.fullName}
						width="760"
						height="760"
						fetchpriority="high"
						draggable="false"
					/>
				</div>
				<div class="px-1 pt-4 leading-snug">
					<p class="text-lg font-extrabold tracking-[-0.02em] whitespace-nowrap lg:text-[21px]">
						{profile.fullName}
					</p>
					<p class="mt-0.5 text-[15px] text-muted">Full-stack developer</p>
					<p class="mt-0.5 text-[15px] font-bold text-secondary">{profile.location}</p>
				</div>
				<button
					bind:this={showBack}
					type="button"
					class="stamp press"
					onclick={flip}
					aria-label="Flip the card to see contact details"
					title="Flip the card"
				>
					<img src="/logo.png" alt="" draggable="false" />
				</button>
			</div>

			<div class="card back" inert={!flipped}>
				<p class="status">Let's connect</p>
				<a
					class="qr"
					href={profile.whatsapp.url}
					target="_blank"
					rel="noopener"
					draggable="false"
					aria-label="Chat on WhatsApp"
				>
					<svg viewBox="0 0 {whatsappQr.size} {whatsappQr.size}">
						<path d={whatsappQr.path} />
					</svg>
				</a>
				<p class="mt-3 text-center text-[15px] leading-snug text-muted">
					Scan to chat on WhatsApp
					<span class="block font-bold text-fg">{profile.whatsapp.display}</span>
				</p>
				<div class="contacts">
					{#each socials as social (social.label)}
						<a
							class="round clay-sm press"
							href={social.href}
							target={social.href.startsWith('http') ? '_blank' : undefined}
							rel="noopener"
							draggable="false"
							aria-label={social.label}
							title={social.label}
						>
							<Icon name={social.icon} />
						</a>
					{/each}
				</div>
				<button
					bind:this={showFront}
					type="button"
					class="stamp press"
					onclick={flip}
					aria-label="Flip the card back"
					title="Flip the card back"
				>
					<img src="/logo.png" alt="" draggable="false" />
				</button>
			</div>
		</div>
	</div>
</div>

<style>
	.stage {
		--w: 264px;
		position: relative;
		z-index: 10;
		width: var(--w);
		height: calc(var(--w) * 1.36);
	}

	@media (width >= 64rem) {
		.stage {
			--w: 310px;
		}
	}

	.badge {
		position: absolute;
		left: 50%;
		top: 0;
		width: var(--w);
		will-change: transform;
		cursor: grab;
		touch-action: pan-y;
		user-select: none;
		perspective: 1200px;
	}

	.flipper {
		position: relative;
		transform-style: preserve-3d;
		transition: transform 0.9s var(--ease-out-expo);
	}

	.flipped {
		transform: rotateY(180deg);
	}

	.held {
		cursor: grabbing;
	}

	.card {
		-webkit-backface-visibility: hidden;
		backface-visibility: hidden;
		padding: 52px 20px 24px;
		border-radius: 42px;
		background: var(--clay);
		box-shadow: var(--shadow-slab);
	}

	.status {
		position: absolute;
		inset: 0 20px auto;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 9px;
		height: 52px;
		font-size: 15px;
		font-weight: 700;
		white-space: nowrap;
	}

	.dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: var(--primary-fill);
		animation: pulse 2.4s ease-out infinite;
	}

	@keyframes pulse {
		from {
			box-shadow: 0 0 0 0 color-mix(in srgb, var(--primary-fill) 55%, transparent);
		}
		70%,
		to {
			box-shadow: 0 0 0 9px transparent;
		}
	}

	.back {
		position: absolute;
		inset: 0;
		transform: rotateY(180deg);
	}

	/* Always dark on white, so phones can scan it in both themes */
	.qr {
		display: block;
		width: calc(var(--w) * 0.66);
		margin: 0 auto;
		padding: 20px;
		border-radius: 24px;
		background: #fff;
		box-shadow: var(--shadow-well);
	}

	.qr path {
		fill: #172238;
		stroke: #172238;
		stroke-width: 0.06; /* hides hairlines between rows while the card is tilted */
	}

	.contacts {
		position: absolute;
		left: 20px;
		bottom: 22px;
		display: flex;
		gap: 8px;
	}

	.contacts a {
		width: 44px;
		height: 44px;
	}

	/* The logo, pressed out of the card */
	.stamp {
		position: absolute;
		right: 20px;
		bottom: 20px;
		display: grid;
		place-items: center;
		width: 50px;
		height: 50px;
		border-radius: 50%;
		background: var(--clay);
		box-shadow: var(--shadow-small);
	}

	.stamp img {
		width: 32px;
		height: auto;
		filter: drop-shadow(0 1px 1px rgb(var(--shade) / 0.45));
	}

	.photo {
		position: relative;
		height: calc(var(--w) * 0.8);
		overflow: hidden;
		border-radius: 28px;
		background: var(--secondary-fill);
	}

	.photo img {
		position: absolute;
		bottom: 0;
		left: 50%;
		width: 92%;
		max-width: none;
		transform: translateX(-50%);
		pointer-events: none;
	}
</style>
