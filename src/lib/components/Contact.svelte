<script lang="ts">
	import { profile, socials } from '#lib/data.ts';

	const links = [
		{ label: profile.email, href: `mailto:${profile.email}` },
		{ label: profile.whatsapp.display, href: profile.whatsapp.url },
		...socials.filter((s) => s.label !== 'Email').reverse()
	];
</script>

<section id="contact" class="section px-3 pb-3 md:px-6 md:pb-6">
	<div
		class="mx-auto max-w-[1392px] rounded-[40px] bg-(--panel) px-6 pt-16 pb-10 text-center text-white md:rounded-[64px] md:px-16 md:pt-28 md:pb-12"
		style="box-shadow: var(--shadow-panel)"
	>
		<h2
			class="text-[40px] leading-[1.08] font-extrabold tracking-[-0.035em] text-balance md:text-[clamp(56px,6.4vw,92px)] md:leading-[1.04]"
			data-reveal
		>
			Let's build something <span class="md:block">great together</span>
		</h2>
		<p class="mx-auto mt-6 max-w-xl text-lg text-pretty md:text-[21px]" data-reveal>
			I'm always excited to discuss new projects and opportunities.
		</p>
		<div class="mt-8" data-reveal>
			<a href="mailto:{profile.email}" class="btn press fill-primary">Send an email</a>
		</div>

		<footer
			class="mx-auto mt-16 flex max-w-[1120px] flex-col items-center gap-4 text-[15px] font-medium md:mt-24 md:flex-row md:flex-wrap md:justify-between"
		>
			{#each links as link (link.label)}
				<a
					href={link.href}
					target={link.href.startsWith('http') ? '_blank' : undefined}
					rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
					class="link py-1">{link.label}</a
				>
			{/each}
			<p>© {new Date().getFullYear()} {profile.fullName}</p>
		</footer>
	</div>
</section>

<style>
	section {
		--shadow-panel:
			0 28px 56px rgb(var(--shade) / 0.24), inset -14px -20px 36px rgb(5 14 34 / 0.42),
			inset 14px 16px 32px rgb(255 255 255 / 0.16);
	}

	:focus-visible {
		outline-color: #fff;
	}
</style>
