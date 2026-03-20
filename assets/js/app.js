const cl=console.log;

const postContainer=document.getElementById('postContainer')
const PostForm=document.getElementById('PostForm')
const title=document.getElementById('title')
const body=document.getElementById('body')
const userId=document.getElementById('userId')
const addpostBtn=document.getElementById('addpostBtn')
const updatepostBtn=document.getElementById('updatepostBtn')
const spinner=document.getElementById('spinner')





function snakBar(msg,icon){
    Swal.fire({
        text:msg,
        icon:icon,
        timer:1500
    })
}



const BASE_URL="https://post-crud-using-fetch-firebase-default-rtdb.firebaseio.com";
const POST_URL=`${BASE_URL}/posts.json`


let postArr=[]

const createpostCard=(arr)=>{
    let result=""

    for(let i=arr.length-1; i>=0; i--){
        result +=`
         <div class="col-md-4 mb-4 id="${arr[i].id}">
                 <div class="card mt-4">
                    <div class="card-header">
                        <h3>${arr[i].title}</h3>
                    </div>
                    <div class="card-body">
                        <p>${arr[i].body}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
                        <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>

                    </div>
                </div> 

            </div>
        
        `
    }
        postContainer.innerHTML=result;

}

fetchBlog()

function fetchBlog(){
        spinner.classList.remove('d-none')
    fetch(POST_URL)

    .then(res => res.json())

    .then(data=>{
        let arr=[]

        for(let key in data){
            arr.push({   //innumireate kiu to obj hai 
                ...data[key],
                id:key
            })
        }

        postArr=arr
        createpostCard(postArr)
    })

    .catch(err =>{
        cl(err)
    })
    .finally(() =>{
            spinner.classList.add('d-none')

    })
}


function onRemove(ele){
    Swal.fire({
        title:"Are You Sure?",
        showCancelButton:true,
        confirmButtonText:"Remove"
    })


    .then(result =>{
         if(result.isConfirmed){
            spinner.classList.remove('d-none')

    let REMOVE_ID=ele.closest(".col-md-4").id

    let REMOVE_URL=`${BASE_URL}/posts/${REMOVE_ID}.json`

    fetch(REMOVE_URL,{
        method:"DELETE"
    })

    .then(res => {

        ele.closest('.col-md-4').remove()

        snakBar("Removed Successfully !!", 'success')
    })  
    
    .catch(err => {
                    snakBar(err)
                })
                .finally(() => {
                    spinner.classList.add('d-none')
                })
         }
    })
}




function onEdit(ele){
    let EDIT_ID=ele.closest('.col-md-4').id
    // cl(EDIT_ID)
    // console.log("EDIT_ID:", EDIT_ID)

    localStorage.setItem('EDIT_ID',EDIT_ID)

    let EDIT_URL=`${BASE_URL}/posts/${EDIT_ID}.json`
        spinner.classList.remove('d-none')


    // console.log("URL:", EDIT_URL)

    fetch(EDIT_URL)

    .then(res => res.json())

    .then(data => {
    // console.log("DATA:", data)

    // let obj = Object.value(data)[0]   

    title.value = data.title,
    body.value = data.body,
    userId.value = data.userId

    updatepostBtn.classList.remove('d-none')
    addpostBtn.classList.add('d-none')

    // snakBar("post Edit Successfully !!", 'success')
})

.catch(err => {
            snakBar(err)
        })
        .finally(() => {
            spinner.classList.add('d-none')
        })
   
}

function onUpdateBtn(){

    let UPDATE_ID = localStorage.getItem('EDIT_ID')

    let UPDATE_OBJ = {
        title: title.value,
        body: body.value,
        userId: userId.value
    }

    let UPDATE_URL = `${BASE_URL}/posts/${UPDATE_ID}.json`
    spinner.classList.remove('d-none')

    fetch(UPDATE_URL,{
        method:"PATCH",
        body:JSON.stringify(UPDATE_OBJ),
        headers:{
            "Content-Type":"application/json"
        }
    })
    .then(res => res.json())
    .then(data =>{
        PostForm.reset()

        let col = document.getElementById(UPDATE_ID);  

        let h3 = col.querySelector('.card-header h3');  
        let p = col.querySelector('.card-body p');

        h3.innerText = UPDATE_OBJ.title,
        p.innerText = UPDATE_OBJ.body

        updatepostBtn.classList.add('d-none')
        addpostBtn.classList.remove('d-none')

        snakBar("post Updated Successfully !!", 'success')
    })
     .catch(err => {
            snakBar(err)
        })
        .finally(() => {
            spinner.classList.add('d-none')
        })
}




function onSubEve(eve){
    eve.preventDefault()
    // cl(eve)

    let POSTOBJ={
        title:title.value,
        body:body.value,
        userId:userId.value
    }
    spinner.classList.remove('d-none')
    fetch(POST_URL,{
        method:"POST",
        body:JSON.stringify(POSTOBJ),
        headers:{
            "Content-Type":"application/json"
        }
    })

    .then(res => res.json())

    .then(data =>{
        let col=document.createElement('div')

        col.className="col-md-4";
        col.id=data.name;

        col.innerHTML=`
                <div class="card mt-4 h-100">
                    <div class="card-header">
                        <h3>${POSTOBJ.title}</h3>
                    </div>
                    <div class="card-body">
                        <p>${POSTOBJ.body}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>
                        <button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>

                    </div>
                </div>

        `
postContainer.prepend(col)
PostForm.reset()


snakBar("post created Successfully!!", 'success')

    })

    .catch(err => {
            snakBar(err)
        })
        .finally(() => {
            spinner.classList.add('d-none')
        })

}









updatepostBtn.addEventListener('click',onUpdateBtn)
PostForm.addEventListener('submit', onSubEve)