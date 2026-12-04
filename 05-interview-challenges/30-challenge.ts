// Q30. Abstract class
abstract class Animal {
  abstract makeSound(): void;
}

class Dog extends Animal {}

// Why does TypeScript complain?

//  we haven't implement anything maybe that's why it gives error

// TypeScript gives an error because Dog extends Animal but does not implement the abstract makeSound() method.
// Every child class must implement the abstract methods of its parent class.
