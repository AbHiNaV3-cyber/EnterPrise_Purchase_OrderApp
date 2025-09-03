module.exports = cds.service.impl(async function()
{
    const {POs} =this.entities;
    this.on('boost' , async(req , res)=>
    {
        try
        {
            const ID = req.params[0];
            const tx = cds.tx(req)

            await tx.update(POs).with({
                GROSS_AMOUNT : {'+=' : 20000 },

                NOTE : 'Updated'
            }).where(ID)

        }
        catch(error)
        {
            return "error" + error.toString();
        }
    })

    this.on('getOrderDefaults' , async(req ,res)=>
    {
        return {OVERALL_STATUS : 'P'}               // Executes the getOrderDefaults function and Default value changes to P while creating a order
    })

    this.on('largestOrder', async(req , res)=>
    {
        try {
            const ID = req.params[0];
            const tx = cds.tx(req);

            const response = await tx.read(POs).orderBy({
                GROSS_AMOUNT :'desc'
            }).limit(1)
           
           return response

        } catch (error) 
        {
              return "error" + error.toString();
        }
    })

})