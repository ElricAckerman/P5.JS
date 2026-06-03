var posx=200
var posy=200

function setup() {
 createCanvas(400, 400);}

function draw(){
  
  background(220);
  fill('green');
  square(0,0,400,);
  
  fill('rgb(112,195,223)');
  circle(130,300,100,200)
  fill('rgb(112,195,223)');
  circle(50,280,100,200)
  fill('rgb(112,195,223)');
  circle(50,360,100,200)
  fill('rgb(112,195,223)');
  circle(20,320,100,200)
  fill('rgb(112,195,223)');
  circle(100,280,100,200)
  fill('rgb(112,195,223)');
  circle(160,380,100,200)
  fill('rgb(112,195,223)');
  circle(100,380,100,200)
   fill('rgb(112,195,223)');
  circle(100,380,100,200)
  fill('rgb(202,183,150')
  square(100,-90,200)
  fill('rgb(165,128,64)')
  square(80,-220,240)
  fill('rgb(90,61,10)')
  square(200,60,50)
  fill('rgb(161,166,168)')
  triangle(40,320,30,360,50,350)
  fill('rgb(161,166,168)')
  circle(60,350,20)
  fill('rgb(161,166,168)')
  circle(70,353,20)
  fill('rgb(0,0,0)')
  circle(70,353,3)
  
 
 if (keyIsDown(LEFT_ARROW)==true) posx -= 5;
  
 if (keyIsDown(RIGHT_ARROW)==true) posx += 5;
 
 if (keyIsDown(UP_ARROW)==true) posy -= 5;
  
 if (keyIsDown(DOWN_ARROW)==true) posy += 5;
  
  
 fill('red');
 square(posx,posy,40)
  
 fill('rgb(206,176,151)')
 circle(posx,posy,30)
  
}

  
  
  
