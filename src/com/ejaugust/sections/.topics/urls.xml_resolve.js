return `
 <url>
  <loc>${EJAugustTopics.canonicalURL}</loc>
  <lastmod>${new Date(EJAugustNotes.subcontrollers[EJAugustNotes.length - 1].label * 1000).toISOString()}</lastmod>
  <changefreq>weekly</changefreq>
  <priority>1.0</priority>
 </url>`