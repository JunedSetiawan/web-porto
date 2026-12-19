<script lang="ts">
	import Icon from './Icon.svelte';
	import { profile } from '#lib/data.ts';

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout>;

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(profile.email);
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 2000);
		} catch {
			location.href = `mailto:${profile.email}`;
		}
	}

	const channels = [
		{
			label: 'Email',
			value: profile.email,
			href: `mailto:${profile.email}`,
			icon: 'mail',
			tone: 'tone-rose'
		},
		{
			label: 'WhatsApp',
			value: profile.whatsapp.display,
			href: profile.whatsapp.url,
			icon: 'whatsapp',
			tone: 'tone-mint'
		},
		{
			label: 'Location',
			value: profile.location,
			href: undefined,
			icon: 'map-pin',
			tone: 'tone-sky'
		}
	] as const;
</script>

<section id="contact" class="section">
	<div class="container-x">
		<div
			class="clay tone-panel rounded-[44px]! px-6 py-16 text-center md:px-12 md:py-24"
			data-reveal
		>
			<h2
				class="mx-auto max-w-3xl text-4xl leading-[1.05] font-semibold text-balance sm:text-5xl md:text-7xl"
			>
				Let's build something great together.
			</h2>
			<p class="mx-auto mt-6 max-w-xl text-lg text-pretty">
				Ready to bring your ideas to life? I'm always excited to discuss new projects and
				opportunities.
			</p>

			<div class="mt-10 flex flex-wrap justify-center gap-4">
				<a href="mailto:{profile.email}" class="btn clay-press tone-butter">
					<Icon name="mail" class="size-5" strokeWidth={2.25} />
					Send an email
				</a>
				<button type="button" class="btn clay-press tone-white" onclick={copyEmail}>
					<Icon name={copied ? 'check' : 'copy'} class="size-5" strokeWidth={2.25} />
					<span aria-live="polite">{copied ? 'Copied!' : 'Copy email'}</span>
				</button>
			</div>
		</div>

		<div class="mt-8 grid gap-6 md:grid-cols-3">
			{#each channels as channel, i (channel.label)}
				<div data-reveal style="--d: {i * 100}ms">
					<svelte:element
						this={channel.href ? 'a' : 'div'}
						href={channel.href}
						target={channel.href?.startsWith('http') ? '_blank' : undefined}
						rel={channel.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
						class="clay flex h-full items-center gap-4 p-5 {channel.href ? 'clay-press' : ''}"
					>
						<span class="clay-sm grid size-13 shrink-0 place-items-center {channel.tone}">
							<Icon name={channel.icon} class="size-5" strokeWidth={2} />
						</span>
						<span class="min-w-0 grow">
							<span class="block text-sm text-subtle">{channel.label}</span>
							<span class="block font-extrabold wrap-anywhere">{channel.value}</span>
						</span>
					</svelte:element>
				</div>
			{/each}
		</div>
	</div>
</section>
