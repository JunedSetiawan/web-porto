<script lang="ts">
	import { onMount } from 'svelte';

	let { words }: { words: string[] } = $props();

	let index = $state(0);
	// null = the whole word, which is also what is rendered on the server
	let length = $state<number | null>(null);
	let typing = $state(false);

	const text = $derived(words[index].slice(0, length ?? undefined));

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		let timer: ReturnType<typeof setTimeout>;
		let erasing = true;

		function step() {
			const word = words[index];
			const at = length ?? word.length;
			typing = true;

			if (erasing && at > 0) {
				length = at - 1;
				timer = setTimeout(step, 22);
			} else if (erasing) {
				erasing = false;
				index = (index + 1) % words.length;
				timer = setTimeout(step, 260);
			} else if (at < word.length) {
				length = at + 1;
				timer = setTimeout(step, 48);
			} else {
				erasing = true;
				typing = false;
				timer = setTimeout(step, 2000);
			}
		}

		timer = setTimeout(step, 2200);
		return () => clearTimeout(timer);
	});
</script>

<span class="sr-only">{words.join(', ')}</span>
<span aria-hidden="true"
	>{text}<span
		class="ml-0.5 inline-block h-[1.05em] w-[3px] translate-y-[0.18em] rounded-full bg-primary {typing
			? ''
			: 'animate-[blink_0.9s_steps(1)_infinite]'}"
	></span></span
>
