# The "Cleaner Code" Challenge

1. #### **The Concept: The Controller-Service Pattern**

**In many beginner Express apps, all the logic is inside the route handler.**

**To get better, you must separate them:**

- **Route:** Define the URL.
- **Controllers:** Handle the Request/Response.
- **Service:** Handle the actual business logic(database calls).

#### **2. Homework: The "Secure transaction" API**

**Goal:** Build a small Express/Mongoose backend for a "Wallet" system.

1. Create a User schema with a balance field.
2. Create POST route /transfer where one user sends money to another.
3. You must use a **Mongoose Session/Transaction**. if the sender balance drops but the receiver doesn't get the money (due to a crash), the whole thing most "Rollback."
4. Use a "Service" file to handle the logic, not the route file.

#### **❓Technical Quiz (Conceptual)**

Answer these three questions in your next reply:

1. What is the difference between == and === in JavaScript, and why does it matter.
2. In React, what is the "Dependency Array" in a useEffect hook, and what happens if you leave it empty?
3. How does a **virtual DOM** improve the performance in React?

#### **🛠️ Quick Coding Task (JavaScript)**

Write a function called flattenArray that takes a nested array (e.g., [1, [2, [3, 4], 5], 6]) and returns a single flat array ([1, 2, 3, 4, 5, 6]). **Constraint:** Do not use the built-in .flat() method. Use recursion or a loop.
