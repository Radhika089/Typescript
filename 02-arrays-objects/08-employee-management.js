"use strict";
// Q8. Employee Management
const employees = [
    {
        id: 1,
        name: "Rahul",
        age: 25,
        department: "Engineering",
        salary: 50000,
        isActive: true,
    },
    {
        id: 2,
        name: "Priya",
        age: 28,
        department: "HR",
        salary: 40000,
        isActive: true,
    },
    {
        id: 3,
        name: "Aman",
        age: 30,
        department: "Engineering",
        salary: 60000,
        isActive: false,
    },
];
// Write functions to:
// - Calculate annual salary.
function calculateAnnualSalary(employee) {
    return employee.salary * 12;
}
console.log(calculateAnnualSalary(employees[0]));
// - Filter employees by department.
function filterByDepartment(employees, department) {
    return employees.filter((employee) => employee.department === department);
}
console.log(filterByDepartment(employees, "Engineering"));
// - Find the highest-paid employee.
function findHighestPaidEmployee(employees) {
    if (employees.length === 0) {
        return undefined;
    }
    let high = employees[0];
    for (let i = 0; i < employees.length; i++) {
        if (employees[i].salary > high.salary) {
            high = employees[i];
        }
    }
    return high;
}
console.log(findHighestPaidEmployee(employees));
// - Return employees who are active.
function activeEmployee(employees) {
    return employees.filter((employee) => employee.isActive === true);
}
console.log(activeEmployee(employees));
