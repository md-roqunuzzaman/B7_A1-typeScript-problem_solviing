Four Main Features of OOP in Helping to reduce Complexity in Large TypeScript Projects

During the early stages of programming in TypeScript, all codes and projects are simple, having only a few functions or variables. However, things change when applications are becoming larger. It is time for Object-Oriented Programming (OOP) to help deal with complexity issues.

The following problems arise as soon as projects are getting more complicated:

collaboration between many developers,
many thousands of files,
duplication of code logic,
complicated business rules,
and complex debugging of errors.

All of the mentioned challenges can be addressed by using OOP. The four features of OOP include the following:

Inheritance
Polymorphism
Abstraction
Encapsulation

Inheritance — Reusing Common Features(like blueprint)

In real life, children inherit properties from their parents. A child may inherit eye color, height, or behavior from family members.

Programming works similarly.

Suppose we are building a university management system. Every person in the system has:

a name,
age,
and address.

Instead of rewriting those properties for every class, we can create a parent class.

class Person {
  name: string;
  age: number;
  address: string;

  constructor(name: string, age: number, address: string) {
    this.name = name;
    this.age = age;
    this.address = address;
  }

  getSleep(numOfHour: number) {
    console.log(`${this.name} is sleeping daily ${numOfHour} hours`);
  }
}

Now a Student can inherit everything from Person.

class Student extends Person {}

const student1 = new Student("Saikat", 22, "Bangladesh");

student1.getSleep(4);

A Teacher can also inherit the same features while adding its own functionality.

class Teacher extends Person {
  salary: number;

  constructor(
    name: string,
    age: number,
    address: string,
    salary: number
  ) {
    super(name, age, address);
    this.salary = salary;
  }

  aboutTeacher() {
    console.log(`${this.name} teacher gets ${this.salary} tk`);
  }
}

Inheritance reduces duplicate code and makes large applications easier to maintain.

Polymorphism — One Method, Different Behaviors

In real life, the same action can produce different results depending on the situation.

For example:Imagine a graphics application.

Every shape has an area, but the formula changes depending on the shape.

class Shape {
  getArea(): number {
    return 0;
  }
}

Circle calculates area differently.

class Circle extends Shape {
  radius: number;

  constructor(radius: number) {
    super();
    this.radius = radius;
  }

  getArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

Rectangle also calculates differently.

class Rectangle extends Shape {
  height: number;
  width: number;

  constructor(height: number, width: number) {
    super();
    this.height = height;
    this.width = width;
  }

  getArea(): number {
    return this.height * this.width;
  }
}

Now one function can handle every shape.

const getArea = (para: Shape) => {
  console.log(para.getArea());
};

const area1 = new Circle(10);
const area2 = new Rectangle(10, 20);

getArea(area1);
getArea(area2);

Same method name, different behavior — that is polymorphism.

Abstraction — Hiding Complexity

Think about using  YouTube.

You press the play button and music starts playing. You do not need to understand how audio processing works internally.

This is abstraction.

Abstraction focuses on:

showing the idea first,
hiding complex implementation details.

Using an interface:

interface MediaPlayer {
  play(): void;
  pause(): void;
  stop(): void;
}

Now any media player must follow these rules.

class MusicPlayer implements MediaPlayer {
  play() {
    console.log("music is playing");
  }

  pause(): void {
    console.log("music is pause");
  }

  stop(): void {
    console.log("music is stopped");
  }
}

Usage becomes very simple.

const player = new MusicPlayer();

player.play();
player.pause();
player.stop();


Encapsulation — Protecting Sensitive Data

Think about a banking system.

Users can:

deposit money,
withdraw money,
check balance.

But they should never directly modify account balance from outside the system.

That would be dangerous.

Encapsulation protects internal data from unauthorized access.

class BankAccount {
  public readonly userId: number;
  public userName: string;
  private _userBalance: number;

  constructor(userId: number, userName: string, userBalance: number) {
    this.userId = userId;
    this.userName = userName;
    this._userBalance = userBalance;
  }

  private addBalance(balance: number) {
    this._userBalance = this._userBalance + balance;
  }

  callHiddenMethod(balance: number) {
    this.addBalance(balance);
  }
}

Here:

_userBalance is private,
external users cannot directly modify it,
balance changes only through controlled methods.

This improves security and reduces accidental bugs.

Why OOP Is Important in Large TypeScript Projects

In real-world applications like:

e-commerce platforms,
banking software,
hospital systems,
inventory management systems,

thousands of lines of code work together.

Without proper structure, maintaining these systems becomes extremely difficult.

OOP helps developers by:

reducing duplicate code,
improving readability,
organizing business logic,
increasing scalability,
making teamwork easier.

Instead of writing chaotic code, developers build applications like structured real-world systems.