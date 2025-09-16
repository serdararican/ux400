sap.ui.define(
    [
        "sap/ui/core/mvc/Controller",
        "sap/ui/core/syncStyleClass",
        "sap/ui/model/json/JSONModel",   
        "sap/ui/model/Filter",
        "sap/ui/model/FilterOperator",
        "sap/training/exc/controller/formatters/FlightClassFormatter",
        "sap/m/MessageToast"
    ],
    function (Controller, syncStyleClass, JSONModel, Filter, FilterOperator, FlightClassFormatter, MessageToast) {
        return Controller.extend("sap.training.exc.controller.Overview", {

            _dialogPromise: undefined,

            flightFormatter: FlightClassFormatter,

            onInit: function () {
                this.getView().addStyleClass(this.getOwnerComponent().getContentDensity());

                const customerModel = new JSONModel({
                    Form: "",
                    CustomerName: "",
                    Discount: "",
                    Birthdate: "",
                    Street: "",
                    PostCode: "",
                    City: "",
                    Country: "",
                    Email: "",
                    Telephone: "",
                    Title: "2",
                    availableTitles: [
                        {
                            key: "1",
                            text: "Mr."
                        },
                          {
                            key: "2",
                            text: "Ms."
                        },
                          {
                            key: "3",
                            text: "Miss"
                        }
                    ]
                });
                this.getView().setModel(customerModel, "customer");

            },

            onCreatePress: function (event) {

                const listBinding = this.getView().byId("customer_table").getBinding("items");
                let customerData = this.getView().getModel("customer").getData();
                delete customerData.Title;
                delete customerData.availableTitles;
                customerData.Discount = "" + customerData.Discount;

                const newCustomerContext = listBinding.create(customerData);

               
                newCustomerContext.created().then(function(){
                    MessageToast.show("Customer was created");
                }).catch(function(){
                    MessageBox.show("Customer was not created");
                })
                

               /* if (!this._dialogPromise) {
                    this._dialogPromise = this.loadFragment({
                        name: "sap.training.exc.view.fragments.createDialog"
                    }).then(function (dialog) {
                        syncStyleClass(
                            this.getOwnerComponent().getContentDensity(),
                            this.getView(),
                            dialog);
                        return dialog;
                    }.bind(this));
                }
                this._dialogPromise.then((dialog) => {
                    dialog.open();
                });*/
            },

            onCloseDialogPress: function (event) {
                this.getView().byId("create_dialog").close();
            },

            onCustomerSelect: function(event) {
                const customerContext = event.getParameter("listItem").getBindingContext();
                bookingTable = this.getView().byId("booking_table");
                bookingTable.setBindingContext(customerContext);
            },
            onCustomerSearch: function(event){
                const searchQuery = event.getParameter("query");
                let customerTable = this.getView().byId("customer_table");
                let customerNameFilter= new Filter("CustomerName", FilterOperator.Contains, searchQuery);
             
                customerTable.getBinding("items").filter([customerNameFilter]);
            },
            onCustomerPress: function(event){
                const router= this.getOwnerComponent().getRouter();
                const coloumListItem = event.getSource();
                const bindingContext =  coloumListItem. getBindingContext();
                const bindingPath = bindingContext.getPath();
                customerId = bindingContext.getObject().CustomerGuid
                router.navTo("RouteDetail", {
                    CustomerId : customerId
                });
            }

        });
    });