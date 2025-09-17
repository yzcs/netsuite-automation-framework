/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */

define(['N/record'], function(record) {
    function afterSubmit(context) {
        if (context.type === context.UserEventType.CREATE) {
            var salesOrder = context.newRecord;
            log.debug('Sales Order Created', 'SO ID: ' + salesOrder.id);
        }
    }
    return { afterSubmit: afterSubmit };
});
