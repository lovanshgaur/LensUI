let lastHoveredElem = document.body;

function getData(elem) {
  const rect = elem.getBoundingClientRect();
  const elemData = {
    width: rect.width,
    height: rect.height,
    tagName: elem.tagName,
    className: elem.className,
    id: elem.id,
    parent: elem.parentElement?.tagName
  };

  console.log(elemData);
  return elemData;
}
document.body.addEventListener("mousemove", (e) => {
  let target = e.target;
  if (lastHoveredElem !== target) {
    lastHoveredElem = target;
    getData(lastHoveredElem);
  }
});
