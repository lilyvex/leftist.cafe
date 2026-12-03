<script>
	import Header from '$lib/components/Header.svelte';
	import Navbar from '$lib/components/Navbar.svelte';
	import { FontAwesomeIcon } from '@fortawesome/svelte-fontawesome';
	import {
		faCodeberg,
		faGithub,
		faGitAlt,
		faMastodon,
		faSoundcloud,
		faYoutube
	} from '@fortawesome/free-brands-svg-icons';
	import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>leftist.cafe | Home</title>
</svelte:head>

<main class="mx-auto min-h-dvh w-full max-w-3xl px-4 py-4">
	<Navbar />
	<div class="mx-auto max-w-[90%] text-justify">
		<section>
			<Header size={3} id="hi-im-lily">
				Hi, I'm Lily <span class="whitespace-nowrap text-sm font-normal text-gray-300 md:text-base"
					>(she/her)</span
				>
			</Header>
			<p>
				I have a lot of hobbies and interests. This website mainly covers my software, music, and
				political science works. The <b>Projects</b> section of this site is currently under construction.
			</p>
		</section>

		<section class="mt-4">
			<Header size={4} id="music">Music</Header>
			<p>
				I've been making music since around 2016, with varying styles, genres, and artist names
				throughout. As of writing (November, 2026), my focus is on indie electronic, grunge, and
				experimental rock. Most of my music has not been posted publicly since I have a hard time
				considering my projects to be complete.
			</p>
			<p class="mt-2">My music is available in the following places:</p>
			<ul class="my-3 list-none ps-0">
				<li>
					<a href="https://www.youtube.com/@luxzi">
						<span class="me-2" aria-hidden="true"><FontAwesomeIcon icon={faYoutube} /></span>YouTube
						— l1ly
					</a>
				</li>
				<li>
					<a href="https://soundcloud.com/z0mgirl">
						<span class="me-2" aria-hidden="true">
							<FontAwesomeIcon icon={faSoundcloud} />
						</span>Soundcloud — zombgirl
					</a>
				</li>
			</ul>
		</section>

		<section class="mt-4">
			<Header size={4} id="software">Software</Header>
			<p>
				I mostly contribute to existing software instead of writing my own. My primary experience is
				in systems languages like C, C++, and Rust. With some experience in web technologies and
				higher level languages such as Go.
			</p>
			<p class="mt-2">Places where you can find my software and contributions:</p>
			<ul class="my-3 list-none ps-0">
				<li>
					<a href="https://github.com/lilyvex">
						<span class="me-2" aria-hidden="true"><FontAwesomeIcon icon={faGithub} /></span>GitHub
					</a>
				</li>
				<li>
					<a href="https://codeberg.org/lilyvex">
						<span class="me-2" aria-hidden="true">
							<FontAwesomeIcon icon={faCodeberg} />
						</span>Codeberg
					</a>
				</li>
				<li>
					<a href="https://git.gay/lilyv">
						<span class="me-2" aria-hidden="true"><FontAwesomeIcon icon={faGitAlt} /></span>Git.Gay
					</a>
				</li>
			</ul>
		</section>

		<section class="mt-4">
			<Header size={4} id="political-science">Political Science</Header>
			<p>
				I'm sure you can already tell from the domain of this website that I have an interest in
				political activism. I primarily study Marxism and Leninism, often called Marxism-Leninism. I
				publish political articles, and other things, on the <a href={resolve('/blog')}><b>Blog</b></a> section of this site. Trans rights
				are human rights.
			</p>
		</section>

		<section class="mt-4">
			<Header size={4} id="contact">Contact</Header>
			<p>You can contact me in the following ways:</p>
			<ul class="my-3 list-none ps-0">
				<li>
					<a href="mailto:luxzi@pm.me">
						<span class="me-2" aria-hidden="true"><FontAwesomeIcon icon={faEnvelope} /></span>E-mail
					</a>
				</li>
				<li>
					<a rel="me" href="https://transfem.social/@lilyv">
						<span class="me-2" aria-hidden="true">
							<FontAwesomeIcon icon={faMastodon} />
						</span>Mastodon / Fediverse
					</a>
				</li>
			</ul>
		</section>
	</div>
</main>
