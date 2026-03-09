const addDataToLS = ()=>{
    const number = Math.ceil(Math.random()*100)
    console.log(number);
    localStorage.setItem('number',number);
}

const getDataFromLS = () => {
    const number = localStorage.getItem('number');
    console.log("Data from Local Storage: " ,number);
}

const setObjectToLS = () => {
    const obj = {name:"Sakbur" , Age:23};
    const objString = JSON.stringify(obj);
    localStorage.setItem('obj',objString)
}

const getObjectFromLS = () => {
    const objString = localStorage.getItem("obj");
    const obj = JSON.parse(objString)
    console.log(obj);
    // console.log(obj.Age);
}