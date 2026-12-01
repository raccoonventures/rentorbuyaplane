import Link from "next/link";

const navigation = [
	{ name: "About", href: "/about" },
	{ name: "Contact", href: "/contact" },
	{ name: "Terms", href: "/terms" },
	{ name: "Privacy", href: "/privacy" },
];

export default function Footer() {
	return (
		<footer className="pt-12">
			<div className="mx-auto grid max-w-7xl grid-flow-row items-center px-6 md:flex md:grid-flow-row md:items-center md:justify-end lg:px-8">
				{/* The team's other sites. Same order on every site: ClearMETAR, TrimCarbon, RentOrBuyAPlane, safety-briefing.com. */}
				<div className="flex flex-wrap justify-center gap-x-6 gap-y-1 md:order-2">
					<Link
						href="https://clearmetar.com"
						className="text-xs leading-5 text-zinc-500 hover:text-zinc-200"
					>
						Decode METARs and TAFs
					</Link>
					<Link
						href="https://trimcarbon.com"
						className="text-xs leading-5 text-zinc-500 hover:text-zinc-200"
					>
						Offset your flights&apos; carbon emissions
					</Link>
					<Link
						href="https://safety-briefing.com/en"
						className="text-xs leading-5 text-zinc-500 hover:text-zinc-200"
					>
						General Aviation Safety Briefing
					</Link>
				</div>
			</div>
			<div className="mx-auto grid max-w-7xl grid-flow-row items-center px-6 py-4 md:flex md:grid-flow-row md:items-center md:justify-between lg:px-8">
				<div className="flex justify-center space-x-6 md:order-2">
					{navigation.map((item) => (
						<div key={item.name} className="">
							<Link
								href={item.href}
								className="text-xs leading-5 text-zinc-500 hover:text-zinc-200"
							>
								{item.name}
							</Link>
						</div>
					))}
				</div>
				<div className="md:order-1">
					<p className="text-center text-xs leading-5 text-zinc-500">
						&copy; 2024-{new Date().getFullYear()}{" "}
						<Link href="https://raccoonv.com">Raccoon Ventures, Inc.</Link> All rights
						reserved.
					</p>
				</div>
			</div>
		</footer>
	);
}
