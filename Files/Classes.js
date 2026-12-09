//Import
import {Umbra, UmbraCore, UmbraScenes,UmbraApplyStyles,UmbraNexus,UmbraNetworkControl,UmbraPresetsControl,
    UmbraClassesControl} from "../Umbra/Umbra.js"

//Vars


//Functions


UmbraClassesControl.Create("BasicContainer",{
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
    })

UmbraClassesControl.Create("TitleClass",{
    color:['rgb(69, 12, 95)','rgb(90, 6, 83)'],
    fontSize:"24px",
    fontWeight:"bold",
    fontFamily:"Arial, sans-serif",
    fontStyle:"normal",
    letterSpacing:"0.5px",
    userSelect:"none",
    
    });

    
UmbraClassesControl.Create("TextClass",{
    color:['rgb(90, 90, 90)','rgb(255, 255, 255)'],
    fontSize:"12px",
    fontWeight:"bold",
    fontFamily:"Arial, sans-serif",
    fontStyle:"normal",
    letterSpacing:"0.5px",
    userSelect:"none",
    
    });


    UmbraClassesControl.Create("BasicInputClass",{
        UmbraMerge:["TextClass"],
        width:"100px",
        height:"30px",
        borderRadius:"5px",
        backgroundColor:['white','rgb(10,10,10)'],
        boxShadow:["0px 0px 10px rgba(0, 0, 0, 0.8)","0px 0px 10px rgba(255, 255, 255, 0.31)"],
        border:'none',
        textAlign:"center",



        

    
    });

    UmbraClassesControl.Create("BasicButtonClass",{ 
         UmbraMerge:["TextClass"],
        width:"80px",
        height:"15px",
        borderRadius:"5px",
        boxShadow:["0px 0px 10px rgba(0, 0, 0, 0.8)","0px 0px 10px rgba(255, 255, 255, 0.16)"],
        border:'none',
        backgroundColor:["rgb(240, 240, 240)","rgb(50, 50, 50)"],
        cursor:"pointer",

    });