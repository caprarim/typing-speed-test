const wpm = document.getElementById('wpm')
const accuracy = document.getElementById("accuracy")
const timeTook = document.getElementById("timeTook")
function getCookieValuebyName(name){
    const cdecoded = decodeURIComponent(document.cookie)
    const cArray = cdecoded.split("; ")
    let result = null;
    cArray.forEach(element => {
        if(element.indexOf(name) == 0){
            
        result = element.substring(name.length + 1)
        }
    })
    return result;
}

wpm.textContent = getCookieValuebyName("wpm")
console.log(document.cookie)

