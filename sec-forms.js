/* sec-forms.js · sec-forms-1b · 2026-12-20 · SEC FORMS DEFINED: the question box ("what is form 3"). Mark: "make sure it is searchable
   easily and it automatically answers questions like what is form 3". Answers come only from our own list below, in the reader's browser:
   no AI, nothing sent, nothing stored. MASTER: internal-notes\shared-sections\sec-forms.template.js; people-forms-sync.ps1 fills in the list
   from 8k10q.com/forms and copies this file to both sites. Link straight to an answer: /forms?q=form+3 */
(function(){
  var F=[{"c":"10-K","n":"Annual report","d":"The whole year. Audited numbers, the business, the risks.","w":"The CEO, the finance chief and the directors who sign it, and the auditor","t":"The yearly report, with the people who stand behind the numbers."},
{"c":"10-Q","n":"Quarterly report","d":"Three months, unaudited. Share count on the cover, warrants in the notes.","w":"The CEO and the finance chief who certify it","t":"The quarterly report. The numbers are not audited."},
{"c":"8-K","n":"Current report","d":"Something big happened. Four business days to say so.","w":"Officers and directors who come and go, and the auditor when it changes","t":"News: who was hired, who left, reverse splits, bankruptcies, big deals."},
{"c":"8-K/A","n":"Amended current report","d":"A fix or an addition to an 8-K already filed."},
{"c":"10-K/A · 10-Q/A","n":"Amended report","d":"A fix to a report already filed."},
{"c":"NT 10-K · NT 10-Q","n":"Late filing notice","d":"We cannot file on time, and here is why."},
{"c":"11-K","n":"Employee plan report","d":"The annual accounts of a company 401(k) or stock purchase plan."},
{"c":"ARS","n":"Annual report to shareholders","d":"The mailed version, with pictures."},
{"c":"20-F","n":"Annual report, foreign","d":"The 10-K, for a foreign company."},
{"c":"6-K","n":"Current report, foreign","d":"The 8-K, for a foreign company."},
{"c":"40-F","n":"Annual report, Canadian","d":"The annual report, for a Canadian company."},
{"c":"NT 20-F","n":"Late filing notice, foreign","d":"A foreign company saying it will be late."},
{"c":"S-1","n":"Registration statement","d":"Asking permission to sell new shares.","w":"The officers and directors who sign it, the company’s lawyers and the auditor","t":"A plan to sell stock, or to let others resell theirs."},
{"c":"S-1/A · S-3/A","n":"Amended registration","d":"The same request, revised after the SEC asked questions."},
{"c":"S-3","n":"Shelf registration","d":"Permission granted in advance, to sell later without asking again.","w":"The officers and directors who sign it, the company’s lawyers and the auditor","t":"A plan to sell stock, or to let others resell theirs."},
{"c":"EFFECT","n":"Notice of effectiveness","d":"The SEC saying yes. Selling can start."},
{"c":"RW","n":"Registration withdrawal","d":"Never mind. Pulling the request."},
{"c":"424B1 · 424B2","n":"Prospectus","d":"The offering document, filed once the deal is done.","w":"The bankers selling the deal, the lawyers on it, and any holders selling their shares","t":"The final terms: price, shares, warrants and fees."},
{"c":"424B3","n":"Resale prospectus","d":"Lets someone resell shares they bought privately.","w":"The bankers selling the deal, the lawyers on it, and any holders selling their shares","t":"The final terms: price, shares, warrants and fees."},
{"c":"424B4","n":"Final prospectus","d":"The final terms after an offering prices.","w":"The bankers selling the deal, the lawyers on it, and any holders selling their shares","t":"The final terms: price, shares, warrants and fees."},
{"c":"424B5","n":"Prospectus supplement","d":"The actual deal. Price, shares, warrant terms, who got paid what.","w":"The bankers selling the deal, the lawyers on it, and any holders selling their shares","t":"The final terms: price, shares, warrants and fees."},
{"c":"FWP","n":"Free writing prospectus","d":"Marketing material sent to investors during an offering."},
{"c":"POS AM","n":"Post-effective amendment","d":"An update to permission already granted."},
{"c":"S-8","n":"Employee plan shares","d":"Shares set aside for employees. No SEC review."},
{"c":"S-4","n":"Merger registration","d":"Shares used to pay for a merger."},
{"c":"D","n":"Exempt offering notice","d":"We sold shares privately. Here is how much.","w":"Executives, directors, promoters and anyone paid to find investors","t":"Money raised privately."},
{"c":"1-A · 1-K","n":"Regulation A offering","d":"A smaller public raise, with lighter rules."},
{"c":"C · C-AR","n":"Crowdfunding","d":"A very small raise through a funding portal."},
{"c":"F-1 · F-3 · F-4","n":"Foreign equivalents","d":"The same three forms, for foreign companies."},
{"c":"144","n":"Notice of proposed sale","d":"An insider is about to sell restricted stock.","w":"Insiders who plan to sell","t":"A notice that they intend to sell restricted or insider stock."},
{"c":"8-A12B","n":"Exchange registration","d":"Listing a class of shares on an exchange."},
{"c":"CERT","n":"Exchange certification","d":"The exchange confirming the listing."},
{"c":"SC 13D","n":"Beneficial ownership, active","d":"I own more than 5 percent and I may want a say.","w":"Anyone who owns more than 5% and may want a say","t":"Who they are and what they plan to do."},
{"c":"SC 13G","n":"Beneficial ownership, passive","d":"I own more than 5 percent and I am just holding.","w":"Anyone who owns more than 5% and says they are only holding","t":"How much they own."},
{"c":"SC 13D/A · SC 13G/A","n":"Amended ownership report","d":"My position or my intentions changed."},
{"c":"3","n":"Initial insider report","d":"I just became an insider. Here is what I hold.","w":"New officers, directors and owners of more than 10%","t":"The first report of what they own, when they become an insider."},
{"c":"4","n":"Insider transaction","d":"An insider bought, sold, or was granted something. Two days to report.","w":"Officers, directors and owners of more than 10%","t":"Each time they buy, sell or are given shares or options."},
{"c":"5","n":"Annual insider statement","d":"The year-end cleanup of anything an insider missed.","w":"Officers, directors and owners of more than 10%","t":"The year-end report of what was not reported earlier."},
{"c":"3/A · 4/A · 5/A","n":"Amended insider report","d":"A correction to an insider filing."},
{"c":"13F","n":"Institutional holdings","d":"A big manager listing what it owned at quarter end.","w":"Large money managers","t":"The stocks they held at the end of the quarter."},
{"c":"13H","n":"Large trader registration","d":"A registration for anyone who trades a lot."},
{"c":"SC TO-I · SC TO-T","n":"Tender offer","d":"An offer to buy your shares."},
{"c":"SC 14D9","n":"Response to a tender offer","d":"The board telling you whether to take it."},
{"c":"SC 13E3","n":"Going private","d":"Insiders buying out the public and taking the company off the market."},
{"c":"DEF 14A","n":"Definitive proxy","d":"What you are being asked to vote on, and why.","w":"Directors, the people running for the board, and top executives","t":"Their background, their pay, what they own, and deals with people related to them."},
{"c":"PRE 14A","n":"Preliminary proxy","d":"The draft of that, before the SEC sees it."},
{"c":"PRER14A","n":"Revised preliminary proxy","d":"The draft again, after the SEC commented."},
{"c":"DEFA14A","n":"Additional proxy material","d":"Extra material sent after the proxy went out."},
{"c":"DEFR14A","n":"Revised definitive proxy","d":"A corrected proxy."},
{"c":"DEFM14A · PREM14A","n":"Merger proxy","d":"A proxy about a merger. Contains the fairness opinion."},
{"c":"DEFC14A","n":"Contested proxy","d":"Someone is running against the board."},
{"c":"DEF 14C","n":"Information statement","d":"A vote already happened without you. This is the notice."},
{"c":"N-PX","n":"How a fund voted","d":"A fund reporting the proxy votes it cast."},
{"c":"CORRESP","n":"Letter to the SEC","d":"A company answering SEC questions. Signed by its lawyer."},
{"c":"UPLOAD","n":"Letter from the SEC","d":"The SEC asking those questions."},
{"c":"CT ORDER","n":"Confidential treatment","d":"Permission to keep part of a contract out of the public file."},
{"c":"25 · 25-NSE","n":"Delisting","d":"Taking a stock off the exchange."},
{"c":"15-12B · 15-12G","n":"Deregistration","d":"We are done filing reports."},
{"c":"SD","n":"Conflict minerals","d":"Where certain metals in the products came from."},
{"c":"X-17A-5","n":"Broker-dealer report","d":"A broker-dealer showing its own books."},
{"c":"T-3 · 305B2","n":"Debt indenture","d":"Paperwork for a bond issue and its trustee."},
{"c":"MA","n":"Municipal advisor","d":"Registration for advisers to state and local governments."},
{"c":"10-D · ABS-EE","n":"Asset-backed reports","d":"Monthly reporting on pools of loans."},
{"c":"497 · N-2","n":"Fund prospectus","d":"The offering document for a mutual fund or closed-end fund."},
{"c":"N-PORT · N-CSR","n":"Fund reports","d":"What a mutual fund or ETF owns, and its annual accounts."}];
  var box=document.getElementById("sfq"), out=document.getElementById("sfa"); if(!box||!out) return;
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  var sq=function(s){return String(s).toUpperCase().replace(/[^A-Z0-9]/g,"")};
  var ALIAS={PROXY:"DEF14A",PROXYSTATEMENT:"DEF14A",ANNUALREPORT:"10K",QUARTERLYREPORT:"10Q",CURRENTREPORT:"8K",PROSPECTUS:"424B","13":"13D","14A":"DEF14A","14C":"DEF14C",SHELF:"S3",SHELFREGISTRATION:"S3",REGD:"D",TENDEROFFER:"SCTOT",DELISTING:"25"};
  var SYN={ceo:"officers directors insider",cfo:"officers finance insider",boss:"officers",executive:"officers",executives:"officers",management:"officers directors",sold:"sell sale",selling:"sell sale",sells:"sell sale",bought:"buy",buying:"buy",lawyer:"lawyers",attorney:"lawyers",attorneys:"lawyers",banker:"bankers",bank:"bankers",auditors:"auditor",accountant:"auditor",salary:"pay",paid:"pay",vote:"vote proxy",voting:"vote proxy",bankrupt:"bankruptcies",bankruptcy:"bankruptcies",split:"splits reverse",quit:"left",fired:"left hired",hired:"hired",late:"late",fund:"fund managers",funds:"fund managers",hedge:"managers",warrant:"warrants",dilution:"sell shares",merger:"merger",private:"privately",delisted:"delisting exchange",insider:"insider insiders",insiders:"insider insiders",owner:"owns",owns:"owns",shareholder:"owns"};
  var STOP=/^(what|whats|is|are|a|an|the|form|forms|schedule|sec|of|for|do|does|i|me|tell|about|mean|means|meaning|which|who|on|in|to|it|and|or|how|when|where|file|filed|files|filing|filings|find|out|if|my|company|companies|explain|define|definition|stand|stands|can|see|that|this|with|was|has|have)$/;
  function codes(f){return f.c.split(/\s*[·,]\s*|\s+and\s+/).map(sq)}
  /* plain questions people ask -> the forms that answer them, best first */
  var ASKS=[
    [/(ceo|cfo|insider|officer|director|executive|boss|management|chairman).*\b(s[eo]ll|sold|selling|buy|bought|buying|dump|trade|shares|stock)/i,["4","144","3"]],
    [/\b(s[eo]ll|sold|selling|buy|bought|buying|dump)\w*\b.*(ceo|cfo|insider|officer|director|executive|boss|management|chairman)/i,["4","144","3"]],
    [/(own|holds?|holders?|shareholders?|stake).*(5|five|big|most|large)|(5|five|big|large)\w*\s*(%|percent|holders?|owners?|shareholders?)/i,["SC 13D","SC 13G","13F"]],
    [/lawyer|attorney|law firm|counsel/i,["424B5","S-1","CORRESP"]],
    [/auditor|accountant|audited/i,["10-K","8-K"]],
    [/\b(pay|paid|salary|salaries|bonus|compensation|make|earn)\b/i,["DEF 14A"]],
    [/(who|when).*(quit|resign|fired|hired|left|new ceo|replaced)|\b(resign|fired|hired)/i,["8-K"]],
    [/banker|underwriter|placement agent/i,["424B5","S-1"]],
    [/warrant/i,["424B5","10-Q","8-K"]],
    [/\bvote|voting|annual meeting|stockholder meeting|shareholder meeting/i,["DEF 14A"]]
  ];
  function byAsk(q){ for(var i=0;i<ASKS.length;i++) if(ASKS[i][0].test(q)) return ASKS[i][1].map(function(c){return F.filter(function(f){return f.c===c})[0]}).filter(Boolean); return [] }
  function byCode(q){
    q=q.replace(/\d+\s*(%|percent)/gi," ");
    var words=q.toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9\-\/]+/g," ").trim().split(/\s+/).filter(function(w){return w&&!STOP.test(w)});
    var tries=[],n=words.length,i,j; for(j=Math.min(4,n);j>0;j--) for(i=0;i+j<=n;i++) tries.push(sq(words.slice(i,i+j).join("")));
    if(/\bform d\b|\breg(ulation)? d\b/i.test(q)) tries.unshift("D"); if(/\bform c\b/i.test(q)) tries.unshift("C");
    for(i=0;i<tries.length;i++){ var t=tries[i]; if(ALIAS[t]) t=ALIAS[t]; if((t==="D"||t==="C"||t==="A")&&!/\bform\b|^\s*[dc]\s*\??$/i.test(q)) continue;
      var hit=F.filter(function(f){return codes(f).some(function(c){return c===t||c==="SC"+t||c===t.replace(/^(FORM|SCHEDULE|SC)/,"")})});
      if(!hit.length&&t.length>2) hit=F.filter(function(f){return codes(f).some(function(c){return c.indexOf(t)===0})});
      if(hit.length) return hit; }
    return [];
  }
  function byWords(q){
    var w=[]; q.toLowerCase().replace(/[^a-z0-9 ]+/g," ").split(/\s+/).forEach(function(x){ if(!x||STOP.test(x)) return; w.push(x); if(SYN[x]) w=w.concat(SYN[x].split(" ")); });
    if(!w.length) return [];
    return F.map(function(f){var t=(" "+[f.c,f.n,f.d,f.w||"",f.t||""].join(" ")+" ").toLowerCase(),s=0; w.forEach(function(x){ if(x.length>2&&t.indexOf(x)>=0) s+=t.indexOf(" "+x)>=0?2:1; }); return{f:f,s:s+(f.w&&s?0.5:0)}}).filter(function(r){return r.s>=2}).sort(function(a,b){return b.s-a.s}).slice(0,4).map(function(r){return r.f});
  }
  function card(f){var one=/^(3|4|5|144|D|13F|13H)$/.test(f.c)?"Form "+f.c:f.c; return '<div class="sfc"><b>'+esc(one)+(f.n?": "+esc(f.n):"")+'</b><p>'+esc(f.d||f.t)+'</p>'+(f.w?'<p><i>Who is on it:</i> '+esc(f.w)+'.</p>':'')+(f.t&&f.d?'<p><i>What it tells you:</i> '+esc(f.t)+'</p>':'')+'</div>'}
  function ask(){ var q=box.value.trim(); if(!q){out.innerHTML="";return} var r=byCode(q), exact=r.length>0; if(!exact) r=byAsk(q); if(!r.length) r=byWords(q);
    out.innerHTML=r.length?(exact?"":'<p class="sfn">These forms fit your question best:</p>')+r.slice(0,4).map(card).join(""):'<p class="sfn">We don’t have that one. Try a form name, like <b>8-K</b> or <b>Form 4</b>, or a word like <b>auditor</b>. The SEC’s own search is at <a href="https://www.sec.gov/edgar/search/" target="_blank" rel="noopener">sec.gov/edgar/search</a>.</p>'; }
  box.addEventListener("input",ask); box.form.addEventListener("submit",function(e){e.preventDefault();ask();box.blur()});
  Array.prototype.forEach.call(document.querySelectorAll(".sfx button"),function(b){b.addEventListener("click",function(){box.value=b.textContent;ask()})});
  var p=new URLSearchParams(location.search).get("q"); if(p){box.value=p.slice(0,120);ask()}
  window.__secforms=function(q){box.value=q;ask();return out.textContent};
})();