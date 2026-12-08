//imports
import {Umbra, UmbraCore, UmbraScenes,UmbraApplyStyles,UmbraNexus,UmbraNetworkControl,UmbraListenersControl,UmbraComponentRender,UmbraDOMControl} from "./Umbra/Umbra.js"
import "./Files/Translations.js"
import {MainSceneTrigger} from "./Files/ScenesTriggers.js"
import "./Files/Presets.js"
import "./Files/Classes.js"

//Vars


//Functions
window.name = "Main";
console.log('UmbraCore',UmbraCore);
       
  Umbra.Genesis(["../main.js"]);



MainSceneTrigger();
UmbraApplyStyles("Body",{
        "width":"100%",
    "height":"100%",
    "overflowX": "hidden",
    "margin":"0",
    "padding":"0",
    },
"Declared",false,false,window.name);

function GenerateMultiplicationObj(Number){

  let Table = {};

    for(let i = 1; i <= 10; i++){
    Table[i] = Number * i;
    }
  return Table;
};

let Numbers = ['1','2','3','4','5','6','7','8','9','10'];

function GenerateMultiplicationTable(){
    console.error("SmartInputs",UmbraCore.UmbraLogic.UmbraSmartInputs)
    let Number = document.getElementById("MultiplicationNumberInput").value;
    if(Number && Numbers.includes(Number)){
    let Table = GenerateMultiplicationObj(document.getElementById("MultiplicationNumberInput").value);
    console.log("Table",Table);
    let TableDOM = {};
    let DOMMetrics = {
        MarginLeft:"100px",
        MarginTop:"40px",
    };
    for(let i = 1; i <= 10; i++){

        TableDOM[i] = {
            Id:"MultiplicationTablePreset"+i,
            Type:"div",
            Preset:"MultiplicationTablePreset",
            PresetConfig:{
            RecursiveId:true,
            },
            Style:{
                marginTop:DOMMetrics.MarginTop,
                marginLeft:DOMMetrics.MarginLeft,
            },
            Childs:{
                MultiplicationTableTitle:{
                    Text:i+"x"+Number,
                },
                MultiplicationTableContent:{
                    Text:String(Table[i]),
                },
                }
            };
             UmbraDOMControl.ClearChilds("InnerMultiplicationTableContainer");

            UmbraComponentRender("InnerMultiplicationTableContainer",TableDOM,false,window.name);
            
        }
    
    }else{
        alert("Please enter a number between 1 and 10");
    };
};

UmbraListenersControl.Add("GenerateMultiplicationTableListener",{
UmbraHover:{
    Style:{
        scale:'1.1',
        marginLeft:'50.5%',
        color:'purple',
    }
},
UseFn:true,
Fn:GenerateMultiplicationTable,
},"Main");



