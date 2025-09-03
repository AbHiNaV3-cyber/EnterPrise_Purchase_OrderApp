const cds = require( "@sap/cds");

const {employees } = cds.entities('anubhav.db.master');

const customsrv = function (srv)
{
    srv.on("READ" , "ReadEmployeeSrv" , async(req , res)=>
{
    var results =[];
        try {
            var WhereCondition = req.data ;

            if (WhereCondition.hasOwnProperty("ID"))
            {
               results = await cds.tx(req).run(SELECT.from(employees).limit(1))
            }
            else 
            {
                results = await cds.tx(req).run(SELECT.from(employees).limit(1))
            }

        return results ;
            
        } catch (error) {
            return "error" + error.toString();
        }
    })
}
