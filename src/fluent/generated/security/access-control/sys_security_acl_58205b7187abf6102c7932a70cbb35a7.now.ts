import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['58205b7187abf6102c7932a70cbb35a7'],
    description: 'Default access control on x_tn150_terra_no_2_ellipse_monitoring',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'create',
    roles: ['sn_customerservice_manager'],
    table: 'x_tn150_terra_no_2_ellipse_monitoring',
})
