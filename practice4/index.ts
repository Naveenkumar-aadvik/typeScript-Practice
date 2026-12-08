//promise handling

// fetch("https://api.github.com/users")

let data1 = fetch("https://api.github.com/users")
console.log(data1)

let storage = data1.then((response)=>{ //storage is a variable used to store data we get in response
    console.log(response)
    // console.log(response.json())
    return response.json()
})
storage.then((para)=>{
    console.log(para)
})
storage.catch((error)=>{
    console.log(error.message)
})
storage.finally(()=>{
    console.log("promise is completed")
})
