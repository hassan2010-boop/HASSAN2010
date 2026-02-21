let title = document.getElementById ('title');
let price = document.getElementById ('price');
let taxes = document.getElementById ('taxes');
let ads = document.getElementById ('ads');
let discound = document.getElementById ('discound');
let total = document.getElementById ('total');
let count = document.getElementById ('count');
let categroy = document.getElementById ('categroy');
let submit = document.getElementById ('submit');
let mood = 'create';
let tmp;
//get total
function gettotal(){
    if(price.value !=''){
        let result= (+price.value + +ads.value+ +taxes.value)- 
        +discound.value
        total.innerHTML= result   
        total.style.backgroundColor='#00ff51'
        total.style.color='#000'

    }else{
        total.style.backgroundColor='#a00d02'
        total.style.color='#ffff'
        total.innerHTML=' '
    }
}
//create prodect
let datapro
if(localStorage.product !=null){
    datapro =JSON.parse(localStorage.product )
}else{
    datapro=[ ]
}
submit.onclick = function(){

    let newpro ={
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        total:total.innerHTML,
        ads:ads.value,
        discound:discound.value,
        count:count.value,
        categroy:categroy.value,
        
    }
    if(mood==='create'){
    if(newpro.count >1){
    for(let i =0 ; i<newpro.count ;i++)
    {datapro.push(newpro)}
    }else{
    datapro.push(newpro)}
    }else{
        datapro[ tmp]=newpro
        mood='create'
        count.style.display='block'
        submit.innerHTML=('create')
        
    }
    clerndata()
    //save localStorage
    localStorage.setItem('product',  JSON.stringify(datapro))
    showdata()
}
//   clear inputs
function clerndata(){
    title.value =''
    price.value =''
    ads.value =''
    taxes.value =''
    discound.value =''
    total.innerHTML=''
    categroy.value =''
    count.value =''
}
//read
function showdata(){
    let table =''; 
     for(let i = 0 ; i < datapro.length;i++){   
table +=`<tr>
        <td>${i}</td>
        <td>${datapro[i].title}</td>
        <td>${datapro[i].price}</td>
        <td>${datapro[i].taxes}</td>
        <td>${datapro[i].ads}</td>
        <td>${datapro[i].discound}</td>
        <td>${datapro[i].total}</td>
        <td>${datapro[i].categroy}</td>
        <td><button onclick ="updatadata(${i})" id="updata">updata</button></td>
        <td><button onclick="deletedata(${i})" id="delete">delete</button></td>
    </tr>`
     }
     gettotal() 
     document.getElementById('tbody').innerHTML = table
let btndelete = document.getElementById('deleteALL')
if(datapro.length>0){
btndelete.innerHTML = `<button onclick="DeleteAll()">Delete All(${datapro.length})</button>`
}else{btndelete.innerHTML=''}
} 
//delete
function deletedata(i){
    datapro.splice(i,1)
    localStorage.product= JSON.stringify(datapro)
    showdata()   
}
showdata()
function DeleteAll(){ 
        localStorage.clear()
        datapro.splice(0)
        showdata()

} 
//updata
function updatadata(i){
    title.value = datapro[i].title
    price.value = datapro[i].price
    taxes.value = datapro[i].taxes
    ads.value = datapro[i].ads
count.style.display='none'
gettotal()
submit.innerHTML=('Updata')
    discound.value = datapro[i].discound
    mood = 'updata'
    tmp = i
    scroll({
        top:0,
        behavior:"smooth"
    })
}
//search
let seachermood ='title'
function getetsearchmood(id){
let search =document.getElementById('Search')
    if(id=='seacherTitle'){
        seachermood ='title'
        search.placeholder ='search by title'
    }else{ 
        seachermood ='catogary'
        search.placeholder ='search by catogary'
    }
   search.value=''
   showdata()
}
function searchdata(value){
let table = ''
if(seachermood=='title'){

for (let i= 0; i<datapro.length; i++) {
if(datapro[i].title.includes(value)){
    table +=`<tr>
    <td>${i}</td>
    <td>${datapro[i].title}</td>
    <td>${datapro[i].price}</td>
    <td>${datapro[i].taxes}</td>
    <td>${datapro[i].ads}</td>
    <td>${datapro[i].discound}</td>
    <td>${datapro[i].total}</td>
    <td>${datapro[i].categroy}</td>
    <td><button onclick ="updatadata(${i})" id="updata">updata</button></td>
    <td><button onclick="deletedata(${i})" id="delete">delete</button></td>
</tr>`
 
}
   
}}
else{
    for (let i= 0; i<datapro.length; i++) {
    if(datapro[i].categroy.includes(value)){
        table +=`<tr>
        <td>${i}</td>
        <td>${datapro[i].title}</td>
        <td>${datapro[i].price}</td>
        <td>${datapro[i].taxes}</td>
        <td>${datapro[i].ads}</td>
        <td>${datapro[i].discound}</td>
        <td>${datapro[i].total}</td>
        <td>${datapro[i].categroy}</td>
        <td><button onclick ="updatadata(${i})" id="updata">updata</button></td>
        <td><button onclick="deletedata(${i})" id="delete">delete</button></td>
    </tr>`
     
    }
       
    }}
    document.getElementById('tbody').innerHTML = table 
}
