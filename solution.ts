function formatValue(
  inp: string | number | boolean
): string | number | boolean {
  if (typeof inp === "string") {
    return inp.toUpperCase();
  } else if (typeof inp === "number") {
    return inp * 10;
  } else if (typeof inp === "boolean") {
    return !inp;
  } else {
    return "Oops! Wrong Format!";
  }
}

function getLength(inp: string | any[]): number {
  if (typeof inp === "string") {
    return inp.length;
  } else if (Array.isArray(inp)) {
    return inp.length;
  } else {
    return 0;
  }
}

class Person {
  public name: string;
  public age: number;
  public constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  public getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}

function filterByRating(
  books: { title: string; rating: number }[]
): { title: string; rating: number }[] {
  return books
    .filter((book) => book.rating >= 4)
    .map((book) => ({ title: book.title, rating: book.rating }));
}

function filterActiveUsers(
  users: { id: number; name: string; email: string; isActive: boolean }[]
): { id: number; name: string; email: string; isActive: boolean }[] {
  return users
    .filter((user) => user.isActive === true)
    .map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      isActive: user.isActive,
    }));
}

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}
function printBookDetails(book: Book): void {
  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${
      book.publishedYear
    }, Available: ${book.isAvailable ? "Yes" : "No"}`
  );
}

function getUniqueValues<T extends string | number>(arr1: T[], arr2: T[]): T[] {
  const uniqueArray: T[] = [];
  let count = 0;

  function checkIfExists(inp: T): boolean {
    for (let j = 0; j < count; j++) {
      if (uniqueArray[j] === inp) return true;
    }
    return false;
  }
  for (let i = 0; i < arr1.length; i++) {
    const v = arr1[i];
    if (!checkIfExists(v)) {
      uniqueArray[count] = v;
      count++;
    }
  }

  for (let i = 0; i < arr2.length; i++) {
    const v = arr2[i];
    if (!checkIfExists(v)) {
      uniqueArray[count] = v;
      count++;
    }
  }

  return uniqueArray;
}

function calculateTotalPrice(
  products: {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
  }[]
): number {
  return products
    .map((product) => {
      const total = product.price * product.quantity;
      const discount =
        typeof product.discount === "number" ? product.discount : 0;
      return total * (1 - discount / 100);
    })
    .reduce((a, c) => a + c, 0);
}
