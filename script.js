let months=["January","February","March","April","May","June","July","August","September","October","November","December"];
let days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
let hours=document.getElementById("hrs");
let minutes=document.getElementById("mins");
let seconds=document.getElementById("sec");
let date=document.getElementById("date");
let month=document.getElementById("mon");
let year=document.getElementById("year");
let day=document.getElementById("day");
let ampm=document.getElementById("am-pm");

let time=new Date
hours.innerHTML=time.getHours()
minutes.innerHTML=time.getMinutes()
seconds.innerHTML=time.getSeconds()
date.innerHTML=time.getDate()
month.innerHTML=months[time.getMonth()]
year.innerHTML=time.getFullYear()
day.innerHTML=days[time.getDay()]
ampm.innerHTML=time.getHours()>=12?"PM":"AM"


setInterval(()=>{
    let time=new Date();
hours.innerHTML=(time.getHours()<10?"0":"") +time.getHours();
minutes.innerHTML=(time.getMinutes()<10?"0":"") +time.getMinutes();
seconds.innerHTML=(time.getSeconds()<10?"0":"")+time.getSeconds();
date.innerHTML=time.getDate();
month.innerHTML=months[time.getMonth()];
year.innerHTML=time.getFullYear();
date.innerHTML = String(time.getDate()).padStart(2, "0");
ampm.innerHTML=time.getHours()>=12?"PM":"AM";
},1000)




