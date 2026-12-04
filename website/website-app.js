// American Allied University public website: routing.
function aauRoute(){const [path,query='']=location.hash.slice(1).split('?');const parts=path.split('/').filter(Boolean);return {name:parts[0]||'home',id:parts[1]||'',query:new URLSearchParams(query)};}
function renderWebsite(){
  const r=aauRoute();
  const alias={university:'home',programme:'program',resources:'about',contact:'about',search:'programs','academic-course':'programs',inquiries:'info'};
  const name=alias[r.name]||r.name;
  const pages={home:pageHome,programs:pagePrograms,program:()=>pageProgram(r.id),learning:pageLearning,admissions:pageAdmissions,tuition:pageTuition,about:pageAbout,faq:pageFaq,info:pageInfo,'inquiry-privacy':inquiryPrivacyPage};
  if(name==='info')prepareInquiryProgram(r.query.get('program'));
  const page=pages[name]||pageNotFound;
  const titles={home:'',programs:'Programs',learning:'Online learning',admissions:'Admissions',tuition:'Tuition',about:'About',faq:'Common questions',info:'Request information','inquiry-privacy':'How inquiries are used'};
  let title=titles[name];
  if(name==='program'){const p=AAU_PROGRAMS.find(x=>x.id===({business:'mba',ai:'ai-leadership'}[r.id]||r.id));title=p?p.title:'Not found';}
  if(title===undefined)title='Not found';
  document.title=(title?title+' | ':'')+'American Allied University';
  document.querySelector('#app').innerHTML=header(name)+'<main id="main-content" tabindex="-1">'+page()+'</main>'+footer();
  mountInquiryPage();
  const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#mainnav');
  toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open);});
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',renderWebsite);
renderWebsite();
