const designWidth = 375;
const rootValue = 37.5;

function setRem() {
  const width = document.documentElement.clientWidth;

  document.documentElement.style.fontSize =
    `${width / designWidth * rootValue}px`;
}

setRem();

window.addEventListener('resize', setRem);