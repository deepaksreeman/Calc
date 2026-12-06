function pressnumber(v1){
    document.getElementById('display').value+=v1;
}
function presssign(v2){
    document.getElementById('display').value+=v2;
}
function AC(){
    document.getElementById('display').value="";
}
function calculate(){
    var expr=document.getElementById('display').value;
    document.getElementById('display').value=eval(expr);
}