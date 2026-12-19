<script lang="ts">
	import { profile, socials } from '#lib/data.ts';

	const links = [
		{ label: profile.email, href: `mailto:${profile.email}` },
		{ label: profile.whatsapp.display, href: profile.whatsapp.url },
		...socials.filter((s) => s.label !== 'Email').reverse()
	];
</script>

<section id="contact" class="section px-3 pb-3 md:px-6 md:pb-8">
	<div
		class="mx-auto max-w-[1120px] rounded-[36px] bg-(--panel) px-6 py-10 text-white md:rounded-[48px] md:px-14 md:pt-14 md:pb-9"
		style="box-shadow: var(--shadow-panel)"
	>
		<div
			class="flex flex-col items-start gap-7 md:flex-row md:items-center md:justify-between md:gap-12"
			data-reveal
		>
			<div>
				<h2
					class="text-[32px] leading-[1.15] font-extrabold tracking-[-0.03em] text-balance md:text-[44px]"
				>
					Let's build something great together
				</h2>
				<p class="mt-3 text-pretty md:text-lg">
					I'm always excited to discuss new projects and opportunities.
				</p>
			</div>
			<a href="mailto:{profile.email}" class="btn press shrink-0 fill-primary">Send an email</a>
		</div>

		<footer
			class="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] font-medium md:mt-12 md:gap-x-8"
		>
			{#each links as link (link.label)}
				<a
					href={link.href}
					target={link.href.startsWith('http') ? '_blank' : undefined}
					rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
					class="link py-1">{link.label}</a
				>
			{/each}
			<p class="mt-3 w-full lg:mt-0 lg:ml-auto lg:w-auto">
				© {new Date().getFullYear()}
				{profile.fullName}
			</p>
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
