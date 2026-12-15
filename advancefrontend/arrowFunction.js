

let obj={
    name: "Priya",
    basicSalary: 40000,
    bonus: 8000,
    
    printSallary: function (){
        console.log(this);
        console.log(this.basicSalary);

       let arrowFunc=()=>{
        console.log(this);
        console.log(this.bonus);
        }

        arrowFunc();
    }
}


obj.printSallary();




function cFunction( name, age, city)
{ 
    this.name=name;
    this.age=age;
    this.city=city;
    console.log("Yes my fuctionwas execuated");
    return 90;    
}


 let myObj= new cFunction("Rajat",20,"pune");
 console.log(myObj);

