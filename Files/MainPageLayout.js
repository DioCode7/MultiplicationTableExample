//Imports
import {Umbra, UmbraCore, UmbraScenes,UmbraApplyStyles,UmbraNexus,UmbraNetworkControl,UmbraTranslationsNexus} from "../Umbra/Umbra.js"


//Vars


export let MainPageLayoutBlueprint = {
  Parent:"MainSceneContainer",
  MainContainers:{
   Header:{
    Id:"HeaderContainer",
    Type:"div",
    Preset:"Header",
   },
   ActiveContainer:{
    Id:"ActiveContainer",
    Type:"div",
    UmbraClass:"BasicContainer",
    Style:{
        width:"70%",
        height:"500px",
        marginLeft:"15%",
        marginTop:"40px",
        backgroundColor:["rgb(255, 255, 255)","rgb(13,13,13)"],
        boxShadow:["0px 0px 10px rgba(0, 0, 0, 0.5)","0px 0px 10px rgba(255, 255, 255, 0.1)"],
        borderRadius:"10px",

    },
    Childs:{
        TopContainer:{
            Id:"TopContainer",
            Type:"div",
            UmbraClass:"BasicContainer",
            Style:{
                width:"100%",
                height:"120px",
                
            },
            Childs:{
            TopContainerText:{
                Id:"TopContainerText",
                Type:"div",
                UmbraClass:"TextClass",
                Style:{
                    marginTop:"10px",
                    width:'100%',
                    textAlign:'center',
                },
                Text:UmbraTranslationsNexus.Get("TopContainerTextTranslation"),
            },
            MultiplicationNumberInput:{
                Id:"MultiplicationNumberInput",
                Type:"input",
                UmbraClass:"BasicInputClass",
                MaxCharacters:2,
                Regex:"Numbers",
                Style:{
                marginTop:"10px",
                marginLeft:"50%",
                transform:"translateX(-50%)",
                }
            },

            MultiplicationButton:{
                Id:"MultiplicationButton",
                Type:"button",
                UmbraClass:"BasicButtonClass",
                Style:{
                  marginTop:"10px",
                marginLeft:"50%",
                transform:"translateX(-50%)",

                },
                Text:UmbraTranslationsNexus.Get("MultiplicationButtonTranslation"),
                Listener:"GenerateMultiplicationTableListener",
            },

            },

          

        },
          MultiplicationTableContainer:{
                Id:"MultiplicationTableContainer",
                Type:"div",
                UmbraClass:"BasicContainer",
                Style:{
                    width:"100%",
                
                    height:"400px",
                },
                Childs:{
                    "MultiplicationTitle":{
                        Id:"MultiplicationTitle",
                        Type:"div",
                        UmbraClass:"TitleClass",
                        Style:{
                            width:"95%",
                            marginLeft:"2.5%",
                            fontSize:"16px",
                            textAlign:"center",
                            marginTop:"10px",
                            borderBottom:"1px solid purple",
                            borderRadius:"5px",
                        },
                        Text:UmbraTranslationsNexus.Get("MultiplicationTitleTranslation"),
                    },
                    InnerMultiplicationTableContainer:{
                        Id:"InnerMultiplicationTableContainer",
                        Type:"div",
                   
                        Style:{
                            display:"flex",
                            flexWrap:"wrap",
                        width:"100%",
                        },
                        Childs:{
                    "MultiplicationTableWarn":{
                        Id:"MultiplicationTableWarn",
                        Type:"div",
                        Preset:"MultiplicationTableWarnPreset",

                    }
                }
                }
                }
            }
    }
   },
   Credits:{
    Id:"Credits",
    Type:"div",
    UmbraClass:"TextClass",
    Style:{
    fontSize:"12px",
    marginTop:"75px",
    marginLeft:"35px",

    },
    Text:"Diogo Alves"
   }
  }
};


//Functions