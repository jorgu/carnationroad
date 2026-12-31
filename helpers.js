'use strict'
let minHead   = 'Presentlista Nejlikevägen';
const SHEETID = '15zwtq6-vqxd-s8z2xsCnLgBKzx1dVAlGH9qfYxG7Vqk';
const month = new Date().getMonth() + 1+3; // 1–12
const isChristmasSeason = month === 11 || month === 12 || month === 1; // November, December, January
const query = location.search;
let category;
if (query=='') {category = 'main'} else {category = query}  
document.getElementsByTagName('title')[0].text = minHead;

function byggpresentSite(category) {
  let myUrlList = [];
  let urlArray = [];
  let subHeadertxt = ' ';

  if (category == 'main') {
    let yearNow = new Date().getFullYear() - 1;
    
    urlArray = ['Ej Köpt', '1912390681&range=ejKopt'];    
    myUrlList.push( createUrl(urlArray[0], urlArray[1]));
    
    urlArray = ['Köpt', '1410398999&range=kopt'];  
    myUrlList.push( createUrl(urlArray[0], urlArray[1]));
    
    urlArray = ['Köpt & Ej Köpt', '1947622306&range=koptEjkopt'];  
    myUrlList.push( createUrl(urlArray[0], urlArray[1]));
    
    urlArray = ['Belopp/mottagare (köpt)', '382565247&range=beloppMottagare'];
    myUrlList.push( createUrl(urlArray[0], urlArray[1]));
    
    urlArray = ['Fördelade - ej köpt', '1167838199&range=fordeladeEjKopt'];
    myUrlList.push( createUrl(urlArray[0], urlArray[1]));
        
    urlArray = ['Belopp - Historiskt', '1748322010&range=koptHistorik'];
    myUrlList.push( createUrl(urlArray[0], urlArray[1]));
    
    urlArray = ['Julklappar/presenter 2014-' + yearNow, 'https://jorgu.github.io/carnationroad/index.html?annat'];
    myUrlList.push( createUrl(urlArray[0], urlArray[1]));
    
    urlArray = ['[ Önskelistan ]', 'https://jorgu.github.io/giftlist/'];
    myUrlList.push( createUrl(urlArray[0], urlArray[1]));
  }
  else {
    subHeadertxt = 'Historik';

    urlArray = ['   - Alfred -', '183704474&range=allaPaketHistorik.Alfred'];
    myUrlList.push( createUrl(urlArray[0], urlArray[1]));
      
    urlArray = ['   - Theo -', '183704474&range=allaPaketHistorik.Theo'];
    myUrlList.push( createUrl(urlArray[0], urlArray[1]));
      
    urlArray = ['   - Theo/Alfred -', '183704474&range=allaPaketHistorik.TheoAlfred'];
    if(new Date().getFullYear() > 2025) {myUrlList.push( createUrl(urlArray[0], urlArray[1]));}
      
    urlArray = ['   - Daniel -', '183704474&range=allaPaketHistorik.Daniel'];
    myUrlList.push( createUrl(urlArray[0], urlArray[1]));
      
    urlArray = ['   - Moa/Robin -', '183704474&range=allaPaketHistorik.MoaRobin'];
    myUrlList.push( createUrl(urlArray[0], urlArray[1]));
      
    urlArray = ['   - Lilly/Karl -', '183704474&range=allaPaketHistorik.LillyKarl'];
    myUrlList.push( createUrl(urlArray[0], urlArray[1]));
      
    urlArray = ['   - Helen/Tommy -', '183704474&range=allaPaketHistorik.HelenTommy'];
    myUrlList.push( createUrl(urlArray[0], urlArray[1]));

    urlArray = ['Maria/Fredrik', '183704474&range=allaPaketHistorik.MariaFredrik'];
    myUrlList.push( createUrl(urlArray[0], urlArray[1]))

    urlArray = ['Tillbaks till huvudlistan', 'https://jorgu.github.io/carnationroad/index.html'];
    myUrlList.push( createUrl(urlArray[0], urlArray[1]));
  }

    var presentDivCenterBtn;
    const defButtonClass = isChristmasSeason ? 'theButtonChristmas theButton2' : 'theButton theButton2';

    const headClass = isChristmasSeason ? 'headChristmas' : 'headDefault';

    presentDivCenterBtn = createElement('div', 'class', 'dummy', '');
    
    myUrlList.forEach( item => {
      var presentBtn = createElement('button', 'class', defButtonClass, item.desc);
        presentBtn.setAttribute('onClick', item.sheetRange);  
        presentDivCenterBtn.appendChild(presentBtn)
    })

    
    var presentBody;
    var presentDivCenter;
    var presentHeader;
    var presentDivSub;
    
    presentBody = document.getElementById('presentSite');
    presentDivCenter = createElement('div', 'class', 'center', '');
    presentHeader    = createElement('div', 'class', headClass, '');
    presentHeader.setAttribute('style', 'font-size: 24px; italic: true');
    presentHeader.textContent = minHead;
    
    presentDivSub = createElement('div', 'class', headClass, subHeadertxt);
    presentDivSub.setAttribute('style','font-size: 14px; margin: 14px 2px;');
    presentDivSub.appendChild(presentDivCenterBtn);
    presentHeader.appendChild(presentDivSub);
    /**/
    presentHeader.appendChild(presentDivCenterBtn);
    presentDivCenter.appendChild(presentHeader);
    
    presentBody.appendChild(presentDivCenter);  
    
    const footer = document.createElement('footer');
    footer.id = 'poweredBy';
    footer.textContent = 'Powered By JorgenG · 2026';
    presentBody.appendChild(footer);
    //document.getElementById('presentSite').appendChild(footer);
  }


  function createUrl(text, range) {

    let urlObject;
    let urlTemp;

    if (String(range).includes('https')) {
      urlTemp = 'window.location.href="' + range + '"';
    }
    else {
      urlTemp = createLink(range);
    }

    urlObject = {desc:text, sheetRange: urlTemp };
  
    return urlObject;
  }

  

    function createElement(element, attribut, attributvarde, text) {
            
      var elementObjekt = document.createElement(element);
      elementObjekt.setAttribute(attribut,attributvarde);
      elementObjekt.textContent = text;
    
     return elementObjekt;
    }
    

    function createLink(range) {

      let preUrl  = `window.location.href="https://docs.google.com/spreadsheets/d/${SHEETID}/htmlembed/sheet?gid=${range}"`;
      return preUrl;
    }   
    

function updateFavicon() {
  const faviconEl = document.querySelector('#favicon');
  if (!faviconEl) return;
  
  faviconEl.type = 'image/svg+xml';
  faviconEl.href = isChristmasSeason ? './images/favicon-jul.svg' : './images/favicon-fodelsedag.svg';
}

updateFavicon();

byggpresentSite(category);

