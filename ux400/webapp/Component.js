sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/Device",
    "sap/ui/model/json/JSONModel"
],
    function (UIComponent, Device, JSONModel) {
        "use strict";

        return UIComponent.extend("sap.training.exc.Component", {

            _contentDensityClass: undefined,

            metadata: {
                manifest: "json"
            },
            init: function () {
                //super();
                UIComponent.prototype.init.apply(this, arguments);

                const deviceModel = new JSONModel();
                deviceModel.setDefaultBindingMode("OneWay");
                this.setModel(deviceModel, "device");

                //enable routing
                this.getRouter().initialize();

            },
            getContentDensity: function(){
                if(!this._contentDensityClass) {
                    if(Device.support.touch){
                        this._contentDensityClass = "sapUiSizeCozy"
                    } else {
                        this._contentDensityClass = "sapUiSizeCompact"
                    }
                }
                return this._contentDensityClass;
            }

        });
    }
);

/* function myCLass() {

}
class MyComponent extends UIComponent {
    public constructor() {
        super();
    }
}
    */