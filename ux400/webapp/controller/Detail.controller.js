sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, History) {
        "use strict";

        return Controller.extend("sap.training.exc.controller.Detail", {
        onInit: function() {
            const router = this.getOwnerComponent().getRouter();
            router.getRoute("RouteDetail").attachPatternMatched(this._onPatternMatched, this);
        },

        _onPatternMatched: function (oEvent) { 
            const customerId = oEvent.getParameter("arguments").CustomerId;
            this.getView().bindElement(`/UX_Customer(${customerId})`);
        },

        onNavBack: function() {
            const history = History.getInstance();
            let previousHash = history.getPreviousHash();

            if(previousHash !== undefined){
                window.history.go(-1);
            } else {
                const router = this.getOwnerComponent().getRouter()
                router.navTo("RouteOverview");
            }
        }

        });
    });