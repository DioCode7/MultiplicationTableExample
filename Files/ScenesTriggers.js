//Imports
import {Umbra, UmbraCore, UmbraScenes,UmbraApplyStyles,UmbraNexus,UmbraNetworkControl} from "../Umbra/Umbra.js"
import {MainPageLayoutBlueprint} from "./MainPageLayout.js"
//Vars


//Functions


export function MainSceneTrigger(){
if(UmbraScenes.Verify("MainScene")){
 UmbraScenes.Active("MainScene");
}else{
    console.log("MainScene not found, creating new scene");
UmbraScenes.New("MainScene",MainPageLayoutBlueprint,{
    width: "100vw",
    height: "100vh",
    backgroundColor: ["rgb(255, 255, 255)","rgb(13,13,13)"],
    overflow: "hidden",
});
 UmbraScenes.Active("MainScene");
}
};
