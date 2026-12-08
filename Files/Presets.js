//Imports
import {Umbra, UmbraCore, UmbraScenes,UmbraApplyStyles,UmbraNexus,UmbraNetworkControl,UmbraPresetsControl,UmbraTranslationsNexus} from "../Umbra/Umbra.js"

//Vars


//Functions



UmbraPresetsControl.Create("Header",{
    Type:"div",
    UmbraClass:"BasicContainer",
    Style:{
  width: "100%",
  height: "100px",
  backgroundColor: ["rgb(255, 255, 255)","rgb(14, 14, 14)"],
  boxShadow: ["0px 0px 10px rgba(0, 0, 0, 0.5)","0px 0px 10px rgba(255, 255, 255, 0.1)"],
    },
    Childs:{
    Title:{
        Id:"HeaderTitle",
        Type:"div",
        UmbraClass:"TitleClass",
        Style:{
            marginLeft:"30px",
            marginTop:"30px",

        },
        Text:UmbraTranslationsNexus.Get("HeaderTitleTranslation"),
    }
    }
    
}
);   

UmbraPresetsControl.Create("MultiplicationTablePreset",{
 Type:"div",
 UmbraClass:"BasicContainer",
 Style:{
    width:"100px",
    height:"60px",
  marginLeft:"50px",
 },
 Childs:{
  MultiplicationTableTitle:{
    Id:"MultiplicationTableTitle",
    Type:"div",
    UmbraClass:"TextClass",
    Style:{
    width:"100%",
    fontSize:"14px",
    textAlign:"center",    
    },
    Text:'1x10',
  },
  MultiplicationTableContent:{
    Id:"MultiplicationTableContent",
    Type:"div",
    UmbraClass:"TextClass",
    Style:{
    width:"100%",
    color:['black','white'],
    fontSize:"15px",
    textAlign:"center",
    marginTop:'15px'
    },
    Text:'10',
  }
 }
});

UmbraPresetsControl.Create("MultiplicationTableWarnPreset",{
    Type:"div",
    UmbraClass:"TextClass",
    Style:{
        width:"100%",
        fontSize:"17px",
        textAlign:"center",
        marginTop:"100px",
        color:['rgb(158, 158, 158)','rgb(255, 255, 255)'],
    },
    Text:UmbraTranslationsNexus.Get("MultiplicationWarnTranslation"),
});