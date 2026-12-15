const profiles = {
  ADHD: {
    theme: "adhd",
    icon: "⚡",
    label: "ADHD / Step-by-step guidance",
    headline: "One clear next step",
    step: "Break tasks into small actions",
    detail: "Keep the top priority visible"
  },
  Autism: {
    theme: "autism",
    icon: "☷",
    label: "Autism / Structured information",
    headline: "Clear, predictable context",
    step: "See what is happening and why",
    detail: "Literal language / fewer surprises"
  },
  Dyslexia: {
    theme: "dyslexia",
    icon: "Aa",
    label: "Dyslexia / Easier reading",
    headline: "Simple words. More space.",
    step: "Read short, clear lines",
    detail: "Generous spacing / adjustable type"
  },
  Dementia: {
    theme: "dementia",
    icon: "♥",
    label: "Dementia / Familiar reassurance",
    headline: "Familiar places and calm cues",
    step: "Recognise where you are",
    detail: "Photo + place + comfort note"
  }
};

const profileTabs = document.querySelectorAll(".profile-tab");
const profileOutput = document.querySelector(".profile-output");
const profileIcon = document.querySelector("#profile-icon");
const profileLabel = document.querySelector("#profile-label");
const profileHeadline = document.querySelector("#profile-headline");
const profileList = document.querySelector("#profile-list");

profileTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const profile = profiles[tab.dataset.profile];
    if (!profile || !profileOutput || !profileLabel || !profileHeadline || !profileList) return;

    profileTabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    profileOutput.dataset.theme = profile.theme;
    if (profileIcon) profileIcon.textContent = profile.icon;
    profileLabel.textContent = profile.label;
    profileHeadline.textContent = profile.headline;
    profileList.querySelector("span").textContent = "01";
    profileList.querySelector("p").replaceChildren(
      document.createTextNode(profile.step),
      document.createElement("br")
    );
    const detail = document.createElement("small");
    detail.textContent = profile.detail;
    profileList.querySelector("p").append(detail);
  });
});

const galleryItems = [...document.querySelectorAll(".gallery-item")];
const galleryCount = document.querySelector("#gallery-count");
const galleryBar = document.querySelector("#gallery-bar");
let galleryIndex = 0;

function showGalleryItem(index) {
  if (!galleryItems.length) return;
  galleryIndex = (index + galleryItems.length) % galleryItems.length;
  galleryItems.forEach((item, itemIndex) => {
    item.classList.toggle("is-active", itemIndex === galleryIndex);
  });
  galleryItems[galleryIndex].scrollIntoView({
    behavior: "smooth",
    block: "nearest",
    inline: "center"
  });
  if (galleryCount) galleryCount.textContent = String(galleryIndex + 1).padStart(2, "0");
  if (galleryBar) galleryBar.style.width = `${((galleryIndex + 1) / galleryItems.length) * 100}%`;
}

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => showGalleryItem(index));
});

document.querySelector("#gallery-prev")?.addEventListener("click", () => {
  showGalleryItem(galleryIndex - 1);
});
document.querySelector("#gallery-next")?.addEventListener("click", () => {
  showGalleryItem(galleryIndex + 1);
});
