// Cookie choice, shared with the Replit pages on lurnable.app through the same localStorage key ("lurnable-gdpr-consent").
// Analytics loads only after "Accept", only on lurnable.app (never on the vercel.app preview), and only once GA_ID is set
// to the Lurnable.App GA4 property ("LurnableApp" web stream).
const GA_ID = "G-2HK9RGXHSG";

const SCRIPT = `(function(){
var KEY='lurnable-gdpr-consent',TS='lurnable-gdpr-timestamp',ID=${JSON.stringify(GA_ID)};
function read(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
function save(y){try{localStorage.setItem(KEY,JSON.stringify({analytics:y,marketing:false,functional:true,necessary:true}));localStorage.setItem(TS,String(Date.now()))}catch(e){}}
function load(){if(!ID||window.__lAnalytics||!/(^|\\.)lurnable\\.app$/.test(location.hostname))return;window.__lAnalytics=true;
window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',ID,{anonymize_ip:true});
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s)}
var c=read();if(c&&c.analytics===true){load();return}if(c)return;
var b=document.getElementById('consent');if(!b)return;b.hidden=false;
b.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('button');if(!t)return;var y=t.getAttribute('data-a')==='1';save(y);b.hidden=true;if(y)load()});
})();`;

export function Consent() {
  return (
    <>
      <div id="consent" className="consent" role="region" aria-label="Cookie Choice" hidden>
        <p>We use analytics cookies to see how people use this site, so we can improve it. No ads, and nothing is sold. <a href="/cookie-policy">Cookie Policy</a></p>
        <div className="consent-btns">
          <button type="button" data-a="0">Reject</button>
          <button type="button" data-a="1">Accept</button>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  );
}
