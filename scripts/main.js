const myImage=document.querySelector("img");
myImage.onclick=()=>{
    const mySrc=myImage.getAttribute("src");
    if (mySrc=="images/firefox-icon.webp")
    {
        myImage.setAttribute("src","images/firefox2.webp");
    }
    else{
        myImage.setAttribute("src","images/firefox-icon.webp")
    }
}
let myButton=document.querySelector("button");
let myHeading=document.querySelector("h1");
function setUserName()
{
    const myName=prompt("Please enter your name.");
    if(!myName)
    {
        setUserName();
    }
    else
    {
       localStorage.setItem("name", myName);
        myHeading.textContent = `Hi my Daring, ${myName}`; 
    }
}
if(!localStorage.getItem("name"))
{
    setUserName();
}
else
{
    const storedName=localStorage.getItem("name");
    myHeading.textContent=`Hi my Daring,${storedName}`;
}
myButton.onclick=function(){
    setUserName();
};