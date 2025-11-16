function modalon() {
    
    document.getElementById("body").innerHTML  =`<div id="blue"> <div id="mr" >
    
<h1 id="x" onclick="x()" >x</h1>

<h1 id="mc" > Close Modal Project</h1>


</div> 
</div>         `
}

function x() {
    
document.getElementById("body").innerHTML  = `    
<div id="mn" >

<h1 id="mh" >Modal Project</h1>

<button id="but"   onclick="modalon()"   >Open Modal</button>

</div>
 `

}