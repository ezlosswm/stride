<script lang="ts">
	import { User, Heart, Compass } from '@lucide/svelte';
	import { Button } from './ui/button';

	const footerNavigationLinks = [
		{
			title: 'Discover',
			href: '/discover',
			icon: Compass
		},
		{
			title: 'Collection',
			href: '/collections',
			icon: Heart
		},
		{
			title: 'Profile',
			href: '/profile',
			icon: User
		}
	];
</script>

<nav class="fixed bottom-0 z-50 h-20 w-full border-t border-border bg-muted sm:hidden">
	<ul class="flex h-full items-center justify-around bg-background/60">
		{#each footerNavigationLinks as link (link.title)}
			<li>
				<Button variant="ghost" href={link.href} class="flex flex-col items-center gap-1">
					<link.icon class="size-5" />
					<span class="text-xs">{link.title}</span>
				</Button>
			</li>
		{/each}
	</ul>
</nav>
