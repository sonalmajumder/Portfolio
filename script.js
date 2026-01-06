window.addEventListener("load", () => {
  document.querySelector(".hero").classList.add("animate");
});

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

reveals.forEach((reveal) => {
  observer.observe(reveal);
});
const resumeBtn = document.getElementById("resumeToggle");

let isDownload = false;

resumeBtn.addEventListener("click", () => {
  if (!isDownload) {
    resumeBtn.textContent = "⬇ Download Resume";
    resumeBtn.classList.add("active");
    isDownload = true;
  } else {
    const link = document.createElement("a");
    link.href = "assets/Sonal_Resume.pdf";
    link.download = "Sonal_Resume.pdf";
    link.click();
    setTimeout(() => {
  resumeBtn.textContent = "📄 View Resume";
  resumeBtn.classList.remove("active");
  isDownload = false;
}, 2000);

  }
});
const nameEl = document.getElementById("animatedName");
const text = nameEl.innerText;

nameEl.innerHTML = "";

[...text].forEach((char, i) => {
  const span = document.createElement("span");
  span.innerText = char === " " ? "\u00A0" : char;
  span.style.animationDelay = `${i * 0.05}s`;
  nameEl.appendChild(span);
});
