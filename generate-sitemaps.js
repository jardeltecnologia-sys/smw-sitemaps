// generate simple sitemap for São Miguel Web
const fs = require('fs');
const path = require('path');
const fetch = require('node-fetch');
const { XMLBuilder } = require('fast-xml-parser');
const SITE = 'https://saomiguelweb.com';
const OUT_DIR = path.join(__dirname, 'public');
const FEED = SITE + '/atom.xml?redirect=false&alt=json';
async function run(){
  const res = await fetch(FEED);
  const data = await res.json();
  const entries = (data.feed && data.feed.entry) ? data.feed.entry : [];
  const urls = entries.map(e=>{
    const alt = e.link.find(l=>l.rel==='alternate');
    return {loc: alt ? alt.href : SITE, lastmod: e.updated ? e.updated.$t : new Date().toISOString()};
  });
  const builder = new XMLBuilder({format:true});
  const sitemap = {urlset:{'@_xmlns':'http://www.sitemaps.org/schemas/sitemap/0.9',url:urls}};
  fs.mkdirSync(OUT_DIR,{recursive:true});
  fs.writeFileSync(path.join(OUT_DIR,'sitemap_index.xml'),builder.build(sitemap),'utf-8');
}
run().catch(console.error);
