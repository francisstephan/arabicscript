openDic = function (id){
  copyTextToClipboard(id);
  var text = document.getElementById(id).innerHTML ;
  var chaine="https://en.wiktionary.org/wiki/"+text
  window.open(chaine);
}
