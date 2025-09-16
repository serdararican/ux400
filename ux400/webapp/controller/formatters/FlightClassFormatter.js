sap.ui.define([
    "sap/base/i18n/ResourceBundle"
], function (ResourceBundle) {

    return {
        flightClassFormatter: function (flightClass) {
            const ResourceBundle = this.getView().getModel("i18n").getResourceBundle();

            switch (flightClass) {
                case "C":
                    return ResourceBundle.getText("flightClass.business");
                case "Y":
                    return ResourceBundle.getText("flightClass.economy");
                case "F":
                    return ResourceBundle.getText("flightClass.first");
                default:
                    return flightClass;
            }
        },

        flightClassStatusFormatter: function (flightClass) {
            switch (flightClass) {
                case "C":
                    return 'Information';
                case "Y":
                    return 'Success';
                case "F":
                    return 'Error';
                default:
                    return flightClass;
            }
        },



    }
})