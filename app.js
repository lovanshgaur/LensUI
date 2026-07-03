let lastHoveredElem = document.body;

document.body.addEventListener("mousemove", (e) => {
  let target = e.target;
  if (lastHoveredElem !== target) {
    lastHoveredElem = target;
    const elementData = new ElementData(lastHoveredElem);
    const overlay = new Overlay();
    overlay.generateOverlay();
  }
});

class ElementData {
  constructor(elem) {
    const rect = elem.getBoundingClientRect();
    this.width = rect.width;
    this.height = rect.height;
    this.className = elem.className;
    this.tagName = elem.tagName;
    this.parentTag = elem.parentElement?.tagName ?? null;
  }
}
class Overlay {
  constructor() {}
  generateOverlay() {
    const overlay = document.createElement("div");
    overlay.className = "overlay";
    overlay.id = "overlay";
    Object.assign(overlay.style, {
      backgroundColor: "rgba(0,0,0,0.2)",
      width: `${window.innerWidth}px`,
      height:  `${window.innerHeight}px`,
      position: 'absolute',
      top: '0%',
      left: '0%'
    });
    document.body.appendChild(overlay);
  }
}
