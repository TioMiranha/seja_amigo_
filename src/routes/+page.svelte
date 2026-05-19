<script>
	const primaryLinks = [
		{
			label: 'Internet',
			href: 'https://www.sejaamigo.com.br/internet',
			children: [
				['Internet', 'https://www.sejaamigo.com.br/internet'],
				['Gamer', 'https://www.sejaamigo.com.br/gamer'],
				['Amigo Rural', 'https://www.sejaamigo.com.br/amigo-rural'],
				['Para sua Empresa', 'https://www.sejaamigo.com.br/negocios']
			]
		},
		['Câmera', 'https://www.sejaamigo.com.br/camera-2-0'],
		['TV & Streaming', 'https://www.sejaamigo.com.br/tv-streaming'],
		['Fixo', 'https://www.sejaamigo.com.br/amigofone'],
		['Móvel', 'https://www.sejaamigo.com.br/movel']
	];

	const secondaryLinks = [
		{
			label: 'Aplicativos',
			children: [
				['Como Logar', 'https://www.sejaamigo.com.br/como-logar'],
				['Assinante', 'https://www.sejaamigo.com.br/app-amigo'],
				['Amigo Multi', 'https://amigomulti.com.br/'],
				['Apple TV', 'https://www.sejaamigo.com.br/apple-tv'],
				['Disney+', 'https://www.sejaamigo.com.br/disneyplus'],
				['HBO Max', 'https://www.sejaamigo.com.br/hbomax'],
				['Deezer', 'https://www.sejaamigo.com.br/deezer']
			]
		},
		{
			label: 'Atendimento',
			children: [
				['2ª Via boleto', 'https://portal.sejaamigo.com.br/segunda-via-rapida'],
				['Área do cliente', 'https://portal.sejaamigo.com.br/'],
				['App Amigo', 'https://www.sejaamigo.com.br/app-amigo'],
				['Documentos legais', 'https://www.sejaamigo.com.br/documentos-legais']
			]
		},
		{
			label: 'A Amigo',
			children: [
				['Quem somos', 'https://www.sejaamigo.com.br/quem-somos'],
				['Unidades Amigo', 'https://www.sejaamigo.com.br/unidades-amigo'],
				['Trabalhe Conosco', 'https://vagasbrasiltecpar.gupy.io/'],
				['Blog Home', 'https://www.sejaamigo.com.br/blog']
			]
		}
	];

	const gamerChoices = [
		{ label: 'EXITLAG', type: 'exitlag', subtext: '' },
		{ label: 'SKY+', type: 'sky', subtext: '' },
		{ label: 'DEEZER', type: 'deezer', subtext: '' }
	];

	const streamChoices = [
		{ label: 'HBO Max', type: 'hbo', subtext: 'Com anúncios' },
		{ label: 'Disney+', type: 'disney', subtext: 'Com anúncios' }
	];

	const digitalContents = [
		{ label: 'LEV', bg: '#e6332a' },
		{ label: 'BANCAH', bg: '#052450' },
		{ label: 'BOOKS', bg: '#44247a' }
	];

	const plans = [
		{
			speed: '600',
			price: '109',
			cents: ',90',
			fiber: '100% FIBRA',
			choices: gamerChoices
		},
		{
			speed: '600',
			price: '114',
			cents: ',90',
			fiber: '100% FIBRA',
			choices: streamChoices
		},
		{
			speed: '700',
			price: '129',
			cents: ',90',
			fiber: '100% FIBRA',
			choices: streamChoices
		}
	];

	const apps = [
		{
			title: 'Disney+',
			text: 'Os melhores filmes e séries do Star e esportes com a ESPN',
			image: '/disney-manoo.avif',
			href: 'https://www.sejaamigo.com.br/disneyplus'
		},
		{
			title: 'HBO Max',
			text: 'Drama, comédia, realities e muito mais',
			image: '/Max.avif',
			href: 'https://www.sejaamigo.com.br/hbomax'
		},
		{
			title: 'Deezer',
			text: 'Suas playlists favoritas sem parar',
			image: '/Deezer.avif',
			href: 'https://www.sejaamigo.com.br/deezer'
		}
	];

	const services = [
		['Internet', 'bi-wifi', 'https://www.sejaamigo.com.br/internet'],
		['Câmera', 'bi-camera-video', 'https://www.sejaamigo.com.br/camera-2-0'],
		['TV & Streaming', 'bi-tv', 'https://www.sejaamigo.com.br/tv-streaming'],
		['Fixo', 'bi-telephone', 'https://www.sejaamigo.com.br/amigofone'],
		['Móvel', 'bi-phone', 'https://www.sejaamigo.com.br/movel']
	];

</script>

<section class="bg-[#f3f5f8]">
	<div class="mx-auto flex max-w-6xl items-center justify-between gap-5 px-8 py-2">
		<div class="flex gap-2">
			<a
				href="https://www.sejaamigo.com.br/"
				class="rounded-lg bg-[#d9f5ff] px-4 py-2 text-sm font-semibold text-[#052450] transition hover:bg-[#bcefff]"
			>
				Para você
			</a>

			<a
				href="https://www.sejaamigo.com.br/negocios"
				class="rounded-lg bg-[#d9f5ff] px-4 py-2 text-sm font-semibold text-[#052450] transition hover:bg-[#bcefff]"
			>
				Para sua empresa
			</a>
		</div>

		<a
			href="https://api.whatsapp.com/send?phone=5508006454200"
			class="font-semibold text-[#052450]"
		>
			Suporte 24h | 0800 645 4200
		</a>

		<div class="flex items-center gap-5">
			<a
				href="https://portal.sejaamigo.com.br/segunda-via-rapida"
				class="rounded-full bg-[#00afdb] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#ff7a1a]"
			>
				2ª via do Boleto
			</a>

			<a href="https://www.facebook.com/amigointernet" aria-label="Facebook" class="text-[#052450]">
				<i class="bi bi-facebook text-xl"></i>
			</a>
			<a
				href="https://www.instagram.com/amigo_conexoesreais/"
				aria-label="Instagram"
				class="text-[#052450]"
			>
				<i class="bi bi-instagram text-xl"></i>
			</a>
			<a
				href="https://www.linkedin.com/company/gpsnet-provedor-de-acesso-redes-de-comunica-o-ltda/"
				aria-label="LinkedIn"
				class="text-[#052450]"
			>
				<i class="bi bi-linkedin text-xl"></i>
			</a>
		</div>
	</div>
</section>

<section class="bg-[#00afdb]">
	<div class="mx-auto flex max-w-7xl items-center gap-10 px-8 py-3">
		<img
			src="/logo-amigo-viva-conexoes.svg"
			alt="Amigo - Viva Conexões reais"
			class="h-10 w-auto max-w-[140px] shrink-0 bg-transparent object-contain"
		/>

		<nav class="flex flex-1 items-center justify-between gap-8 text-white">
			<div class="flex items-center gap-8 whitespace-nowrap">
				{#each primaryLinks as item (Array.isArray(item) ? item[0] : item.label)}
					{#if Array.isArray(item)}
						<a
							href={item[1]}
							rel="external"
							class="text-sm font-extrabold uppercase transition hover:text-[#052450]"
						>
							{item[0]}
						</a>
					{:else}
						<div class="group relative">
							<a
								href={item.href}
								rel="external"
								class="text-sm font-extrabold uppercase transition hover:text-[#052450]"
							>
								{item.label}
							</a>

							<div
								class="absolute top-full left-0 z-30 hidden w-52 rounded-md bg-white py-2 text-sm text-[#052450] shadow-xl group-hover:block"
							>
								{#each item.children as child (child[0])}
									<a href={child[1]} rel="external" class="block px-4 py-2 hover:bg-[#d9f5ff]"
										>{child[0]}</a
									>
								{/each}
							</div>
						</div>
					{/if}
				{/each}
			</div>

			<div class="h-10 border-r-2 border-white/45"></div>

			<div class="flex items-center gap-7 whitespace-nowrap">
				{#each secondaryLinks as item (item.label)}
					<div class="group relative">
						<button class="text-sm font-extrabold uppercase transition hover:text-[#052450]">
							{item.label}
						</button>

						<div
							class="absolute top-full left-0 z-30 hidden w-56 rounded-md bg-white py-2 text-sm text-[#052450] shadow-xl group-hover:block"
						>
							{#each item.children as child (child[0])}
								<a href={child[1]} rel="external" class="block px-4 py-2 hover:bg-[#d9f5ff]"
									>{child[0]}</a
								>
							{/each}
						</div>
					</div>
				{/each}

				<a
					href="https://portal.sejaamigo.com.br/"
					class="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#00afdb] transition hover:bg-[#052450] hover:text-white"
				>
					<i class="bi bi-box-arrow-in-right"></i>
					Área do cliente
				</a>
			</div>
		</nav>
	</div>
</section>

<section class="relative h-[430px] overflow-hidden bg-[#2262e8] sm:h-[540px] lg:h-[670px]">
	<img src="/hero-fundo.webp" alt="" class="absolute inset-0 h-full w-full object-cover" />

	<img
		src="/hero-amiguito.webp"
		alt="Amiguito segurando a bandeira do Brasil"
		class="absolute bottom-[-26px] left-[-92px] z-10 h-[106%] w-auto sm:left-[-52px] lg:left-8"
	/>

	<img
		src="/hero-chamada.webp"
		alt="Amigo torce junto com você"
		class="absolute top-0 right-[3%] z-0 w-[58vw] max-w-[700px] min-w-[310px] lg:right-[7%]"
	/>

	<div
		class="absolute right-[6%] bottom-4 z-30 flex w-[260px] flex-col items-center sm:right-[9%] sm:bottom-6 sm:w-[320px] lg:right-[17%] lg:bottom-5"
	>
		<div
			class="flex h-[114px] w-full items-center justify-center gap-6 bg-[#052450] px-6 text-white shadow-xl"
		>
			<div class="leading-none">
				<span class="text-6xl font-black tracking-tight sm:text-7xl">600</span>
				<span class="ml-1 align-top text-3xl font-black text-[#84e6ff]">+</span>
				<div class="mx-auto mt-[-4px] w-fit rounded bg-[#00afdb] px-2 text-sm font-bold uppercase">
					MEGA
				</div>
			</div>

			<div class="text-right">
				<p class="text-2xl font-black lowercase sm:text-3xl">globoplay</p>
				<p class="mt-2 rounded bg-white px-2 py-1 text-xs font-semibold text-[#052450]">
					Padrão com anúncios
				</p>
			</div>
		</div>

		<div
			class="flex h-[112px] w-[86%] items-end justify-center bg-[#00afdb] px-5 pb-4 text-white shadow-xl"
		>
			<span class="mr-2 mb-4 text-2xl">R$</span>
			<span class="text-7xl leading-none font-black tracking-tight sm:text-8xl">114</span>
			<span class="mb-5 ml-1 text-xl">,90*</span>
		</div>

		<a
			href="https://assine.sejaamigo.com.br/"
			class="mt-5 rounded-lg bg-[#ff7a1a] px-10 py-3 text-xl font-semibold text-white transition hover:bg-[#f26700]"
		>
			Comprar agora ›
		</a>

		<p class="mt-4 text-xs text-white">*Consulte condições de contratação.</p>
	</div>
</section>

<section class="bg-[#d9f5ff]">
	<div class="mx-auto flex max-w-7xl flex-col items-center px-6 pt-16">
		<div class="text-center text-[#052450]">
			<h2 class="text-4xl font-medium">
				Nós temos o <strong class="text-[#00afdb]">plano perfeito</strong> para você!
			</h2>

			<p class="mt-4 text-2xl text-[#052450]/80">Combos com serviços incríveis</p>
		</div>

		<div class="relative mt-10 w-full">
			<button
				aria-label="Plano anterior"
				class="absolute top-[210px] left-2 hidden h-16 w-16 items-center justify-center text-[#b8c9d2] transition hover:text-[#00afdb] lg:flex"
			>
				<i class="bi bi-chevron-left text-5xl"></i>
			</button>

			<div class="mx-auto grid max-w-[920px] grid-cols-3 gap-8">
				{#each plans as plan (plan.speed + plan.price)}
					<article class="mx-auto flex h-[455px] w-[280px] flex-col overflow-hidden rounded-[24px]">
						<div
							class="flex h-[210px] flex-col rounded-t-[24px] bg-gradient-to-b from-[#08a2ce] to-[#006fa6] px-5 pt-5 text-white"
						>
							<div class="flex items-start justify-between">
								<div class="leading-none">
									<div class="text-[54px] leading-[0.9] font-black tracking-normal">
										{plan.speed}
									</div>
									<p class="mt-1 text-[25px] leading-none font-light">
										MEGA
										<i class="bi bi-plus-circle-fill align-middle text-sm"></i>
									</p>
								</div>

								<div class="pt-1 text-right">
									<div class="flex items-start justify-end leading-none">
										<span class="mr-1 text-[28px] font-black">WiFi</span>
										<span class="text-[32px] leading-[0.9] font-black">6</span>
										<i class="bi bi-wifi ml-1 text-lg"></i>
									</div>
									<p class="mt-1 text-sm leading-none font-semibold">{plan.fiber}</p>
								</div>
							</div>

							<div
								class="relative z-10 mt-4 flex h-[80px] items-center justify-center gap-2 rounded-lg border border-white/90 px-2"
							>
								{#each plan.choices as option, optionIndex (option.label)}
									<div class="flex flex-col items-center justify-center">
										<div
											class={`flex h-[50px] w-[50px] items-center justify-center rounded-lg text-center font-black text-white shadow-sm ${
												option.type === 'sky'
													? 'bg-gradient-to-br from-[#05111c] via-[#be0036] to-[#07111f]'
													: option.type === 'deezer'
														? 'bg-[#05070d]'
														: option.type === 'disney'
															? 'bg-gradient-to-b from-[#071b37] to-[#00a99d]'
															: 'bg-[#05070d]'
											}`}
										>
											{#if option.type === 'exitlag'}
												<span class="text-[9px]">EXIT<span class="text-red-500">LAG</span></span>
											{:else if option.type === 'sky'}
												<span class="text-sm italic">SKY+</span>
											{:else if option.type === 'deezer'}
												<div class="flex flex-col items-center gap-1">
													<i class="bi bi-heart-fill text-xl text-[#9d2cff]"></i>
													<span class="text-[8px]">DEEZER</span>
												</div>
											{:else if option.type === 'hbo'}
												<span class="text-[11px] leading-none">HBO<br />max</span>
											{:else}
												<span class="text-[10px]">Disney+</span>
											{/if}
										</div>

										{#if option.subtext}
											<span class="mt-1 text-[6px] font-semibold text-white">{option.subtext}</span>
										{/if}
									</div>

									{#if optionIndex < plan.choices.length - 1}
										<span class="text-sm font-black text-white italic">OU</span>
									{/if}
								{/each}
							</div>
						</div>

						<div
							class="relative z-0 -mt-[20px] flex flex-1 flex-col items-center rounded-t-[24px] rounded-b-[24px] border border-[#00afdb] bg-white px-8 pt-4 pb-4 text-center"
						>
							<p class="text-sm font-black text-[#2c3540]">Conteúdos digitais inclusos</p>

							<div class="mt-3 flex items-center justify-center gap-4">
								{#each digitalContents as content (content.label)}
									<div
										class="flex h-10 w-10 flex-col items-center justify-center rounded-md bg-[#05070d] text-white"
									>
										{#if content.label === 'LEV'}
											<span class="text-[11px] font-black text-[#ff0b45]">LEV</span>
											<span class="text-[6px]">EDUCA</span>
										{:else if content.label === 'BANCAH'}
											<span class="text-2xl leading-none font-black text-[#00afdb]">A</span>
											<span class="text-[6px]">BANCAH</span>
										{:else}
											<span class="text-2xl leading-none font-black text-[#7437ff]">A</span>
											<span class="text-[6px]">BOOKS</span>
										{/if}
									</div>
								{/each}
							</div>

							<div class="mt-3 h-px w-full bg-[#00afdb]"></div>

							<div class="mt-3 flex items-center justify-center text-[#00a9d6]">
								<div class="mr-2 text-left leading-none">
									<p class="text-lg font-light">Por</p>
									<p class="text-2xl font-black">R$</p>
								</div>

								<span class="text-[58px] leading-none font-black tracking-normal">{plan.price}</span
								>
								<div class="ml-1 text-left leading-none">
									<p class="text-[26px] font-black">{plan.cents}</p>
									<p class="mt-1 text-lg font-light">/mês</p>
								</div>
							</div>

							<a
								href="https://assine.sejaamigo.com.br/"
								class="mt-auto flex h-[46px] w-full items-center justify-center rounded-full bg-[#ff3d0b] px-6 font-bold text-white transition hover:bg-[#f26700]"
							>
								Contratar Agora
							</a>
						</div>
					</article>
				{/each}
			</div>

			<button
				aria-label="Próximo plano"
				class="absolute top-[210px] right-2 hidden h-16 w-16 items-center justify-center text-[#b8c9d2] transition hover:text-[#00afdb] lg:flex"
			>
				<i class="bi bi-chevron-right text-5xl"></i>
			</button>

			<div class="mt-5 flex items-center justify-center gap-4">
				<span class="h-2 w-2 rounded-full bg-white"></span>
				<span class="h-2 w-2 rounded-full bg-white/80"></span>
				<span class="h-2 w-2 rounded-full bg-white/80"></span>
			</div>
		</div>

		<div class="mt-12 text-center">
			<h3 class="text-2xl font-extrabold text-[#052450]">Todos os planos Amigo têm</h3>

			<div class="mt-8 flex items-center justify-center gap-10">
				<p class="text-2xl font-light text-[#00afdb]">
					<i class="bi bi-check-circle-fill mr-2 text-[#ff7a1a]"></i>
					Instalação rápida
				</p>
				<p class="text-2xl font-light text-[#00afdb]">
					<i class="bi bi-check-circle-fill mr-2 text-[#ff7a1a]"></i>
					Roteador WI-FI incluso
				</p>
			</div>

			<p class="mt-6 text-sm font-light text-[#052450]">
				*Sujeito à análise e prazo de permanência de 12 meses
			</p>
			<p class="mt-1 text-sm font-light text-[#052450]">**Mediante análise.</p>

			<a
				href="https://assine.sejaamigo.com.br/"
				class="mt-7 inline-flex w-full max-w-3xl items-center justify-center rounded-2xl bg-[#052450] px-6 py-3 font-semibold text-white transition hover:bg-[#0057d9]"
			>
				<i class="bi bi-geo-alt-fill mr-4 text-xl text-[#00afdb]"></i>
				Consulte as ofertas disponíveis para a sua região
			</a>
		</div>

		<div
			class="mx-auto mt-16 flex w-full flex-col items-center justify-center rounded-t-2xl bg-[#eef2f6] px-6 py-16"
		>
			<div class="text-center text-[#052450]">
				<h2 class="text-4xl font-medium">
					Acesse os <strong class="text-[#00afdb]">aplicativos</strong> do seu plano
				</h2>
			</div>

			<div class="mt-10 grid w-full max-w-5xl grid-cols-3 gap-8">
				{#each apps as app (app.title)}
					<article class="flex h-[360px] flex-col gap-5 rounded-2xl bg-white px-5 py-5 shadow-md">
						<div class="h-[150px] w-full overflow-hidden rounded-lg">
							<img src={app.image} alt={app.title} class="h-full w-full object-cover" />
						</div>

						<div class="flex flex-1 flex-col">
							<h3 class="text-2xl font-black text-[#052450]">{app.title}</h3>
							<p class="mt-2 line-clamp-3 font-medium text-gray-600">{app.text}</p>
						</div>

						<a
							href={app.href}
							rel="external"
							class="w-fit rounded-full bg-[#ff7a1a] px-7 py-2 text-center font-semibold text-white transition hover:bg-[#f26700]"
						>
							Ver mais ›
						</a>
					</article>
				{/each}
			</div>

			<p class="mt-8 text-sm text-[#052450]/70">
				*Os aplicativos estão disponíveis de acordo com o plano escolhido.
			</p>
		</div>
	</div>
</section>

<section class="relative overflow-hidden bg-[#052450]">
	<img src="/bg-servicos.png" alt="" class="absolute inset-0 h-full w-full object-cover" />

	<div class="relative z-10 mx-auto min-h-[979px] max-w-[1187px] px-6 pt-[132px]">
		<div class="flex items-start justify-between gap-10">
			<div class="max-w-[360px] text-white">
				<h2 class="text-[36px] leading-[1.12] font-medium tracking-normal">
					Quem tem <strong class="font-extrabold">Amigo</strong>,<br />
					tem <strong class="font-extrabold">tudo!</strong>
				</h2>

				<svg class="mt-10 h-[30px] w-16" viewBox="0 0 64 30" aria-hidden="true">
					<path
						fill="#00AFDB"
						d="M50.095.588c0 2.17-3.18 13.163-18.297 13.163S13.488 2.76 13.488.588H0C0 12.284 10.1 29.59 31.785 29.59S63.583 12.284 63.583.587z"
					/>
				</svg>
			</div>

			<div class="flex items-start gap-7">
				{#each services as service, serviceIndex (service[0])}
					<a
						href={service[2]}
						rel="external"
						class="group flex w-[92px] flex-col items-center gap-3"
					>
						<span
							class={`flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 border-[#84e6ff] text-[#84e6ff] transition group-hover:bg-[#84e6ff]/10 ${serviceIndex === 1 ? 'bg-[#84e6ff]/10' : ''}`}
						>
							<i class={`bi ${service[1]} text-[34px]`}></i>
						</span>
						<span
							class="text-center text-sm leading-tight font-extrabold tracking-normal text-[#84e6ff] uppercase"
						>
							{service[0]}
						</span>
					</a>
				{/each}
			</div>
		</div>

		<div class="relative mt-[67px] h-[493px] overflow-hidden rounded-[10px]">
			<a href="https://www.sejaamigo.com.br/camera-2-0" class="absolute inset-0">
				<img
					src="/amigo-camera-banner.png"
					alt="Amigo Câmera"
					class="h-full w-full object-cover object-center"
				/>
			</a>

			<div
				class="absolute inset-y-0 left-0 w-[42%] bg-gradient-to-r from-[#052450]/75 to-transparent"
			></div>

			<div class="absolute top-14 left-[61px] flex max-w-[305px] flex-col items-start text-white">
				<div class="flex h-[81px] w-[70px] items-center justify-center rounded-b-full bg-[#00afdb]">
					<i class="bi bi-camera-video text-4xl text-white"></i>
				</div>

				<h3 class="mt-10 text-[35px] leading-tight font-extrabold tracking-normal">Amigo Câmera</h3>

				<p class="mt-6 text-xl leading-[1.3] font-medium tracking-normal">
					Veja o que acontece na sua casa em tempo real, de forma prática e rápida.
				</p>

				<a
					href="https://www.sejaamigo.com.br/camera-2-0"
					class="mt-10 inline-flex h-[42px] w-[242px] items-center justify-center rounded-full bg-[#ff7a1a] text-base font-bold text-white transition hover:bg-[#f26700]"
				>
					Quero praticidade
					<i class="bi bi-arrow-right ml-3 text-xl"></i>
				</a>
			</div>

			<div class="absolute right-8 bottom-6 text-sm font-semibold text-white/90">1/1</div>
		</div>
	</div>
</section>
