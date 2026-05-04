const btn = document.createElement('button')
btn.textContent='LIKE ME'
btn.style.padding='10px 20px'



document.body.append(btn)
btn.addEventListener('click',function(){
alert("you clicked like me")
console.log("you clicked like me")
})