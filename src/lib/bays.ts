import client from '../../tina/__generated__/client';

export type Bay = {
	id: string;
	title: string;
	tagline?: string | null;
	heroImage?: string | null;
	specs: Record<string, string>;
};

export async function getBays(): Promise<Bay[]> {
	const res = await client.queries.blogConnection();
	return (res.data.blogConnection.edges ?? [])
		.flatMap((e) => (e?.node ? [e.node] : []))
		.map((n) => ({
			id: n._sys.filename,
			title: n.title,
			tagline: n.tagline,
			heroImage: n.heroImage,
			specs: Object.fromEntries(
				(n.specs ?? []).flatMap((g) => (g?.rows ?? []).map((r) => [r?.label ?? '', r?.value ?? ''])),
			),
		}))
		.sort((a, b) => a.id.localeCompare(b.id));
}
