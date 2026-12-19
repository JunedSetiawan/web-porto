<script lang="ts">
	let {
		title,
		highlight,
		description
	}: {
		title: string;
		highlight?: string;
		description?: string;
	} = $props();
</script>

<div class="mb-12 max-w-3xl md:mb-16" data-reveal>
	<h2 class="text-4xl leading-[1.08] font-semibold text-balance md:text-6xl">
		{title}
		{#if highlight}<span class="text-accent">{highlight}</span>{/if}
	</h2>
	{#if description}
		<p class="mt-5 max-w-2xl text-lg text-pretty text-muted">{description}</p>
	{/if}
</div>
