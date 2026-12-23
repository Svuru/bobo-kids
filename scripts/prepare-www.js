const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..'),www=path.join(root,'www');
fs.rmSync(www,{recursive:true,force:true});fs.mkdirSync(path.join(www,'icons'),{recursive:true});
for(const f of ['index.html','styles.css','app.js','data.js','sw.js','manifest.webmanifest','privacy.html'])fs.copyFileSync(path.join(root,f),path.join(www,f));
fs.copyFileSync(path.join(root,'icons/icon.svg'),path.join(www,'icons/icon.svg'));console.log('www ready');
