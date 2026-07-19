*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Courier New', monospace;
}


body{
    background:black;
    color:white;
    overflow-x:hidden;
    min-height:100vh;
}


/* Loading Screen */

.loader{
    height:100vh;
    display:flex;
    justify-content:center;
    align-items:center;
    background:black;
}


.terminal{

    width:90%;
    max-width:600px;

    background:#050505;

    border:2px solid #00ff88;

    padding:30px;

    border-radius:15px;

    box-shadow:
    0 0 20px #00ff88;

}



.terminal p{

    color:#00ff88;

    margin:15px 0;

    font-size:18px;

}


.success{

    color:pink !important;

}



button{

    margin-top:25px;

    padding:15px 30px;

    border:none;

    border-radius:30px;

    cursor:pointer;

    background:
    linear-gradient(
    45deg,
    #ff1493,
    #ff69b4
    );

    color:white;

    font-size:18px;

    box-shadow:
    0 0 15px pink;

    transition:.3s;

}


button:hover{

    transform:scale(1.1);

    box-shadow:
    0 0 30px hotpink;

}



/* Main Background */

.main{

    display:none;

    min-height:100vh;

    background:
    linear-gradient(
    black,
    #3b001f,
    #ff69b4
    );

    padding:40px 20px;

}



/* Terminal Box */


.terminal-box{

    max-width:700px;

    margin:auto;

    text-align:center;

    background:
    rgba(0,0,0,.7);

    padding:30px;

    border-radius:20px;

    box-shadow:
    0 0 30px pink;

}



.terminal-box h2{

    color:#00ff88;

}



#scanText,
#virus{

    margin:20px;

    font-size:20px;

}



/* Scan Bar */


.scan{

    width:100%;

    height:25px;

    background:#222;

    border-radius:20px;

    overflow:hidden;

}



#bar{

    width:0%;

    height:100%;

    background:
    linear-gradient(
    90deg,
    #00ff88,
    pink
    );

}




/* Birthday Section */


#birthday{

    text-align:center;

    margin-top:50px;

}



#birthday h1{

    font-size:45px;

    color:white;

    text-shadow:

    0 0 10px pink,

    0 0 30px hotpink;

}




.typing{

    font-size:25px;

    margin:30px;

    color:#ffe4f2;

    min-height:50px;

}



/* Letter */


.letter{

    max-width:700px;

    margin:40px auto;

    background:
    rgba(255,255,255,.12);

    padding:30px;

    border-radius:25px;

    box-shadow:
    0 0 25px pink;

}



.letter h2{

    color:#ffb6d9;

}



.letter p{

    line-height:2;

    font-size:18px;

}



/* Final Message */


#final{

    margin-top:50px;

    animation:glow 2s infinite;

}




@keyframes glow{


    50%{

        text-shadow:

        0 0 20px white,

        0 0 40px pink;

    }

}




/* Hearts */


.hearts span{

    position:fixed;

    bottom:-20px;

    color:pink;

    font-size:30px;

    animation:float 6s linear infinite;

}



@keyframes float{


    from{

        transform:
        translateY(0)
        rotate(0deg);

        opacity:1;

    }


    to{

        transform:
        translateY(-100vh)
        rotate(360deg);

        opacity:0;

    }

}




/* Mobile */


@media(max-width:600px){


#birthday h1{

    font-size:32px;

}


.letter{

    padding:20px;

}


.letter p{

    font-size:16px;

}


}