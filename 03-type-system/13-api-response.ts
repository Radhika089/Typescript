// Q13. API Response

// Create a generic-looking API response structure using a type alias:
// {
//   success: boolean;
//   data: unknown;
//   message: string;
// }

type ApiResponse = {
  success: boolean;
  data: unknown;
  message: string;
};

// Write a function that safely checks whether the data is a string before accessing string methods.

function processData(data: unknown): string {
  if (typeof data === "string") {
    return data.toUpperCase();
  } else {
    return "Data is not a string";
  }
}

console.log(processData("Hii")); // HII
console.log(processData(123)); // Data is not a string
