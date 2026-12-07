var EMAIL="your-email@example.com";
var views=["home","about","contact"];
function show(){
  var h=(location.hash||"#home").slice(1);
  if(views.indexOf(h)<0)h="home";
  views.forEach(function(v){document.getElementById(v).hidden=(v!==h)});
  document.querySelectorAll("a.tab").forEach(function(a){
    if(a.getAttribute("href")==="#"+h)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
  });
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",show);show();
document.getElementById("f").addEventListener("submit",function(e){
  e.preventDefault();
  var d=new FormData(e.target);
  var body="Name: "+d.get("name")+"\nEmail: "+d.get("email")+"\n\n"+d.get("msg");
  location.href="mailto:"+EMAIL+"?subject="+encodeURIComponent("Message from "+d.get("name"))+"&body="+encodeURIComponent(body);
  document.getElementById("ok").textContent="Opening your email app to send the message.";
});
