
let name1=document.querySelector('#name');

name1.textContent='Alex Johnson';
let pass='29292992';
let doc=document.querySelector('#bio');

doc.textContent="I am learning JavaScript.";

let con=document.getElementById('skills');


function handelClick(){
    console.log(pass);
}

con.textContent='<strong>Full Stack Developer</strong>'

con.innerHTML = '<p>My Skills:</p> <span class="badge">HTML</span> <span class="badge" onclick="handelClick()">CSS</span><span class="badge">JavaScript</span>';

