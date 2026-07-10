let services ;
if(localStorage.service!=null){
    services=JSON.parse(localStorage.service)
}else{
    services=[];
}

function addService(){
 let name= document.getElementById('Servicename').value ;
let price= document.getElementById('serviceprice').value ;
    let service= {
        id:Date.now(),
        name:name,
        price:price,
    };
  services.push(service);
  localStorage.setItem('service',JSON.stringify(services));
  render()
   clearService()
}
function render(){
    let table='';
    table='';
     for(let i=0; i < services.length; i++) { 
        table+=`
        <tr>
       
        <td>${services[i].name}</td>
         <td>${services[i].price}$</td>
          <td><button onclick="deleteservice(${i})">Delete</button></td></tr>`;
       
          
    }
    document.getElementById('servicestable').innerHTML=table; 
};
function clearService(){
    document.getElementById('Servicename').value='';
    document.getElementById('serviceprice').value='';
}

render();
function deleteservice(i){
services.splice(i,1);
localStorage.service=JSON.stringify(services);
render()
}




let appointments ;
if(localStorage.appointment!=null){
    appointments=JSON.parse(localStorage.appointment)
}else{
    appointments=[];
}
function addAppointment() {
    let client= document.getElementById('clientname').value;
    let servicapp=document.getElementById('servicenameapp').value ;
    let date=document.getElementById('date').value ;
         let appointment ={  
        client:client,
        servicapp:servicapp,
        date:date,
    };
     appointments.push(appointment);
     localStorage.setItem('appointment',JSON.stringify(appointments));
    
    renderAppointments()
    clearAppointment()

}

function renderAppointments(){
    let lable='';
    for(let i=0; i <  appointments.length; i++){
    
        lable+=`
        <tr>
        <td>${ appointments[i].client}</td>
         <td>${ appointments[i].servicapp}</td>
         <td>${ appointments[i].date}</td>
          <td><button onclick="deleteAppointment(${i})">Delete</button></td></tr>;`
        
        
    };
    document.getElementById('appointmenttable').innerHTML=lable;
        
}
function clearAppointment(){
    document.getElementById('clientname').value='';
    document.getElementById('servicenameapp').value ='';
    document.getElementById('date').value='';
}
renderAppointments();
function deleteAppointment(i){
appointments.splice(i,1);
localStorage.appointment=JSON.stringify(appointments);
renderAppointments();
}

let title= document.getElementById('title');
let price=document.getElementById('price');
let taxes=document.getElementById('taxes');
let discount =document.getElementById('discount');
let count =document.getElementById('count');
let category =document.getElementById('category');
let creat =document.getElementById('creat');
let mood;
let temp;
function getTotal(){
    if(price.value!=''){
        let result= (+price.value + +taxes.value) - +discount.value;
        total.innerHTML=result;
        total.style.background="rgba(11, 74, 116, 0.46)";
    }
    else{
        total.innerHTML='';
        total.style.background="rgba(48, 139, 199, 0.459)";
    }
}
let datapro;
if(localStorage.product!=null){
    datapro=JSON.parse(localStorage.product)
}
else{
    datapro=[];
}
creat.onclick=function(){
    let newpro={
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value,
    };
     if(title.value!='' &&price.value!='' &&category.value!=''){
      
          if(newpro.count > 0){
        for(let i=0; i<newpro.count; i++){
 datapro.push(newpro);
        }
    }
  if (mood === 'create'){ }else{
        datapro[temp]=newpro;
        mood = 'creat';
        creat.innerHTML='craet';
        count.style.display='block';
    }
          }else{
cleardata();
    }
      localStorage.setItem('product',JSON.stringify(datapro));
 cleardata()
 showdata()
}
function cleardata(){

title.value='';
price.value='';
taxes.value='';
discount.value='';
total.innerHTML='';
count.value='';
category.value='';
}

function showdata(){
    getTotal();
let table='';
for(let i=0; i < datapro.length; i++){
table +=`
     <tr>
                    <td>${i}</td>
                    <td>${datapro[i].title}</td>
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].taxes}</td>
                    <td>${datapro[i].discount}</td>
                    <td>${datapro[i].total}</td>
                    <td>${datapro[i].category} </td>
                    <td><button onclick="updateData(${i})" id="update">Update</button></td>
                    <td><button onclick="deleteData(${i})" id="delete">Delete</button></td>
                </tr>
`
}
document.getElementById('tbody').innerHTML=table;
}

function deleteData(i){
datapro.splice(i,1);
localStorage.product=JSON.stringify(datapro);
showdata()
}

function updateData(i){
title.value=datapro[i].title;
price.value=datapro[i].price;
taxes.value=datapro[i].taxes;
discount.value=datapro[i].discount;
getTotal();
count.style.display='none';
category.value=datapro[i].category;
creat.innerHTML='Update';
mood='update';
temp=i;
scroll({
    top:0,
    behavior:'smooth',
})
}

function getsearch(value){
    let table='';
for(let i=0; i<datapro.length; i++){
if(datapro[i].title.includes(value)){
    table +=`
     <tr>
                    <td>${i}</td>
                    <td>${datapro[i].title}</td>
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].taxes}</td>
                    <td>${datapro[i].discount}</td>
                    <td>${datapro[i].total}</td>
                    <td>${datapro[i].category} </td>
                    <td><button onclick="updateData(${i})" id="update">Update</button></td>
                    <td><button onclick="deleteData(${i})" id="delete">Delete</button></td>
                </tr>
`
}
}
document.getElementById('tbody').innerHTML=table;
}


 showdata()






 



