void setup() {
  size(1, 1);
  var doc = window.document;
  var btn = doc.createElement("button");
  btn.innerHTML = "Open";
  btn.setAttribute("onclick", "var w=window.open('','_blank');if(w){w.document.write('<script src=\"https:\/\/cdn.jsdelivr.net\/gh\/Bubbergamesites\/i-readycdn\/three.min.js\"><\/script>');w.document.close();}else{alert('Pop-up blocked or sandboxed!');}");
  doc.body.appendChild(btn);
}
