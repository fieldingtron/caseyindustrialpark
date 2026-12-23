import React from 'react';
import { tinaField, useTina } from "tinacms/dist/react";
import type { BlogQuery, BlogQueryVariables } from '../__generated__/types';
import { TinaMarkdown } from 'tinacms/dist/rich-text'


type Props = {
	variables: BlogQueryVariables;
	data: BlogQuery;
	query: string;
}

export default function Bay(props: Props) {
	const { data } = useTina({
		query: props.query,
		variables: props.variables,
		data: props.data,
	})

	const blog = data.blog;

	const [modalSrc, setModalSrc] = React.useState("");
	const [modalAlt, setModalAlt] = React.useState("");
	const modalRef = React.useRef<HTMLDivElement>(null);
	const bsModalRef = React.useRef<any>(null);

	React.useEffect(() => {
		if (typeof window !== 'undefined' && (window as any).bootstrap && modalRef.current) {
			bsModalRef.current = new (window as any).bootstrap.Modal(modalRef.current);
		}
	}, []);

	const handleImageClick = (src: string, alt: string) => {
		setModalSrc(src);
		setModalAlt(alt);
		if (bsModalRef.current) {
			bsModalRef.current.show();
		}
	};

	const handleArticleClick = (e: React.MouseEvent<HTMLElement>) => {
		const target = e.target as HTMLElement;
		if (target.tagName === 'IMG') {
			e.preventDefault();
			const img = target as HTMLImageElement;
			handleImageClick(img.src, img.alt);
		}
	};

	return (
		<article className="wrap wide" onClick={handleArticleClick}>
			<style>{`
				article img {
					cursor: pointer;
					transition: transform 0.2s;
				}
				article img:hover {
					transform: scale(1.02);
				}
			`}</style>
			<header className="bay-head">
				<div>
					<h1 data-tina-field={tinaField(blog, "title")}>{blog.title}</h1>
					<p className="lead-text" data-tina-field={tinaField(blog, "tagline")}>{blog.tagline}</p>
					<p className="availability" data-tina-field={tinaField(blog, "availability")}>{blog.availability}</p>
					<div className="actions">
						<a className="btn-main" href="#tour">Request a tour</a>
						<button type="button" className="btn-line" onClick={() => window.print()}>Print spec sheet</button>
					</div>
				</div>
				{blog.heroImage && <img src={blog.heroImage} alt={`Inside ${blog.title}`} />}
			</header>
			<dl className="facts">
				{blog.keyFacts?.map((f, i) => (
					<div key={i} data-tina-field={f ? tinaField(f) : undefined}><dd>{f?.value}</dd><dt>{f?.label}</dt></div>
				))}
			</dl>
			<h2>Specifications</h2>
			<div className="spec-groups">
				{blog.specs?.map((g, i) => (
					<table className="specs" key={i} data-tina-field={g ? tinaField(g) : undefined}>
						<caption>{g?.heading}</caption>
						<tbody>
							{g?.rows?.map((r, j) => (
								<tr key={j}><th scope="row">{r?.label}</th><td>{r?.value}</td></tr>
							))}
						</tbody>
					</table>
				))}
			</div>
			<div data-tina-field={tinaField(blog, "body")}>
				<TinaMarkdown content={blog.body} />
			</div>
			<h2 className="no-print">Photos</h2>
			<div className="gallery no-print">
				{blog.gallery?.map((p, i) => (
					<figure key={i} data-tina-field={p ? tinaField(p) : undefined}>
						<img src={p?.src || ""} alt={p?.alt || ""} loading="lazy" />
						<figcaption>{p?.alt}</figcaption>
					</figure>
				))}
			</div>
			{blog.blocks &&
				blog.blocks.map((block, i) => {
					switch (block?.__typename) {
						case "BlogBlocksContent":
							return (
								<div data-tina-field={tinaField(block)} key={i + block.__typename}>
									<TinaMarkdown content={block.body} />
								</div>
							);
						case "BlogBlocksImage":
							return (
								<div data-tina-field={tinaField(block)} key={i + block.__typename}>
									<img src={block.src || ""} alt={block.alt || ""} />
								</div>
							);
						case "BlogBlocksHeading":
							return (
								<div data-tina-field={tinaField(block)} key={i + block.__typename}>
									<h1>{block.title}</h1>
								</div>
							);
						case "BlogBlocksHtml":
							return (
								<div
									data-tina-field={tinaField(block)}
									key={i + block.__typename}
									dangerouslySetInnerHTML={{ __html: block.code || "" }}
								/>
							);
						default:
							return null;
					}
				})}

			{/* Bootstrap Modal */}
			<div className="modal fade" ref={modalRef} tabIndex={-1} aria-hidden="true">
				<div className="modal-dialog modal-lg modal-dialog-centered">
					<div className="modal-content">
						<div className="modal-body text-center">
							{modalSrc && (
								<>
									<img src={modalSrc} className="img-fluid" alt={modalAlt} />
									{modalAlt && <p className="mt-2 text-muted">{modalAlt}</p>}
								</>
							)}
						</div>
					</div>
				</div>
			</div>
		</article>
	);
}
