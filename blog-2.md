As applications grow larger, one of the biggest problems developers face is code duplication. Repeating the same properties and types again and again not only wastes time, but also makes applications harder to maintain.

This is where TypeScript utility types like Pick and Omit become incredibly useful.

They help developers create smaller, specialized versions of a large interface without rewriting everything manually. In simple words, they allow us to create “slices” of a master interface while keeping the code DRY — Don’t Repeat Yourself.

The Real-World Problem

Imagine building an e-commerce application.

You may have a master User interface like this:

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  address: string;
  phone: string;
  isAdmin: boolean;
}

This interface contains everything about a user.

But in real applications, not every part of the system needs all this information.

For example:

The login page only needs email and password
The user profile page may show name, email, and address
The admin dashboard may need everything except the password

Without utility types, developers often create separate interfaces manually.

interface LoginUser {
  email: string;
  password: string;
}

interface UserProfile {
  name: string;
  email: string;
  address: string;
}

At first this seems okay. But imagine the project growing larger with dozens of interfaces. Maintaining all of them becomes difficult.

If the User interface changes later, developers must update every duplicated interface manually.

This creates unnecessary complexity and increases the chance of bugs.

Using Pick to Select Specific Properties

The Pick utility type allows developers to create a smaller type by selecting only specific properties from a master interface.

Syntax:

Pick<Type, Keys>

Now instead of rewriting properties manually, we can simply do this:

type LoginUser = Pick<User, "email" | "password">;

This automatically creates:
{
  email: string;
  password: string;
}
Similarly:
type UserProfile = Pick<User, "name" | "email" | "address">;

Now our code is:shorter,cleaner,and easier to maintain.


Using Omit to Remove Unnecessary Properties
Sometimes we need almost everything except a few fields.
This is where Omit becomes useful.
Syntax:

Omit<Type, Keys>
Suppose we want user information but do not want to expose the password.
type SafeUser = Omit<User, "password">;
Now the new type contains everything except password.
This is extremely useful in backend APIs where sensitive data should never be sent to the frontend.

Real-World Example of Omit

Imagine a banking system.
The database contains:

account number,
user name,
balance,
PIN code.

When showing account information in the mobile app, the PIN should never be exposed.

Instead of rewriting the entire interface without the PIN, developers can simply omit it.

interface BankAccount {
  accountNumber: string;
  userName: string;
  balance: number;
  pin: number;
}

type PublicBankAccount = Omit<BankAccount, "pin">;

This keeps sensitive data protected while reducing duplicate code.

How Pick and Omit Keep Code DRY

The DRY principle means:

“Don’t Repeat Yourself.”

Instead of creating multiple similar interfaces manually, developers define one master interface and generate smaller versions from it.

Benefits include:

less duplicated code,
easier maintenance,
better consistency,
fewer bugs,
faster development.

If the master interface changes, all derived types automatically update as well.
For example, if we add:
dateOfBirth: string;
to the User interface, every related type stays synchronized automatically.
This is one of the reasons TypeScript is so powerful for large-scale applications.
Why Large Projects Depend on These Utility Types
In enterprise applications like:

e-commerce systems,
hospital software,
banking platforms,
social media apps,

data structures are used everywhere.
Without utility types, developers would constantly rewrite interfaces, making the codebase huge and difficult to maintain.

Pick and Omit solve this problem elegantly by allowing developers to create reusable and maintainable type structures.