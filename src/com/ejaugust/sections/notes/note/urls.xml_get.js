return `
 <url>
  <loc>${thisNote.canonicalURL}</loc>
  <lastmod>${new Date((thisNote.editTimestamp ?? thisNote.subdomain) * 1000).toISOString()}</lastmod>
  <changefreq>monthly</changefreq>
  <priority>0.8</priority>
 </url>`