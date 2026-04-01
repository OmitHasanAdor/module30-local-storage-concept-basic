// dev tools theke kivabe localStorage key value setItem getItem removeItem localstorage.clear etc korte (console theke)[eta AI er kache ask korte paren]
// setItem a non-primitive hole ki korbo ?

// what is localStorage?[eta AI er kache ask korte paren]

const addToLocalStorage = () => {
    const number=Math.ceil(Math.random()*100);
    console.log(number);
    localStorage.setItem('number',number)
  
}


const getFromLocalStorage = () => {
    const number =localStorage.getItem('number')
    console.log('Retrieved number:', number);
}

  // objrct  rakhar somoy     ###stringify###    kore rakha hoy
    // ar get korar somoy         ###parse###       kore niye ashte hoy

    const addObjToLS=()=>{
        const obj ={name:'hasan',age:10,job:'web Dev'}
        localStorage.setItem('obj',JSON.stringify(obj))
        console.log(JSON.stringify(obj))
    }

    const getElementFromObj=()=>{
        const objJSON=localStorage.getItem('obj')
        // const stringifyObj=JSON.stringify(objJSON)
        const obj=JSON.parse(objJSON)
        console.log(obj.name,obj.age,obj.job)
    }


    const getObjFromLS=()=>{
     const getObj=localStorage.getItem('obj')

        console.log(JSON.parse(getObj))
    }

    

