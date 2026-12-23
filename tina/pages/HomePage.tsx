import { tinaField, useTina } from "tinacms/dist/react";
import type { PageQuery, PageQueryVariables } from "../__generated__/types";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import type { Bay } from "../../src/lib/bays";

type Props = {
	variables: PageQueryVariables;
	data: PageQuery;
	query: string;
	bays: Bay[];
}

const HomePage = (props: Props) => {
	const { data } = useTina({
		query: props.query,
		variables: props.variables,
		data: props.data,
	})

	const page = data.page;

	return (
		<main className="full">
			<section className="hero">
				<div className="wrap hero-grid">
					<div>
						<h1 data-tina-field={tinaField(page, "title")}>{page.title}</h1>
						<p className="lead-text" data-tina-field={tinaField(page, "tagline")}>{page.tagline}</p>
						<div className="actions">
							<a className="btn-main" href="#tour">Request a tour</a>
							<a className="btn-line" href="#bays">See the two bays</a>
						</div>
					</div>
					<img src={page.heroImage || ""} alt="Overhead crane and the open length of Bay 7" data-tina-field={tinaField(page, "heroImage")} />
				</div>
			</section>
			<section className="wrap section" id="bays">
				<h2>Two bays for lease</h2>
				<div className="bay-cards">
					{props.bays.map((bay) => (
						<a className="bay-card" href={`/space/${bay.id}/`} key={bay.id}>
							<img src={bay.heroImage || ""} alt={`Inside ${bay.title}`} />
							<div>
								<h3>{bay.title}</h3>
								<p>{bay.tagline}</p>
								<dl>
									{["Cranes", "Hook height", "Truck doors"].map((k) => (
										<div key={k}><dt>{k}</dt><dd>{bay.specs[k]}</dd></div>
									))}
								</dl>
								<span className="more">See {bay.title} specifications</span>
							</div>
						</a>
					))}
				</div>
			</section>
			<section className="wrap section park">
				<div data-tina-field={tinaField(page, "body")}>
					<TinaMarkdown content={page.body} />
					<a href="/location/">Map and truck directions</a>
				</div>
				<dl className="facts">
					{page.keyFacts?.map((f, i) => (
						<div key={i} data-tina-field={f ? tinaField(f) : undefined}><dd>{f?.value}</dd><dt>{f?.label}</dt></div>
					))}
				</dl>
			</section>
		</main>
	)
}

export default HomePage;
