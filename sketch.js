//  global variables 
var bg, bg_image;
var runner, runner_jumping, runner_left, runner_right;
var platform, platform_image, platform_group;
var coin, coin_image, coin_group;
var laser, laser_image, laser_group;
var gem, gem_image, gem_group;
var rock, rock_image, rock_group;

var gameState = "play";
var score = 0;
var life = 3;

var invisible_bottom, invisible_top;
function preload()
{
    bg_image = loadImage("assets/bg_merged.png");
    runner_left = loadAnimation("assets/pc1.png", "assets/pc2.png", "assets/pc3.png","assets/pc4.png","assets/pc5.png","assets/pc6.png","assets/pc7.png","assets/pc8.png");
    runner_right = loadAnimation("assets/pc1_r.png", "assets/pc2_r.png", "assets/pc3_r.png","assets/pc4_r.png","assets/pc5_r.png","assets/pc6_r.png","assets/pc7_r.png","assets/pc8_r.png");
    runner_jumping = loadAnimation("assets/pc8.png");
    platform_image = loadImage("assets/platform3.png");
    coin_image = loadAnimation("assets/c1.png", "assets/c2.png","assets/c3.png","assets/c4.png","assets/c5.png","assets/c6.png","assets/c7.png","assets/c8.png" )
    gem_image = loadImage("assets/gem3.png");
    laser_image = loadImage("assets/laser3.png");
    rock_image = loadImage("assets/rock2.png");    
}

function setup()
{
    createCanvas(1010, 300);

    bg = createSprite(500, 150, 3000, 300);
    bg.addImage(bg_image);
    // bg.scale = 1.4;

    runner = createSprite(80, 190);
    runner.addAnimation("runner_left", runner_left);
    runner.addAnimation("runner_right", runner_right);
    runner.addAnimation("runner_jumping", runner_jumping);
    runner.scale = 0.4;
    // runner.debug = true;

    invisible_bottom = createSprite(20, 270, 50000, 10);
    invisible_top = createSprite(20, 20, 50000, 10);
    invisible_bottom.visible = false;
    invisible_top.visible = false;

    gem_group = new Group();
    laser_group = new Group();
    coin_group = new Group();
    platform_group = new Group();
    rock_group = new Group();

}

function draw()
{
    background("black");
    drawSprites();
    // try the code 
    const numbers = [10, 20, 30, 40, 50];
    const randomIndex = Math.floor(Math.random() * numbers.length);
    const randomNumber = numbers[randomIndex];
    console.log(randomNumber);
    
    runner.collide(invisible_bottom);

    // display score
    textSize(18);
    fill("black");
    text("Score : " + score, runner.x -80, runner.y -70);
    text("Life : " + life, runner.x -80, runner.y -40);

    if(gameState =="play")
    {

        // camera
        camera.position.x = runner.x+120;
        // camera.position.y = runner.y;
        // moving right 
        if(keyDown("right"))
        {
            runner.x +=5;
        }
        if(keyDown("up"))
        {
            runner.velocityY = -10;
            runner.changeAnimation("runner_jumping")
        }
        // gravity 
        runner.velocityY += 0.7;
        
        if(runner.y<10)
        {
            runner.y = 10;
        }

        // moving the background
        bg.velocityX = -2;
        if(bg.x<0)
        {
            bg.x = 500;
        }
        // stand on platform
        if(platform_group.isTouching(runner))
        {
            // runner.velocityY = 0;
            runner.collide(platform_group);
        }
        rock_group.isTouching(invisible_bottom, rock_collide);
        coin_group.isTouching(runner, destroy_coin);
        gem_group.isTouching(runner, destroy_gem);
        rock_group.isTouching(runner, destroy_rock);

        if(laser_group.isTouching(runner) || score < 0 || life <= 0)
        {
            gameState = "end"
        }
        spawn_platform();
        // spawn_rocks();
        spawn_gem();
        // spawn_laser();
    }
    if(gameState == "end")
    {
        runner.destroy();
        gem_group.destroyEach();
        rock_group.destroyEach();
        platform_group.destroyEach();
        coin_group.destroyEach();
        laser_group.destroyEach();
        bg.velocityX = 0;
        life = 0;
        gameover();

    }
}


function spawn_platform()
{
    const numbers = [100, 150, 200, 180];

const randomIndex = Math.floor(Math.random() * numbers.length);
const randomNumber = numbers[randomIndex];
console.log(randomNumber);

    rem = frameCount % randomNumber;
    if(rem == 0)
    {

        platform = createSprite(1010, random(50, 270));
        platform.addImage(platform_image);
        platform.scale = 0.3;
        platform.velocityX = -3;
        platform.lifetime = width /3;
        platform_group.add(platform);
        // platform.debug = true;
        platform.setCollider("rectangle", 0, 0, 200, 130);
        
        coin = createSprite(platform.x, platform.y-32);
        coin.addAnimation("coin", coin_image);
        coin.scale = 0.2;
        coin.velocityX = -3;
        coin.lifetime = width /3;
        coin_group.add(coin);

        
      


    }
}

function spawn_rocks()
{
        rem = frameCount % 110;
    if(rem == 0)
    {

        rock = createSprite(random(50, 270), 0);
        rock.addImage(rock_image);
        rock.scale = 0.07;
        var y = random(6, 20);
        rock.velocityY = y;
        rock.lifetime = width /y;
        // rock.debug = true;
        rock.setCollider("rectangle", 0, 0, 180, 180);
        rock_group.add(rock);

    }
}

function spawn_gem()
{
    rem = frameCount % 160;
    if(rem == 0)
    {

        gem = createSprite(1010, random(50, 270));
        gem.addImage(gem_image);
        gem.scale = 0.1;
        gem.velocityX = -7 ;
        gem.lifetime = width /7;
        gem_group.add(gem);

    }
}

function spawn_laser()
{
    rem = frameCount % 100;
    if(rem == 0)
    {

        laser = createSprite(1010, random(50, 270));
        laser.addImage(laser_image);
        laser.scale = 0.1;
        var v = random(9, 15);
        laser.velocityX = -v;
        laser.lifetime = width /v;
        laser_group.add(laser);

    }
}
function rock_collide(rock)
{
    rock.collide(invisible_bottom);
    rock.lifetime = -1;
    rock.velocityX = -2;

}

function destroy_coin(coin)
{
    score +=1;
    coin.destroy();
}

function destroy_gem(gem)
{
    score +=5;
    gem.destroy();
}

function destroy_rock(rock)
{
    rock.destroy();
    life -=1;
    score -=3;
}

function gameover()
{
    swal(
        {
            title: "GAME OVER!",
            text: "Thanks for playing",
            imageUrl: "assets/pc1.png",
            imageSize: "150x150",
            confirmButtonText: "Play Again"
        },
        function(b)
        {
            if(b)
            {
                location.reload();
            }
        }
    )
}