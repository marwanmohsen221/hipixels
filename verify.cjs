const fs=require('fs'),vm=require('vm'),assert=require('assert');
// every local src/href in the home page and the project detail pages must exist
const pages=['index.html',...fs.readdirSync('.').filter(f=>/^project-.*\.html$/.test(f))];
for(const page of pages){const html=fs.readFileSync(page,'utf8');for(const match of html.matchAll(/(?:src|href|data-full)="([^"#]+)"/g)){const path=match[1];if(!/^(https?:|mailto:|tel:)/.test(path))assert(fs.existsSync(path.split('?')[0]),'Missing '+path+' in '+page);}}
console.log('PASS local links in '+pages.length+' pages');
const source=fs.readFileSync('script.js','utf8'),arrays=source.slice(0,source.indexOf('/* =====================================================\n   RENDERING'));
const ctx={};vm.createContext(ctx);vm.runInContext(arrays+';this.projects=PROJECTS;',ctx);for(const p of ctx.projects){assert(fs.existsSync(p.image),'Missing '+p.image);if(!/^https?:/.test(p.url))assert(fs.existsSync(p.url.split('?')[0]),'Missing '+p.url);}console.log('PASS all project assets');
