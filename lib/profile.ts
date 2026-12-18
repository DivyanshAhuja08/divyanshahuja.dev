export const site = "https://divyanshahuja-dev.vercel.app/";
export const resume = "/Divyansh-Ahuja-Resume.pdf";
export const profiles = {
  GitHub: "https://github.com/DivyanshAhuja08",
  LinkedIn: "https://www.linkedin.com/in/divyanshahuja08/",
  LeetCode: "https://leetcode.com/u/divyansh2005/",
  Codeforces: "https://codeforces.com/profile/Divyansh_Ahuja_08",
  CodeChef: "https://www.codechef.com/users/divyanshahuja",
  Codolio: "https://codolio.com/profile/ypVw6hwn",
};
export const navigation = ["Home", "Projects", "About", "Skills", "Experience", "Achievements", "Contact"].map(label => ({
  label, href: label === "Home" ? "#hero" : "#" + label.toLowerCase()
}));
