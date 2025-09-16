sap.ui.define(
    [
        "sap/ui/core/mvc/Controller",
        "sap/m/MessageBox"
    ],
    function (Controller, MessageBox) {
        return Controller.extend("sap.training.exc.controller.App", {
            onSayHelloPress: function (event){
                MessageBox.information("Hello");
            }
        });
    });