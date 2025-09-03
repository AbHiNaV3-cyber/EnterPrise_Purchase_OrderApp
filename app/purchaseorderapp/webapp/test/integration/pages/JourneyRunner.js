sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project/app/purchaseorderapp/test/integration/pages/POsList",
	"project/app/purchaseorderapp/test/integration/pages/POsObjectPage",
	"project/app/purchaseorderapp/test/integration/pages/PurchaseOrderItemsObjectPage"
], function (JourneyRunner, POsList, POsObjectPage, PurchaseOrderItemsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project/app/purchaseorderapp') + '/index.html',
        pages: {
			onThePOsList: POsList,
			onThePOsObjectPage: POsObjectPage,
			onThePurchaseOrderItemsObjectPage: PurchaseOrderItemsObjectPage
        },
        async: true
    });

    return runner;
});

