
function loveYes(){
    const music = document.getElementById('music');
    music.play(); 
    for(let i=0;i<30;i++){
      let h = document.createElement('div');
      h.className='heart';
      h.innerHTML = ['❤️','💖','💘','🌸','🍫'][Math.floor(Math.random()*5)];
      h.style.left = Math.random()*window.innerWidth+'px';
      document.body.appendChild(h);
      setTimeout(()=>{h.remove();},5000);
    }
  }
  
 
  function loveNo(){
    const music = document.getElementById('ehh');
    music.play(); 
    for(let i=0;i<30;i++){
      let h = document.createElement('div');
      h.className='heart';
      h.innerHTML = ['😢','💔','😭'][Math.floor(Math.random()*3)];
      h.style.left = Math.random()*window.innerWidth+'px';
      document.body.appendChild(h);
      setTimeout(()=>{h.remove();},5000);
    }
  }