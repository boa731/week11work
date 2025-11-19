class particle {

 constructor (posX,posY,diam){

  this.x = posX;
  this.y = posY;
  this.d = random(1,5);
  

  

  this.r = random(200,255);
  this.g = random(100,200);
  this.b = 0;

  this.nPos1 = random(-1000,1000);
  this.nPos2 = random(-1000,1000);
  }


 display(a){
   noStroke();
    
    fill(this.r,this.g,this.b,a);
    circle(this.x,this.y,this.d);
    
 }
   update(){

    let nSpeed = 0.005

    let xNoise = noise(this.nPos1 += nSpeed); 
    let yNoise = noise(this.nPos2 += nSpeed);

    let xMove = map(xNoise,0,1,0,width);
    let yMove = map(yNoise,0,1,0,height);

    this.x = xMove;
    this.y = yMove;
  }

  




}











