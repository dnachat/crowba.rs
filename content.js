/* crowba.rs — editable content. updates newest first. */
(function(){
  window.CONTENT = {
    nav: [
      ["home","/"],
      ["about","/about.html"],
      ["portfolio","/portfolio.html"],
      ["blog","/blog.html"],
      ["contact","/contact.html"]
    ],
    updates: [
      ["2026/08/18","wow site works holy moly"],
    ],
    currently: [
      ["watching","Severance (its been months)"],
      ["listening", "music idiot...", "np"],
      ["reading","wikipedia probably..."],
      ["working on","this fuckass site :/"]
    ],

    lastfm: {user: "mpxt", key: "a33f8e93b89375accaa7af128c38f39e"},

    transmissions: [
      ["001","i love buying domains"],
      ["002","tft pbe sucks ass"]
    ],
    status: [
      ["status","online","blink"],
      ["species","crowgirl"],
      ["mood","staticky"],
      ["doing","perching on the modem"]
    ],
    facts: [
      ["name","RRRR"],
      ["pronouns","she/her"],
      ["based","AMS/MCR"],
      ["day job","studying cybersecurity!"],
      ["vices","adderall (perscribed ofc), solder fumes, my wife :))))"]
    ],
    likes: ["mechanical keyboards","old modems","indigo","solder","synths"],

    culture: ["cyberpunk","retro tech","zines"],


    projects: [
      { name:"crowba.rs", link:"", stack:["html","css","js"],
        desc:"this site. hand-coded, pain in the ass (I hate javascript)" },
      { name:"dial-up ambient box", link:"", stack:["esp32","c++"],
        desc:"a small hardware box that plays 56k handshake static on demand. yes, really." }
    ]
  };
})();