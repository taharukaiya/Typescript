## What are some differences between interfaces and types in TypeScript?

interface এবং type দুটোই Typescript এ ডেটার স্ট্রাকচার বানাতে করতে ইউজ হয়, কিন্তু তাদের পাওয়ার এবং বিহেভিয়ার কিছুটা পার্থক্য আছে।

Interface মূলত Object এবং class এর স্ট্রাকচার নির্ধারণের জন্য ব্যবহৃত হয় যা খুব সহজে extend করা যায় এবং একই নামে একের বেশি interface লিখলেও TypeScript সেগুলোকে একসাথে merge করে ফেলে, যা বড় প্রজেক্টে অনেক কাজে দেয়, এই কারনেই বড় বড় সব প্রজেক্টে interface বেশি ইউজ হয়। তবে type কিন্তু অনেক কিছু করতে পারে; primitive ডেটা টাইপ, union, tuple, function সবকিছুই type দিয়ে define করা যায়। তবে একটা সমস্যা হলো, type আবার একই নামে declare করা যায় না, যার কারণে interface এর মতো merging সম্ভব নয়। এসব পার্থক্যের কারনে interface object-centered design এর জন্য ভালো, আর type বেশি flexible এবং Complex টাইপ অপারেশনের জন্য ব্যবহৃত হয়।

### উদাহরণ:

```typescript
interface User {
  name: string;
  age: number;
}

interface User {
  hobby: string; // merging allowed
}

type Admin = {
  name: string;
  role: string;
};

// type Admin { role: string } // cannot redeclare
```

---

## Provide an example of using union and intersection types in TypeScript.

Union type এমন সিচুয়েশনে ব্যবহৃত হয় যখন একটি variable অনেক ধরনের ডেটা ধারণ করতে পারে। এটি flexible টাইপিং নিশ্চিত করে, যেমন কোনো ফাংশন string বা number দুই-ই গ্রহণ করতে পারে।

অন্যদিকে intersection type ব্যবহৃত হয় যখন দুই বা ততোধিক টাইপের বৈশিষ্ট্য একত্রে লাগবে। Intersection একটি "combined shape" তৈরি করে, যেখানে সব টাইপের property বাধ্যতামূলক।

### উদাহরণ:

```typescript
// Union type: একাধিক টাইপের যে কোন একটা হতে পারে
let value: string | number;
value = "Hello Next Level Developer";
value = 10;

// Intersection type: সব টাইপের প্রপার্টি থাকতে হবে
type Person = { name: string };
type Student = { id: number; department: string };

type StudentPerson = Person & Student;

const stu: StudentPerson = {
  name: "Taha Rukaiya",
  id: 23,
  department: "Engineering",
};
```
