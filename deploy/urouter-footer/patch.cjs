'use strict';
const fs=require('node:fs'),path=require('node:path');
const [root,chain,version]=process.argv.slice(2);
if(!root||!['btc','eth','xmr','ltc','bch','dash','doge','ton'].includes(chain)||!/^[a-f0-9]{16}$/.test(version))throw Error('Invalid banner build configuration');
let patched=0;
function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
 const file=path.join(dir,entry.name);
 if(entry.isDirectory()){if(entry.name!=='resources')walk(file);continue;}
 if(!entry.name.endsWith('.html'))continue;
 let html=fs.readFileSync(file,'utf8');if(!html.includes('<app-root')||!html.includes('</head>'))continue;
 html=html.replace(/<script\b[^>]*src=["'][^"']*urouter-footer\.js[^"']*["'][^>]*>\s*<\/script>\s*/g,'');
 html=html.replace('</head>',`<script defer src="/resources/urouter-footer.js?v=${version}" data-chain="${chain}"></script>\n</head>`);
 fs.writeFileSync(file,html);patched++;
}}
walk(root);if(!patched)throw Error('No explorer documents patched');console.log(`Installed banner in ${patched} explorer documents`);
