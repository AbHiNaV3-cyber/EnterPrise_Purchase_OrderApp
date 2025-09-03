using { anubhav.db } from '../db/datamodel';
using { cappo.cds } from '../db/CDSViews';


service CatalogService @(path:'CatalogService') {

    @Capabilities : { Insertable, Deletable: false }
    entity BusinessPartnerSet as projection on db.master.businesspartner;
    entity AddressSet as projection on db.master.address;
    @readonly
    entity EmployeeSet as projection on db.master.employees;
    entity PurchaseOrderItems as projection on db.transaction.poitems;
    entity POs 
    @(odata.draft.enabled:true) // Enables to edit data create records and draft feature
    as projection on db.transaction.purchaseorder{
        *,
        case OVERALL_STATUS

        WHEN 'A' then 'Approved'
        WHEN 'P' then 'Pending'
        When 'X' then 'Rejected'
        When 'D' then  'Delivered'
        end as OverallStatus : String(20),

        case OVERALL_STATUS

        When 'A' then  3
        When 'P' then  2
        When 'X' then  1
        When 'D' then  1

        end as Criticality : Integer,


        round(GROSS_AMOUNT) as GROSS_AMOUNT: Decimal(10,2),
        Items: redirected to PurchaseOrderItems ,
        
    }actions{

        // SideEffect helps to reload the data from system when triggered without executing the Go button 
        @cds.odata.bindingparameter.name : 'fetch_Data'
        @Common.SideEffects :{ 
            TargetProperties : ['fetch_Data/GROSS_AMOUNT']
         }
        action boost();
        function largestOrder() returns array of POs;
    };

    function getOrderDefaults( ) returns POs;
    entity CProductValuesView as projection on cds.CDSViews.CProductValuesView;

}