<script lang="ts">
	import Icon from './Icon.svelte';
	import { navItems, profile, socials } from '#lib/data.ts';

	const year = new Date().getFullYear();
</script>

<footer class="mt-8">
	<div class="container-x pt-16 pb-8">
		<div class="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
			<div class="max-w-sm">
				<img src="/logo.png" alt="Juned Setiawan" class="h-8 w-auto" />
				<p class="mt-5 text-muted">
					Software engineer passionate about creating efficient and innovative web solutions.
				</p>
				<p class="mt-3 inline-flex items-center gap-1.5 text-sm text-subtle">
					<Icon name="map-pin" class="size-4" />
					{profile.location}
				</p>
			</div>

			<nav aria-label="Footer">
				<h2 class="text-lg font-semibold">Navigate</h2>
				<ul class="mt-4 grid grid-cols-2 gap-x-12 gap-y-2.5">
					{#each navItems as item (item.id)}
						<li>
							<a href="#{item.id}" class="text-muted transition-colors hover:text-fg"
								>{item.label}</a
							>
						</li>
					{/each}
				</ul>
			</nav>

			<div>
				<h2 class="text-lg font-semibold">Connect</h2>
				<div class="mt-4 flex gap-3">
					{#each socials as social (social.label)}
						<a
							href={social.href}
							target={social.href.startsWith('http') ? '_blank' : undefined}
							rel="noopener noreferrer"
							class="icon-btn clay-press"
							aria-label={social.label}
						>
							<Icon name={social.icon} class="size-[18px]" />
						</a>
					{/each}
				</div>
			</div>
		</div>

		<div
			class="mt-14 flex flex-col-reverse gap-4 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between"
		>
			<p>© {year} Juned Setiawan S · <span class="text-muted">Lazy Programmer</span></p>
			<a href="#hero" class="group inline-flex items-center gap-2 transition-colors hover:text-fg">
				Back to top
				<Icon name="arrow-up" class="size-4 transition-transform group-hover:-translate-y-0.5" />
			</a>
		</div>
	</div>
</footer>
