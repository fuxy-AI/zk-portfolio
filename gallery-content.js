/* Selected Works content source. Built into the published HTML; shared with local previews. */
(function(root){
  const projects=[
  {
    "id": "selected",
    "number": "01",
    "title": "KSHATRIYA",
    "folder": "Kshatriya",
    "files": [
      "KshatriyaG.jpg",
      "KshatriyaB.jpg",
      "KshatriyaC.jpg",
      "KshatriyaD.jpg",
      "KshatriyaE.jpg",
      "KshatriyaF.jpg",
      "KshatriyaA.jpg",
      "KshatriyaH.jpg",
      "KshatriyaI.jpg",
      "finalRenderH_AO_0000.png",
      "finalRenderL_AO.png",
      "sNz_geo_v030.jpg",
      "sNz_geo_v031.jpg",
      "sNz_geo_v035.jpg"
    ],
    "kind": "kshatriya",
    "description": "A detailed Kshatriya mecha study exploring its distinctive silhouette, layered armor and mechanical construction. Final renders sit alongside model and ambient occlusion studies, showing the forms beneath the materials. Open any image to explore the details at full size."
  },
  {
    "id": "district9",
    "number": "02",
    "title": "DISTRICT 9",
    "folder": "District 9",
    "files": [
      "Exosuit CGS.jpg",
      "2.jpg",
      "3.jpg",
      "1.jpg",
      "5.jpg",
      "UV_presents.jpg",
      "Wire2Untitled-2.jpg",
      "4.jpg"
    ],
    "labels": [
      "EXOSUIT CGS",
      "02",
      "03",
      "01",
      "05",
      "07",
      "WIREFRAME",
      "04"
    ],
    "kind": "district",
    "classes": "district-section dense-stack",
    "description": "A closer look at the District 9 mech through a selection of full-body views and detail studies. The gallery explores its mechanical forms, layered surfaces and industrial character. Open an image to examine the design, materials and lighting at full size."
  },
  {
    "id": "gipsy-danger",
    "number": "03",
    "title": "GIPSY DANGER",
    "folder": "Gipsy Danger",
    "files": [
      "Gipsy_Danger_FrontD.jpg",
      "Gipsy_Danger_FrontD2.jpg",
      "GD_final_v008.jpg",
      "Gipsy_Danger_Dual.jpg",
      "GD_draft_v042.jpg",
      "GD_final_v011.jpg",
      "Gipsy_Danger_Back_v003.jpg",
      "GD_color_v019.jpg",
      "Gipsy_Danger_Front.jpg"
    ],
    "kind": "gipsy",
    "description": "A study of Gipsy Danger, exploring the powerful silhouette and intricate mechanical details of the iconic Jaeger. A selection of renders and development views highlights its armor, surface treatment and industrial character. Open the images to explore the model from different angles."
  },
  {
    "id": "space-marine",
    "number": "04",
    "title": "SPACE MARINE",
    "folder": "SpaceMarine",
    "files": [
      "SM1.jpg",
      "SM2.jpg",
      "SM3.jpg",
      "SM4.jpg",
      "SM5.jpg",
      "SM6.jpg",
      "SM7.jpg",
      "SM8.jpg",
      "sm_t1+2.jpg"
    ],
    "kind": "marine",
    "description": "A Space Marine character study focused on imposing armor, bold proportions and intricate mechanical details. This collection explores the silhouette and surface design through a selection of renders and development views. Open the images to take a closer look at the character from different angles."
  },
  {
    "id": "sazabi",
    "number": "05",
    "title": "SAZABI",
    "folder": "Sazabi",
    "files": [
      "fullBody_render_v037.jpg",
      "fullBody_render_v025.jpg",
      "fullBody_render_v030.jpg",
      "fullBody_render_v041.jpg",
      "hangarTest_v002.jpg",
      "shazabi_render_v001.jpg",
      "farok_scrnShot_v031.JPG"
    ],
    "kind": "sazabi",
    "query": "?v=112",
    "description": "A Sazabi mecha study exploring bold proportions, layered armor and intricate mechanical forms. Full-body renders sit alongside detail studies and lighting explorations to reveal the design from different perspectives. Open any image for a closer look at the surfaces, silhouette and construction."
  },
  {
    "id": "croki",
    "number": "06",
    "title": "CROKI",
    "folder": "Kroki",
    "files": [
      "kroki_render_final.jpg",
      "kroki_render_v022.jpg",
      "crok_wip_v001.jpg",
      "krok_wip_v003.JPG",
      "krok_wip_v004.JPG",
      "krok_wip_v005.JPG"
    ],
    "kind": "croki",
    "description": "A stylized crocodile warrior with a playful personality and richly detailed armor. This character study explores expressive shapes, layered materials and a strong silhouette. Browse the final renders and work-in-progress views to discover the details behind the character."
  },
  {
    "id": "micro-rodent",
    "number": "07",
    "title": "MICRO RODENT",
    "folder": "MicroRodent",
    "files": [
      "A.jpg",
      "B.jpg",
      "C.jpg",
      "D.jpg",
      "microRodent_N1.jpg",
      "microRodent_N2.jpg",
      "microRodent_N3.png"
    ],
    "kind": "micro",
    "description": "A small-scale study with a focus on character, distinctive shapes and carefully observed detail. This selection explores how form, surface and lighting work together to create a memorable presentation. Open the images to discover the project from different perspectives."
  },
  {
    "id": "rolex",
    "number": "08",
    "title": "ROLEX WATCH",
    "folder": "Rolex",
    "files": [
      "Rolex2.jpg",
      "Rolex1.jpg",
      "Rolex3.jpg",
      "Rolex4.jpg",
      "Rolex4 Sign.jpg"
    ],
    "kind": "rolex",
    "description": "A watch study exploring precision, refined materials and the interplay of light across intricate surfaces. This selection brings together product views and close-up details, with a focus on shape, reflections and presentation. Open the images to explore the design at full size."
  }
];
  const esc=value=>String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  function label(p,file,i){
    switch(p.kind){
      case 'kshatriya':return 'Kshatriya '+(/AO|geo/i.test(file)?'model study':'render')+' '+(i+1);
      case 'district':return 'District 9 selected work '+p.labels[i];
      case 'gipsy':return 'Gipsy Danger mech study '+(i+1);
      case 'marine':return 'Space Marine '+(i===0?'featured render':'character study')+' '+(i+1);
      case 'sazabi':return 'Sazabi '+(i===0?'featured full-body render':'mecha study')+' '+(i+1);
      case 'croki':return 'Croki '+(/wip/i.test(file)?'work in progress':'character render')+' '+(i+1);
      case 'micro':return 'Micro Rodent '+(i===0?'featured image':'study')+' '+(i+1);
      case 'rolex':return 'Rolex watch '+(i===0?'featured render':'study')+' '+(i+1);
      default:return p.title+' '+(i+1);
    }
  }
  function renderPortfolioGalleries(optimize){
    const optimizeImages=typeof optimize==='function'?optimize:markup=>markup;
    return projects.map(p=>{
      const originals=p.files.map((file,i)=>'<img loading="lazy" decoding="async" src="https://raw.githubusercontent.com/fuxy-AI/zk-portfolio/main/assets/'+encodeURIComponent(p.folder)+'/'+encodeURIComponent(file)+(p.query||'')+'" alt="'+esc(label(p,file,i))+'">');
      const images=optimizeImages(originals.join(''),'gallery').match(/<img\b[^>]*>/gi)||[];
      if(images.length!==p.files.length)throw Error('Gallery image count mismatch: '+p.id);
      const cards=images.map((image,i)=>{
        const w=Number(image.match(/\swidth="(\d+)"/)?.[1]),h=Number(image.match(/\sheight="(\d+)"/)?.[1]);
        const ratio=i===0&&w>0&&h>0?' style="--feature-ratio:'+w/h+'"':'';
        const cap=p.title+' / '+(p.labels?p.labels[i]:String(i+1).padStart(2,'0'));
        return '<div class="workitem'+(i===0?' project-feature':'')+'"'+ratio+'>'+image+'<div class="cap">'+esc(cap)+'</div></div>';
      });
      return '<section id="'+esc(p.id)+'" class="section portfolio-project'+(p.classes?' '+esc(p.classes):'')+'"><div class="project-copy"><div class="selected-index">'+p.number+' / SELECTED WORK</div><div class="eyebrow">SELECTED WORK</div><h2>'+esc(p.title)+'</h2><p class="'+(p.id==='selected'?'lead':'project-sub')+'">'+esc(p.description)+'</p><div class="sw-hint">CLICK ANY IMAGE TO OPEN / WHEEL TO ZOOM / DRAG TO PAN / ESC TO CLOSE</div></div><div class="workgrid">'+cards[0]+'<div class="project-thumbs block-gallery" data-count="'+(cards.length-1)+'">'+cards.slice(1).join('')+'</div></div></section>';
    }).join('');
  }
  if(typeof module==='object'&&module.exports)module.exports=renderPortfolioGalleries;
  else root.portfolioGalleryMarkup=renderPortfolioGalleries;
})(globalThis);
