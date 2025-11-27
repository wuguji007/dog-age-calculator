// -------------- ⭐ 新增：localStorage 自動帶入 -----------------
window.onload = () => {
  const savedName = localStorage.getItem("dogName");
  const savedBirthday = localStorage.getItem("dogBirthday");

  if (savedName) {
    document.getElementById("dogNameInput").value = savedName;
    document.getElementById("title").textContent = `${savedName} 的歲數計算機`;
  }
  if (savedBirthday) {
    document.getElementById("dogBirthdayInput").value = savedBirthday;
  }
};

// -----------------------------------------------
// 🐶 計算邏輯：Human = 16·ln(DogYears) + 31
// -----------------------------------------------
document.getElementById("calcBtn").addEventListener("click", () => {
  const name = document.getElementById("dogNameInput").value;
  const birthday = document.getElementById("dogBirthdayInput").value;

  // ⭐ 儲存到 localStorage
  localStorage.setItem("dogName", name);
  localStorage.setItem("dogBirthday", birthday);

  // 更新標題
  if (name) {
    document.getElementById("title").textContent = `${name} 的歲數計算機`;
  }

  if (!birthday) {
    document.getElementById("result").textContent = "請先輸入生日！";
    return;
  }

  const birthDate = new Date(birthday);
  const today = new Date();

  const ageInMs = today - birthDate;
  const dogYears = ageInMs / (1000 * 60 * 60 * 24 * 365.25); // 年齡（狗年）

  let humanAge;

  if (dogYears <= 0) {
    humanAge = "0 歲（新生幼犬—以成長里程碑為主）";
  } else {
    humanAge = (16 * Math.log(dogYears) + 31).toFixed(1);
  }

  document.getElementById("result").textContent =
    `${name ? name : "狗狗"} 的實際年齡：約 ${dogYears.toFixed(1)} 歲\n` +
    `換算成人類年齡：約 ${humanAge} 歲`;
});
