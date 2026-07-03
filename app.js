// function getData(elem) {
//   const rect = elem.getBoundingClientRect();
//   const elemData = {
//     width: rect.width,
//     height: rect.height,
//     tagName: elem.tagName,
//     className: elem.className,
//     id: elem.id,
//     parent: elem.parentElement?.tagName
//   };

//   console.log(elemData);
//   return elemData;
// }

let lastHoveredElem = document.body;

document.body.addEventListener("mousemove", (e) => {
  let target = e.target;
  if (lastHoveredElem !== target) {
    lastHoveredElem = target;
    const elementData = new ElementData(lastHoveredElem);
    console.log(elementData);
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
