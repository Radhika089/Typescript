// Q14. Configuration Object

// Create an interface with required and optional properties.

interface Config {
  appName: string;
  port: number;
  debug: boolean;
  databaseUrl?: string;
}

// Configuration without databaseUrl
const obj1: Config = {
  appName: "Laptop",
  port: 3306,
  debug: true,
};

// Configuration with databaseUrl
const obj2: Config = {
  appName: "Laptop",
  port: 3306,
  debug: true,
  databaseUrl: "localhost:3306",
};

console.log(obj1);
console.log(obj2);
