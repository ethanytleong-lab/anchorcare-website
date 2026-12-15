const profiles = {
  ADHD: {
    theme: "adhd",
    icon: "⚡",
    label: "ADHD / Step-by-step guidance",
    headline: "One clear step",
    guidance: "Short bullets / top priority first",
    pointers: [
      ["Break tasks into small actions", "Keep one priority visible"],
      ["Focus on one thing", "Reduce competing reminders"],
      ["Take the next small step", "Move forward at your pace"]
    ]
  },
  Autism: {
    theme: "autism",
    icon: "☷",
    label: "Autism / Structured information",
    headline: "Clear, predictable context",
    guidance: "Clear expectations / familiar routines",
    pointers: [
      ["Know what is happening", "Use direct, literal wording"],
      ["See what comes next", "Keep the order predictable"],
      ["Prepare for changes", "Explain what may be different"]
    ]
  },
  Dyslexia: {
    theme: "dyslexia",
    icon: "Aa",
    label: "Dyslexia / Easier reading",
    headline: "Simple words. More space.",
    guidance: "Plain language / comfortable spacing",
    pointers: [
      ["Read short, clear lines", "Keep sentences easy to scan"],
      ["Make key details stand out", "Reduce visual clutter"],
      ["Use extra reading space", "Adjust text for comfort"]
    ]
  },
  Dementia: {
    theme: "dementia",
    icon: "♥",
    label: "Dementia / Familiar reassurance",
    headline: "Familiar places and calm cues",
    guidance: "Familiar cues / calm reassurance",
    pointers: [
      ["Recognise a familiar place", "Use a saved photo and name"],
      ["Find a reassuring cue", "Keep a comfort note nearby"],
      ["Choose a clear next step", "Follow familiar directions"]
    ]
  }
};

const profileTabs = document.querySelectorAll(".profile-tab");
const profileOutput = document.querySelector(".profile-output");
const profileIcon = document.querySelector("#profile-icon");
const profileLabel = document.querySelector("#profile-label");
const profileHeadline = document.querySelector("#profile-headline");
const profileList = document.querySelector("#profile-list");
const profileGuidance = document.querySelector("#profile-guidance");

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
    if (profileGuidance) {
      const arrow = profileGuidance.querySelector("span");
      profileGuidance.textContent = profile.guidance;
      if (arrow) profileGuidance.append(arrow);
    }
    profileList.replaceChildren(...profile.pointers.map(([title, detail], index) => {
      const pointer = document.createElement("div");
      pointer.className = "profile-pointer";
      const number = document.createElement("span");
      number.textContent = String(index + 1).padStart(2, "0");
      const copy = document.createElement("p");
      const heading = document.createElement("strong");
      heading.textContent = title;
      const description = document.createElement("small");
      description.textContent = detail;
      copy.append(heading, description);
      pointer.append(number, copy);
      return pointer;
    }));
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
