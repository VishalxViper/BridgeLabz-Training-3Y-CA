// Q2. Multi-Type Data Summary
const userFullName = "Vishal";
const accountAgeDays = 365;
const isVerified = true;
const enrolledCourses = ["Cloud Computing", "DevOps", "JavaScript"];
const userProfile = { role: "Student", section: "CA" };
const secondaryEmail = null;
let lastLoginIp;

// Helper to determine exact data type including null and Array
function detectDataType(entry) {
  if (entry === null) {
    return "null";
  }
  if (Array.isArray(entry)) {
    return "array";
  }
  return typeof entry;
}

const dataReport = [
  {
    Label: "userFullName",
    Value: userFullName,
    Type: detectDataType(userFullName),
  },
  {
    Label: "accountAgeDays",
    Value: accountAgeDays,
    Type: detectDataType(accountAgeDays),
  },
  {
    Label: "isVerified",
    Value: isVerified,
    Type: detectDataType(isVerified),
  },
  {
    Label: "enrolledCourses",
    Value: JSON.stringify(enrolledCourses),
    Type: detectDataType(enrolledCourses),
  },
  {
    Label: "userProfile",
    Value: JSON.stringify(userProfile),
    Type: detectDataType(userProfile),
  },
  {
    Label: "secondaryEmail",
    Value: String(secondaryEmail),
    Type: detectDataType(secondaryEmail),
  },
  {
    Label: "lastLoginIp",
    Value: String(lastLoginIp),
    Type: detectDataType(lastLoginIp),
  },
];

console.table(dataReport);
