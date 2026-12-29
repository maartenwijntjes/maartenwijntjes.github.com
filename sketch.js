var im,im2;
var im2width,im2height,im2ar,im1ar,imshadow;
var x,y,z,depth;
var scalevalue=1.1;
var t=0;


function preload(){


  im1 = loadImage('images/staalmeesters1.png');
  im2 = loadImage('images/staalmeesters2.png');
  im3 = loadImage('images/staalmeesters3.png');
  im4 = loadImage('images/staalmeesters4.png');

}

function setup() {
  createCanvas(windowWidth, windowHeight)
  x=windowWidth/2;
  y=windowHeight/2;
  imageMode(CENTER);
  textAlign(CENTER,CENTER)
  im4.resize(0,130);

  //textFont(fontRegular);

}

function draw() {


  image(im1,width/2,height/2);
  x=windowWidth/2+400*(noise(t,0,0)-.5);
  y=windowHeight/2+50*(noise(0,t,0)-.5);

  x2=windowWidth/2+400*(noise(t+2,0,0)-.5);
  y2=windowHeight/2+50*(noise(0,t+2,0)-.5);

  z=noise(0,0,t);

  z=60*z+35;
  image(im4,x2,y2);
  image(im3,x,y);

  image(im2,width/2,height/2);

  t=t+.004;
  textSize(30)
  noStroke();
  fill(128,255);
  //text('Click to proceed\n(or just keep watching)',width/2,height/2-im1.height/2-60)

}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);

}
/*
function mouseClicked(){
 // window.location.replace("https://www.w3schools.com");
 window.open("https://maartenwijntjes.github.io","_self");
}

function touchStarted(){
 // window.location.replace("https://www.w3schools.com");
 window.open("https://maartenwijntjes.github.io","_self");
}
*/
