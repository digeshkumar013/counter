let count_value=0
function incr() {
	count_value++;
	document.getElementById('count').innerHTML=count_value;
}
function drs(){
	if(count_value>0){
		count_value--;
		document.getElementById('count').innerHTML=count_value;
	}
}
function reset(){
	count_value=0;
	document.getElementById('count').innerHTML=count_value;
}