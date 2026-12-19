<script lang="ts">
	import Icon from './Icon.svelte';
	import SectionHeading from './SectionHeading.svelte';
	import { countUp } from '#lib/actions.ts';
	import { profile, stats, values } from '#lib/data.ts';

	const tones = ['tone-sky', 'tone-rose', 'tone-butter', 'tone-mint'];
</script>

<section id="about" class="section">
	<div class="container-x">
		<SectionHeading title="Turning ideas into" highlight="reliable web products." />

		<div class="grid gap-12 lg:grid-cols-12 lg:gap-16">
			<div class="space-y-6 text-lg leading-relaxed text-muted lg:col-span-7">
				<p class="text-xl text-pretty text-fg md:text-2xl md:leading-snug" data-reveal>
					Hi, I'm {profile.name} — a Full-Stack Developer based in {profile.location}, currently
					working at Iconix Software. I'm a graduate of Politeknik Elektronika Negeri Surabaya in
					Informatics Engineering, with a GPA of 3.61.
				</p>
				<p data-reveal style="--d: 100ms">
					At Iconix, I led the Laravel 12 rebuild of a multi-branch beauty clinic management SaaS —
					migrating legacy data, building modules from the front desk to cashier, pharmacy, and
					finance, integrating services like SatuSehat, Accurate, payment gateways, and WhatsApp,
					and automating deployments across multiple servers.
				</p>
				<p data-reveal style="--d: 200ms">
					My journey began with a fascination for computers, which grew into a passion for building
					reliable, efficient digital products. With over two years of professional and freelance
					experience, I enjoy collaborating with teams, picking up new technologies, and turning
					ideas into software people actually use.
				</p>
			</div>

			<dl class="grid grid-cols-2 gap-4 self-start sm:gap-5 lg:col-span-5">
				{#each stats as stat, i (stat.label)}
					<div data-reveal="scale" style="--d: {i * 90}ms">
						<div class="clay h-full p-6 {tones[i]}">
							<dt class="sr-only">{stat.label}</dt>
							<dd>
								<span class="font-display text-5xl font-semibold md:text-6xl">
									<span use:countUp={stat.value}>{stat.value}</span><span>{stat.suffix}</span>
								</span>
								<span class="mt-1 block font-bold">{stat.label}</span>
							</dd>
						</div>
					</div>
				{/each}
			</dl>
		</div>

		<div class="mt-20">
			<h3 class="mb-6 text-2xl font-semibold" data-reveal>Core values</h3>
			<div class="grid gap-6 md:grid-cols-3">
				{#each values as value, i (value.title)}
					<div data-reveal style="--d: {i * 120}ms">
						<article class="clay h-full p-7">
							<div class="clay-sm grid size-14 place-items-center {tones[i]}">
								<Icon name={value.icon} class="size-6" strokeWidth={2} />
							</div>
							<h4 class="mt-6 text-xl font-semibold">{value.title}</h4>
							<p class="mt-2 text-muted">{value.text}</p>
						</article>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
