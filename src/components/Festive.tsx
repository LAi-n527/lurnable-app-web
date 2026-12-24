import { FestiveSnow } from "./FestiveSnow";
import "../app/festive.css";

// Festive greeting, lights and snow, 24 Dec 2026 to 6 Jan 2027 in the visitor's own time zone.
// The dates are checked in the browser, so it starts and ends by itself with no redeploy. To end it early, remove
// <Festive /> from src/app/layout.tsx. To preview outside the dates, add ?festive=xmas or ?festive=newyear to any address.
// The script runs before the first paint, so the greeting never makes the page jump.
export const FESTIVE_SCRIPT = `(function(){try{
var h=document.documentElement,q=/[?&]festive=(xmas|newyear)/.exec(location.search),n=new Date(),
d=n.getFullYear()*10000+(n.getMonth()+1)*100+n.getDate(),
p=q?q[1]:d>=20261224&&d<=20261226?'xmas':d>=20261227&&d<=20270106?'newyear':'';
if(!p){h.removeAttribute('data-fx');return}
h.setAttribute('data-fx',p);
if(localStorage.getItem('lurnable-festive-still')==='1')h.setAttribute('data-fx-still','');
}catch(e){}})();`;

/** Goes first inside <body>, above the navy header the lights hang over. */
export function Festive() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: FESTIVE_SCRIPT }} />
      <aside className="fx-bar" aria-label="Season's Greetings">
        <div className="fx-in">
          <p className="fx-msg xmas">Merry Christmas<span className="long"> &amp; Happy Holidays</span> From All of Us at Lurnable</p>
          <p className="fx-msg newyear">Happy New Year<span className="long"> &amp; a Bright 2027</span> From All of Us at Lurnable</p>
          <FestiveSnow script={FESTIVE_SCRIPT} />
        </div>
        <div className="fx-lights" aria-hidden="true" />
      </aside>
    </>
  );
}
