import type { RequestHandler } from './$types';

// A route instead of static/robots.txt, because the Sitemap line needs the site's absolute URL.
export const GET: RequestHandler = ({ url }) =>
	new Response(
		[
			'# allow crawling everything by default',
			'User-agent: *',
			'Disallow:',
			'',
			`Sitemap: ${url.origin}/sitemap.xml`,
			''
		].join('\n'),
		{
			headers: {
				'Content-Type': 'text/plain; charset=utf-8',
				'Cache-Control': 'public, max-age=3600'
			}
		}
	);
