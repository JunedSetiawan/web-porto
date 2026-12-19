<script lang="ts">
	import './layout.css';
	import { onMount } from 'svelte';
	import Header from '#lib/components/Header.svelte';
	import favicon from '#lib/assets/favicon.svg';

	let { children } = $props();

	onMount(() => {
		// Scroll reveal: any element with [data-reveal] fades/slides in once it enters the viewport.
		const io = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					entry.target.classList.add('revealed');
					io.unobserve(entry.target);
				}
			},
			{ rootMargin: '0px 0px -8% 0px' }
		);
		const scan = () =>
			document.querySelectorAll('[data-reveal]:not(.revealed)').forEach((el) => io.observe(el));
		scan();
		const mo = new MutationObserver(scan);
		mo.observe(document.body, { childList: true, subtree: true });

		return () => {
			io.disconnect();
			mo.disconnect();
		};
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Header />
<main>
	{@render children()}
</main>
