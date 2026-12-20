<script lang="ts">
	import { tick } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import { prefersReducedMotion } from 'svelte/motion';
	import Icon from './Icon.svelte';
	import { profile, socials } from '#lib/data.ts';
	import { whatsappQr } from '#lib/qr.ts';

	// An ID badge on an elastic strap. The clip is a point mass hanging from an anchor hidden
	// behind the nav, and the card is a pendulum hinged on that clip. Distances are in px, y points
	// down, and positions are relative to the clip at rest.
	const STRAP = 132;
	const GRAVITY = 1800;
	const STIFFNESS = 220;
	const CARD = 280;
	const STEP = 1 / 240;
	const MAX_SPEED = 2600;

	// Phones have no strap (the nav is far away), so there the card only turns around its clip.
	const strapped = new MediaQuery('width >= 64rem', true);

	let scrollY = $state(0);
	let x = $state(0);
	let y = $state(0);
	let angle = $state(0); // radians, positive when the card leans right
	let held = $state(false);

	let vx = 0;
	let vy = 0;
	let spin = 0;
	let clock = 0; // simulated seconds, so a paused tab resumes exactly where it stopped
	let target = { x: 0, y: 0, angle: 0 };
	let grab = { x: 0, y: 0, angle: 0 };
	let press: { x: number; y: number } | null = null;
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
		// A faint breeze, about one degree each way, that fades in so the badge starts at rest.
		const breeze = held ? 0 : GRAVITY * 0.014 * Math.min(clock / 3, 1) * Math.sin(clock * 1.3);
		let ax = 0;
		let ay = 0;
		let lean = 0;

		if (strapped.current) {
			const dy = y + STRAP;
			const length = Math.hypot(x, dy) || 1;
			const [px, py] = [vx, vy];

			if (held) {
				vx = clamp((target.x - x) * 22, MAX_SPEED);
				vy = clamp((target.y - y) * 22, MAX_SPEED);
			} else {
				// The strap only pulls when taut. Its rest length already includes the card's weight.
				const natural = STRAP - GRAVITY / STIFFNESS;
				const outward = (vx * x + vy * dy) / length;
				const pull = length > natural ? STIFFNESS * (length - natural) + 9 * outward : 0;
				vx += (breeze - (pull * x) / length - 2 * vx) * STEP;
				vy += (GRAVITY - (pull * dy) / length - 2 * vy) * STEP;
			}
			x += vx * STEP;
			y += vy * STEP;
			ax = clamp((vx - px) / STEP, 4500);
			ay = clamp((vy - py) / STEP, 4500);
			lean = Math.atan2(x, Math.max(dy, 40));
		} else {
			x = y = vx = vy = 0;
		}

		if (held && !strapped.current) {
			spin = (target.angle - angle) * 18;
		} else {
			const torque = (ax * Math.cos(angle) + (GRAVITY - ay) * Math.sin(angle) - breeze) / CARD;
			const follow = strapped.current ? 34 * (angle - lean) : 0;
			spin += (-torque - follow - 4 * spin) * STEP;
		}
		angle = clamp(angle + spin * STEP, 1.2);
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

	/** Pointer position relative to the clip at rest. */
	function locate(e: PointerEvent) {
		const box = stage.getBoundingClientRect();
		const px = e.clientX - box.left - box.width / 2;
		const py = e.clientY - box.top;
		return { x: px, y: py, angle: Math.atan2(px, Math.max(py, 60)) };
	}

	function onpointerdown(e: PointerEvent) {
		if (e.button !== 0 || prefersReducedMotion.current) return;
		press = { x: e.clientX, y: e.clientY };
	}

	function onpointermove(e: PointerEvent) {
		if (press && !held) {
			// Only a real drag grabs the badge, so its button and links stay clickable.
			if (!e.buttons) press = null;
			if (!press || Math.hypot(e.clientX - press.x, e.clientY - press.y) < 6) return;
			const p = locate(e);
			grab = { x: p.x - x, y: p.y - y, angle: p.angle - angle };
			held = true;
			(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
		}
		if (!held) return;
		const p = locate(e);
		const tx = p.x - grab.x;
		const ty = p.y - grab.y + STRAP;
		// Past its length the strap stretches less and less, like a rubber band.
		const length = Math.hypot(tx, ty) || 1;
		const extra = Math.max(0, length - STRAP);
		const reach = extra ? (STRAP + 170 * (1 - Math.exp(-extra / 170))) / length : 1;
		target = { x: tx * reach, y: ty * reach - STRAP, angle: clamp(p.angle - grab.angle, 1.1) };
	}

	function release() {
		press = null;
		if (!held) return;
		held = false;
		// A hard flick should swing the badge, not fling it over the nav.
		vx = clamp(vx, 1100);
		vy = clamp(vy, 500);
		spin = clamp(spin, 4);
	}

	// Pushed upwards, the strap goes slack and bows out to the side.
	const strap = $derived.by(() => {
		const end = y + STRAP;
		const slack = Math.max(0, STRAP - Math.hypot(x, end) - 2);
		const bow = Math.sqrt(slack * STRAP) * 0.7 * (x < 0 ? 1 : -1);
		return `M0 0Q${x / 2 + bow} ${end / 2 + slack * 0.4} ${x} ${end}`;
	});
</script>

<svelte:window bind:scrollY />

<div class="stage" bind:this={stage}>
	<!-- Clipped as the page scrolls, so the strap never shows above the nav -->
	<svg
		class="strap hidden lg:block"
		width="1"
		height="1"
		style="top: {-STRAP}px; clip-path: inset({scrollY}px -2000px -2000px)"
		aria-hidden="true"
	>
		<path d={strap} class="band" />
		<path d={strap} class="sheen" />
	</svg>

	<!-- svelte-ignore a11y_no_static_element_interactions (dragging is only for fun) -->
	<div
		class="badge"
		class:held
		style="transform: translate(-50%, 0) translate({x}px, {y}px) rotate({-angle}rad)"
		{onpointerdown}
		{onpointermove}
		onpointerup={release}
		onpointercancel={release}
		onlostpointercapture={(e) => e.target === e.currentTarget && release()}
	>
		<span class="clip"></span>
		<div class="flipper" class:flipped>
			<div class="card" inert={flipped}>
				<span class="slot well"></span>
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
				<span class="slot well"></span>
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
		--strap: #fff;
		--strap-edge: #c3cddc;
		--clip: #d3dbe7;
		position: relative;
		z-index: 10;
		width: var(--w);
		height: calc(var(--w) * 1.36 + 18px);
	}

	:global(.dark) .stage {
		--strap: #43526f;
		--strap-edge: #2c3850;
		--clip: #55658a;
	}

	@media (width >= 64rem) {
		.stage {
			--w: 310px;
		}
	}

	.strap {
		position: absolute;
		left: 50%;
		overflow: visible;
		pointer-events: none;
	}

	.strap path {
		fill: none;
		stroke: var(--strap-edge);
		stroke-width: 24;
	}

	.strap .sheen {
		stroke: var(--strap);
		stroke-width: 19;
	}

	.badge {
		position: absolute;
		left: 50%;
		top: 0;
		width: var(--w);
		padding-top: 18px;
		transform-origin: 50% 0;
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

	.clip {
		position: absolute;
		left: 50%;
		top: -10px;
		z-index: 1;
		width: 36px;
		height: 48px;
		margin-left: -18px;
		border-radius: 12px;
		background: var(--clip);
		box-shadow: var(--shadow-small);
	}

	.card {
		-webkit-backface-visibility: hidden;
		backface-visibility: hidden;
		padding: 46px 20px 24px;
		border-radius: 42px;
		background: var(--clay);
		box-shadow: var(--shadow-slab);
	}

	.slot {
		position: absolute;
		left: 50%;
		top: 14px;
		width: 72px;
		height: 14px;
		margin-left: -36px;
		border-radius: 99px;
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
