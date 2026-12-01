(() => {
  const month = new Date().getMonth()+1;
  const season = month>=3&&month<=5 ? 'spring' : month>=6&&month<=8 ? 'summer' : month>=9&&month<=11 ? 'autumn' : 'winter';
  document.body.dataset.season=season;
  const label=document.querySelector('[data-season-label]');
  if(label) label.textContent={spring:'✿ 春日草地',summer:'☀ 夏日草地',autumn:'🍂 秋日草地',winter:'❄ 冬日草地'}[season];
  const sheep=document.querySelector('[data-sheep]');
  const captions=['你好呀，今天想去哪间小屋？','累了就来草地晒晒太阳。','今天的任务：保持一点好奇。','想不到做什么？试试随机漫游！','吃饱睡好，再继续折腾。'];
  let index=-1;
  if(sheep) sheep.addEventListener('click',()=>{
    index=(index+1)%captions.length;
    const caption=document.querySelector('[data-sheep-caption]');
    if(caption) caption.textContent=captions[index];
  });
  const random=document.querySelector('[data-random]');
  if(random) random.addEventListener('click',()=>{
    const destinations=['#articles','#journal','#life','/personal-blog/about/'].filter(x=>x!==location.hash);
    location.assign(destinations[Math.floor(Math.random()*destinations.length)]);
  });
  const footer=document.querySelector('[data-footer-note]');
  if(footer){
    const notes=['慢慢来，也在发光。','今天也留一点时间给自己。','不着急，灵感会慢慢长出来。','下次路过，再来坐坐。'];
    footer.textContent='小红的个人空间 · '+notes[Math.floor(Math.random()*notes.length)];
  }
})();