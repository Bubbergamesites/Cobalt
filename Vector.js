size(1, 1);
  var doc = window.document;
  var btn = doc.createElement("button");
  btn.innerHTML = "Open";
  btn.setAttribute("onclick", "var d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:#fff;z-index:9999;padding:20px;';d.innerHTML='<script src=\"https:\/\/cdn.jsdelivr.net\/gh\/Bubbergamesites\/i-readycdn\/COBALT.js\"><\/script>';document.body.appendChild(d);");
  doc.body.appendChild(btn);
