const employee1 = {
    name: "Rahul",
    basicSalary: 30000,
    bonus: 5000
};

const employee2 = {
    name: "Priya",
    basicSalary: 40000,
    bonus: 8000
};

function calculateSalary(extraAllowance, deduction) {
    let totalSalary = this.basicSalary + this.bonus + extraAllowance - deduction;

    console.log(`Employee: ${this.name}`);
    console.log(`Basic: ${this.basicSalary} + Bonus: ${this.bonus} + Extra: ${extraAllowance} - Deduction: ${deduction}`);
    console.log(`Total Salary: ${totalSalary}`);
    console.log("--------------------");
}

calculateSalary.call(employee1, 2000, 1000);

calculateSalary.apply(employee2, [3000, 1500]);

const rahulSalary = calculateSalary.bind(employee1, 2000, 1000);

rahulSalary();