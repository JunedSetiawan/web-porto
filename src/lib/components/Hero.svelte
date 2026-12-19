<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { expoOut } from 'svelte/easing';
	import Icon from './Icon.svelte';
	import { profile, roles, skills, socials } from '#lib/data.ts';

	let roleIndex = $state(0);

	onMount(() => {
		const id = setInterval(() => (roleIndex = (roleIndex + 1) % roles.length), 2800);
		return () => clearInterval(id);
	});
</script>

<section id="hero" class="relative flex min-h-svh flex-col justify-center pt-28 pb-12">
	<div class="container-x grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
		<!-- Copy -->
		<div>
			<p
				class="well inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-bold text-muted"
				data-reveal
			>
				<span class="size-2.5 shrink-0 rounded-full bg-live"></span>
				Currently at Iconix Software · open to work & freelance
			</p>

			<h1 class="mt-5 font-semibold" data-reveal style="--d: 100ms">
				<span class="block text-2xl font-medium text-muted sm:text-3xl">Hi, I'm</span>
				<span class="mt-1 block text-5xl leading-[1.02] sm:text-7xl">
					Juned <span class="text-accent sm:block">Setiawan Suyadi</span>
				</span>
			</h1>

			<div class="mt-5 text-xl text-muted sm:text-2xl" data-reveal style="--d: 200ms">
				<p>Laravel web development enthusiast & full-stack developer building</p>
				<p class="grid min-h-[2lh] overflow-hidden font-extrabold text-fg sm:min-h-[1lh]">
					{#key roleIndex}
						<span
							class="col-start-1 row-start-1"
							in:fly={{ y: '100%', duration: 700, easing: expoOut }}
							out:fly={{ y: '-100%', duration: 700, easing: expoOut }}
						>
							{roles[roleIndex]}
						</span>
					{/key}
				</p>
			</div>

			<p class="mt-4 max-w-xl text-lg text-pretty text-muted" data-reveal style="--d: 300ms">
				Skilled Laravel developer with a background in web application development and a passion for
				creating efficient and innovative solutions — experienced in database design, teamwork, and
				continuously learning the latest technology.
			</p>

			<div
				class="mt-7 flex flex-wrap items-center gap-4"
				data-reveal-instant
				data-reveal
				style="--d: 400ms"
			>
				<a href="#portfolio" class="btn btn-primary clay-press">View my work</a>
				<a href="#contact" class="btn btn-soft clay-press">Get in touch</a>
				<div class="flex gap-3">
					{#each socials as social (social.label)}
						<a
							href={social.href}
							target={social.href.startsWith('http') ? '_blank' : undefined}
							rel="noopener noreferrer"
							class="icon-btn clay-press"
							aria-label={social.label}
						>
							<Icon name={social.icon} class="size-5" />
						</a>
					{/each}
				</div>
			</div>
		</div>

		<!-- Portrait: the cut-out photo rises out of a clay block -->
		<div
			class="relative mx-auto w-full max-w-72 sm:max-w-84 lg:max-w-none"
			data-reveal="scale"
			style="--d: 200ms"
		>
			<div class="relative">
				<div class="clay tone-sky absolute inset-x-0 top-[16%] bottom-0 rounded-[56px]!"></div>
				<div class="relative overflow-hidden rounded-b-[56px]">
					<img
						src={profile.photo}
						alt={profile.name}
						width="1024"
						height="1024"
						class="aspect-square w-full object-cover"
						fetchpriority="high"
					/>
				</div>
			</div>
			<p
				class="clay-sm relative mx-auto -mt-7 flex w-fit items-center gap-2 rounded-full! px-5 py-3 font-extrabold"
			>
				<Icon name="map-pin" class="size-5 text-accent" strokeWidth={2.25} />
				{profile.location}
			</p>
		</div>
	</div>

	<!-- Tech marquee -->
	<div class="container-x mt-16" data-reveal style="--d: 500ms">
		<h2 class="text-center text-lg font-semibold text-muted">Technologies I work with</h2>
		<div
			class="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] py-6"
		>
			{#each [0, 1] as copy (copy)}
				<ul
					class="flex shrink-0 animate-marquee items-center gap-5 pr-5 group-hover:[animation-play-state:paused]"
					aria-hidden={copy === 1}
				>
					{#each skills as skill (skill.name)}
						<li
							class="clay-sm flex items-center gap-2.5 rounded-full! px-5 py-3 font-bold whitespace-nowrap"
						>
							<img
								src={skill.icon}
								alt=""
								class="size-6 object-contain {skill.invertDark ? 'dark:invert' : ''}"
								loading="lazy"
							/>
							{skill.name}
						</li>
					{/each}
				</ul>
			{/each}
		</div>
	</div>
</section>
