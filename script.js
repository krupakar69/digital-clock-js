function updatedTime(){
    const now = new Date()
    let hours = now.getHours()
    const meridian = hours >= 12 ? "PM":"AM"
    hours = hours%12||12
    hours=hours.toString().padStart(2,0)
    let min = now.getMinutes().toString().padStart(2,0)
    let sec = now.getSeconds().toString().padStart(2,0)
    let time =`${hours}:${min}:${sec}:${meridian}`
     document.getElementById("clock").textContent=time    
}
 updatedTime();
 setInterval(updatedTime, 1000)
 document.getElementById("clock").textContent="kjkfefh"
 window.alert("vfEWF")