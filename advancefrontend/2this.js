
let student={
key1:"Rajat Singh",
key2:20,
func1:function()
{
 console.log(this);
 console.log(this.key1);
 console.log(this.key2);
}

}

student.func1();





function printDetails(cloc)
{


   for(let key in this)
   {
      console.log(this[key]);

   }

   console.log(cloc);

}

let s1={
name:"Ak",
age:22

}

printDetails.call(s1,"pune");