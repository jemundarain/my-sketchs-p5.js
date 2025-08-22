function setup() {
  createCanvas(1536, 864);
}

function draw() {
  background(44, 44, 58);
  rectMode(CENTER);
  noStroke();
  const width_f = width / 20;
  const height_f = height / 2;
  const margin = height / 5;
  const x = width - margin - width_f;
  const y = height - margin - height_f;
  const alpha = 150;
  translate(x, y);
  rotate(radians(44));
  fill(255, 0, 0, alpha);
  rect(0, 0, width_f, height_f);

  rotate(radians(88));
  fill(0, 255, 0, alpha);
  rect(0, 0, width_f, height_f);

  rotate(radians(48));
  fill(0, 0, 255, alpha);
  rect(0, 0, width_f, height_f);

  rotate(radians(90));
  fill(190, 80, 25, alpha);
  rect(0, 0, width_f, height_f);
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveCanvas('mi_arte', 'webp');
    return false;
  }
}
