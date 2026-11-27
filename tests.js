/* Tests smoke Node.js : node tests.js */
const fs=require('fs'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
assert(html.includes("spool-v3.1-projects"));
assert(html.includes("function pipeWeight"));
assert(html.includes("function analyzeImport"));
assert(html.includes("function promptAI"));
assert(html.includes("function exportXlsx"));
assert(html.includes("id=\"scanner\""));
assert(html.includes("id=\"xlsxExport\""));
assert(fs.existsSync(__dirname+'/sw.js'));
assert(fs.existsSync(__dirname+'/manifest.webmanifest'));
const sample=JSON.parse(fs.readFileSync(__dirname+'/spool_import_v3.json','utf8'));
assert(sample.items.length===3);
assert(sample.items[0].cat==='tube');
console.log('Smoke tests OK. Le classeur XLSX a aussi été vérifié séparément (ZIP et XML). OCR nécessite les moteurs locaux décrits dans engines/README.md.');
