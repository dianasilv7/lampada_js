// Inject CSS into the document so this file remains valid JavaScript
const css = `:root{
  --bg:#0f1724;
  --card:#ffffff;
  --muted:#94a3b8;
  --accent:#ffd166;
}

*{box-sizing:border-box}
html,body{height:100%}
body{
  margin:0;
  font-family:system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
  background:linear-gradient(180deg,#071032 0%, #0f1724 100%);
  color:var(--card);
  display:flex;
  align-items:center;
  justify-content:center;
  padding:24px;
}

.container{
  text-align:center;
  max-width:420px;
  width:100%;
  background:rgba(255,255,255,0.03);
  padding:20px;
  border-radius:12px;
  box-shadow: 0 8px 30px rgba(2,6,23,0.6);
}

.title{margin:0 0 16px;font-size:1.6rem;letter-spacing:0.2px;color:var(--accent)}

.lamp-wrapper{
  background:linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.05));
  padding:16px;
  border-radius:10px;
  display:flex;
  align-items:center;
  justify-content:center;
  margin-bottom:16px;
  min-height:260px;
}

.lamp-wrapper img{
  max-width:100%;
  height:auto;
  display:block;
  user-select:none;
  pointer-events:none;
  border-radius:8px;
  transition:filter 240ms ease, transform 240ms ease;
}

/* efeito sutil quando ligada */
.lamp-on img{
  transform:scale(1.02);
  filter:drop-shadow(0 10px 30px rgba(255,200,80,0.25));
}

.btn{
  background:var(--accent);
  border:0;
  color:#0b1020;
  font-weight:600;
  padding:10px 16px;
  border-radius:8px;
  cursor:pointer;
  font-size:1rem;
  transition:transform 120ms ease,box-shadow 120ms;
}
.btn:active{transform:translateY(1px)}
.btn:focus{outline:3px solid rgba(255,209,102,0.25); outline-offset:3px}
`;

// Create and append the style element
const style = document.createElement('style');
style.type = 'text/css';
style.appendChild(document.createTextNode(css));
document.head.appendChild(style);