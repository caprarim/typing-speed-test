const stopWatchDisplay = document.getElementById("stopWatchDisplay")
const myP = document.getElementById("myP")
const capsDisplay = document.getElementById("capsDisplay")
const statusText = document.getElementById("statusText")
const mainInput = document.getElementById("mainInput")
let elapsedtime = 0;
let starttime = 0;
let Timer;

let isRunning = false;


if(!isRunning){
    mainInput.disabled = true
}

document.addEventListener("keydown", event => {
   
    if(event.key == "Enter" && event.shiftKey){
        mainInput.disabled = false;
        isRunning = true;

        starttime = Date.now() - elapsedtime
        Timer = setInterval(() => {
            const currentTime = Date.now()
            elapsedtime = currentTime - starttime

            const Hours = Math.floor(elapsedtime / (3600000))
            const Minutes = Math.floor(elapsedtime / (60 * 1000)) % 60
            const Seconds = Math.floor(elapsedtime / (1000)) % 60;
        
            

                

            stopWatchDisplay.textContent = `${Hours}: ${Minutes}: ${Seconds}`

        }, 1000)
        isRunning =  true;

    }
}

)
const displayText = document.getElementById("displayText")
const resetDisplay = document.getElementById("resetDisplay")


let deletedIndex = null;
mainInput.addEventListener("keydown", event => {
    if(event.key == "Backspace"){
        deletedIndex = mainInput.selectionStart - 1 
        if(deletedIndex >= 0) deletedIndex = deletedIndex

    }
    
}
)

let targetTxt = null;
let typedTxt = null;


mainInput.addEventListener('input', event => {
    
    targetTxt = "BMW is one of the most iconic car brands. The BMW M3 and M5 models are performance legends, fashionable and smart. BMW beats Mercedes in driving dynamics that make it the ultimate choice."
    typedTxt = mainInput.value;

    if(typedTxt.length >= targetTxt.length){
        window.location.href = "wpm.html"
    } 

    if(deletedIndex !== null){
        displayText.children[deletedIndex].style.color = "rgb(160, 165, 169)"
        deletedIndex = null;
    }


    
    
    
    
    for(let i = 0; i < typedTxt.length; i++){
    
        if(typedTxt[i] == targetTxt[i]){
            displayText.children[i].style.color = "green"
    }
    else{
        displayText.children[i].style.color = "red"
    }
    

}
   const mints = elapsedtime / 1000 / 60
    const totaltypedchars = mainInput.value.length
    let WPM = Math.floor((totaltypedchars / 5) / mints)

    document.cookie = "wpm=" + WPM + "; expires=Fri 1999 Jan 25; 12:00:00 UTC; path=/;"
    
})








mainInput.addEventListener("keydown", event => {
    if(event.getModifierState("CapsLock")){
        capsDisplay.textContent = "🔐 Caps Lock ON";
    }
    else{
        capsDisplay.textContent = ""
    }

})
