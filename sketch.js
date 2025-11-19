let particles = [];




function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  background(224,100,30,5);

  for (i=0; i<500; i++)
  {
    particles.push(new particle(width/2,height/2,100))


  }
  



}

function draw() {


for(i = 0; i < 500; i++)
{
  particles[i].display(20);
  particles[i].update(5);
}
}